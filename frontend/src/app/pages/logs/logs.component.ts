import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog.component';
import { ILogEntry, LogAction } from '../../models/log-entry.model';
import { LogService } from '../../services/log.service';
import { AuthService } from '../../services/auth.service';
import {
  ipAddressValidator,
  logEntryCrossFieldValidator,
} from '../../validators/custom-validators';

type LogSort = 'newest' | 'oldest';

interface ILogDay {
  key: string;
  first: ILogEntry;
  entries: ILogEntry[];
}

const PAGE_SIZE = 30;
const NEW_BADGE_MS = 6000;

@Component({
  imports: [
    DatePipe,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatSelectModule,
  ],
  selector: 'siem-logs',
  styleUrl: './logs.component.css',
  templateUrl: './logs.component.html',
})
export class LogsComponent implements OnInit {
  readonly logService = inject(LogService);
  readonly authService = inject(AuthService);
  private readonly fb = inject(FormBuilder);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly actions: LogAction[] = ['LOGIN_SUCCESS', 'LOGIN_FAILED', 'REQUEST'];
  readonly actionFilter = signal<LogAction | ''>('');
  readonly ipFilter = signal('');
  readonly sort = signal<LogSort>('newest');
  readonly limit = signal(PAGE_SIZE);
  readonly showForm = signal(false);
  readonly saving = signal(false);
  readonly submitError = signal<string | null>(null);
  /** ids of entries added in the last few seconds: they get a "NEW" badge. */
  readonly freshIds = signal<ReadonlySet<number>>(new Set());

  /** Filtered entries, NEWEST FIRST by default (event time, then id as tie-breaker). */
  readonly filteredLogs = computed(() => {
    const action = this.actionFilter();
    const ip = this.ipFilter().trim().toLowerCase();
    const direction = this.sort() === 'newest' ? 1 : -1;

    return this.logService
      .logs()
      .filter((entry) => {
        if (action && entry.action !== action) {
          return false;
        }
        return !ip || entry.ip.toLowerCase().includes(ip);
      })
      .sort(
        (a, b) =>
          direction * (Date.parse(b.timestamp) - Date.parse(a.timestamp) || (b.id ?? 0) - (a.id ?? 0))
      );
  });

  readonly visibleLogs = computed(() => this.filteredLogs().slice(0, this.limit()));
  readonly remaining = computed(() => this.filteredLogs().length - this.visibleLogs().length);

  /** Visible entries grouped by calendar day, keeping the sort order. */
  readonly days = computed<ILogDay[]>(() => {
    const groups: ILogDay[] = [];
    for (const entry of this.visibleLogs()) {
      const d = new Date(entry.timestamp);
      const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      const last = groups[groups.length - 1];
      if (last && last.key === key) {
        last.entries.push(entry);
      } else {
        groups.push({ key, first: entry, entries: [entry] });
      }
    }
    return groups;
  });

  readonly hasFilters = computed(() => !!this.actionFilter() || !!this.ipFilter().trim());

  readonly logForm = this.fb.nonNullable.group(
    {
      action: ['LOGIN_FAILED' as LogAction, [Validators.required]],
      ip: ['', [Validators.required, ipAddressValidator()]],
      username: [''],
      url: [''],
    },
    { validators: [logEntryCrossFieldValidator()] }
  );

  ngOnInit(): void {
    this.logService.loadLogs();
  }

  toggleForm(): void {
    this.showForm.update((open) => !open);
  }

  showMore(): void {
    this.limit.update((n) => n + PAGE_SIZE);
  }

  onAddLog(): void {
    if (this.logForm.invalid) {
      this.logForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.submitError.set(null);

    const raw = this.logForm.getRawValue();
    this.logService
      .createLog({
        action: raw.action,
        ip: raw.ip.trim(),
        ...(raw.username.trim() ? { username: raw.username.trim() } : {}),
        ...(raw.url.trim() ? { url: raw.url.trim() } : {}),
      })
      .subscribe({
        next: (created) => {
          this.saving.set(false);
          this.logForm.reset({ action: 'LOGIN_FAILED', ip: '', username: '', url: '' });
          this.showForm.set(false);
          this.sort.set('newest');
          this.actionFilter.set('');
          this.ipFilter.set('');
          this.markFresh(created.id);
          this.snackBar.open('Event recorded. It is at the top of the stream.', 'OK', {
            duration: 3500,
          });
        },
        error: (err) => {
          this.saving.set(false);
          this.submitError.set(err?.error?.error || 'Could not create log entry.');
        },
      });
  }

  confirmDelete(id: number | undefined): void {
    if (!id) {
      return;
    }

    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete this event?',
        message: `Log entry #${id} will be removed from the stream.`,
        confirmLabel: 'Delete event',
      },
    });

    ref.afterClosed().subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }
      this.logService.deleteLog(id).subscribe({
        next: () => this.snackBar.open(`Event #${id} deleted.`, 'OK', { duration: 3000 }),
        error: () => this.snackBar.open('Could not delete the event.', 'Close', { duration: 4000 }),
      });
    });
  }

  isFresh(entry: ILogEntry): boolean {
    return entry.id !== undefined && this.freshIds().has(entry.id);
  }

  clearFilters(): void {
    this.actionFilter.set('');
    this.ipFilter.set('');
    this.limit.set(PAGE_SIZE);
  }

  private markFresh(id: number | undefined): void {
    if (id === undefined) {
      return;
    }
    this.freshIds.update((set) => new Set(set).add(id));
    setTimeout(() => {
      this.freshIds.update((set) => {
        const next = new Set(set);
        next.delete(id);
        return next;
      });
    }, NEW_BADGE_MS);
  }
}
