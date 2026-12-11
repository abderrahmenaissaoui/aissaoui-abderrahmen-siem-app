import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog.component';
import { LogAction } from '../../models/log-entry.model';
import { LogService } from '../../services/log.service';
import { AuthService } from '../../services/auth.service';
import {
  ipAddressValidator,
  logEntryCrossFieldValidator,
} from '../../validators/custom-validators';

@Component({
  imports: [
    DatePipe,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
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

  readonly actions: LogAction[] = ['LOGIN_SUCCESS', 'LOGIN_FAILED', 'REQUEST'];
  readonly actionFilter = signal<LogAction | ''>('');
  readonly ipFilter = signal('');
  readonly saving = signal(false);
  readonly submitError = signal<string | null>(null);

  readonly filteredLogs = computed(() => {
    const action = this.actionFilter();
    const ip = this.ipFilter().trim().toLowerCase();

    return this.logService.logs().filter((entry) => {
      if (action && entry.action !== action) {
        return false;
      }
      if (ip && !entry.ip.toLowerCase().includes(ip)) {
        return false;
      }
      return true;
    });
  });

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
        next: () => {
          this.saving.set(false);
          this.logForm.reset({ action: 'LOGIN_FAILED', ip: '', username: '', url: '' });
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
        title: 'Delete Log Entry',
        message: `Are you sure you want to delete log entry #${id}?`,
        confirmLabel: 'Delete',
      },
    });

    ref.afterClosed().subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }
      this.logService.deleteLog(id).subscribe();
    });
  }

  clearFilters(): void {
    this.actionFilter.set('');
    this.ipFilter.set('');
  }
}
