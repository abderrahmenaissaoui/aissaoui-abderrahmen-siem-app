import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AlertItemComponent } from '../../components/alert-item/alert-item.component';
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog.component';
import { AlertStatus, IAlert, Severity } from '../../models/alert.model';
import { AlertService } from '../../services/alert.service';

type AlertSort = 'newest' | 'oldest' | 'severity';

const SEVERITY_RANK: Record<Severity, number> = { critical: 4, high: 3, medium: 2, low: 1 };

@Component({
  imports: [
    FormsModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    AlertItemComponent,
  ],
  selector: 'siem-alerts',
  styleUrl: './alerts.component.css',
  templateUrl: './alerts.component.html',
})
export class AlertsComponent implements OnInit {
  readonly alertService = inject(AlertService);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  readonly severityFilter = signal<Severity | ''>('');
  readonly statusFilter = signal<AlertStatus | ''>('');
  readonly searchText = signal('');
  readonly sort = signal<AlertSort>('newest');

  readonly statusTabs: { value: AlertStatus | ''; label: string }[] = [
    { value: '', label: 'All' },
    { value: 'open', label: 'Open' },
    { value: 'investigating', label: 'Investigating' },
    { value: 'resolved', label: 'Resolved' },
  ];

  /** How many alerts each status tab would show (ignores the status tab itself, respects the rest). */
  readonly statusCounts = computed(() => {
    const base = this.alertService.alerts().filter((a) => this.matchesSearchAndSeverity(a));
    return {
      '': base.length,
      open: base.filter((a) => a.status === 'open').length,
      investigating: base.filter((a) => a.status === 'investigating').length,
      resolved: base.filter((a) => a.status === 'resolved').length,
    };
  });

  readonly filteredAlerts = computed(() => {
    const status = this.statusFilter();
    const list = this.alertService
      .alerts()
      .filter((a) => this.matchesSearchAndSeverity(a) && (!status || a.status === status));

    const byTime = (a: IAlert, b: IAlert) => Date.parse(b.timestamp) - Date.parse(a.timestamp);
    switch (this.sort()) {
      case 'oldest':
        return [...list].sort((a, b) => byTime(b, a));
      case 'severity':
        return [...list].sort(
          (a, b) => SEVERITY_RANK[b.severity] - SEVERITY_RANK[a.severity] || byTime(a, b)
        );
      default:
        return [...list].sort(byTime);
    }
  });

  readonly hasFilters = computed(
    () => !!this.severityFilter() || !!this.statusFilter() || !!this.searchText().trim()
  );

  ngOnInit(): void {
    this.alertService.loadAlerts();
  }

  onViewAlert(id: number): void {
    this.router.navigate(['/alerts', id]);
  }

  onDeleteAlert(id: number): void {
    const alert = this.alertService.alerts().find((a) => a.id === id);
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete this alert?',
        message: `Alert #${id}${alert ? ` (${alert.attackType} from ${alert.ip})` : ''} and its notes will be removed.`,
        confirmLabel: 'Delete alert',
      },
    });

    ref.afterClosed().subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }
      this.alertService.deleteAlert(id).subscribe({
        next: () => this.snackBar.open(`Alert #${id} deleted.`, 'OK', { duration: 3000 }),
        error: () => this.snackBar.open('Could not delete the alert.', 'Close', { duration: 4000 }),
      });
    });
  }

  clearFilters(): void {
    this.severityFilter.set('');
    this.statusFilter.set('');
    this.searchText.set('');
  }

  private matchesSearchAndSeverity(alert: IAlert): boolean {
    const severity = this.severityFilter();
    const term = this.searchText().trim().toLowerCase();

    if (severity && alert.severity !== severity) {
      return false;
    }
    if (term) {
      return (
        alert.ip.toLowerCase().includes(term) ||
        alert.description.toLowerCase().includes(term) ||
        alert.attackType.toLowerCase().includes(term)
      );
    }
    return true;
  }
}
