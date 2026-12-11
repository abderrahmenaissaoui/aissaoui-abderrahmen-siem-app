import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { AlertItemComponent } from '../../components/alert-item/alert-item.component';
import { AlertStatus, Severity } from '../../models/alert.model';
import { AlertService } from '../../services/alert.service';

@Component({
  imports: [
    FormsModule,
    RouterLink,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    AlertItemComponent,
  ],
  selector: 'siem-alerts',
  styleUrl: './alerts.component.css',
  templateUrl: './alerts.component.html',
})
export class AlertsComponent implements OnInit {
  readonly alertService = inject(AlertService);
  private readonly router = inject(Router);

  readonly severityFilter = signal<Severity | ''>('');
  readonly statusFilter = signal<AlertStatus | ''>('');
  readonly searchText = signal('');

  readonly filteredAlerts = computed(() => {
    const severity = this.severityFilter();
    const status = this.statusFilter();
    const term = this.searchText().trim().toLowerCase();

    return this.alertService.alerts().filter((alert) => {
      if (severity && alert.severity !== severity) {
        return false;
      }
      if (status && alert.status !== status) {
        return false;
      }
      if (term) {
        const inIp = alert.ip.toLowerCase().includes(term);
        const inDesc = alert.description.toLowerCase().includes(term);
        const inType = alert.attackType.toLowerCase().includes(term);
        if (!inIp && !inDesc && !inType) {
          return false;
        }
      }
      return true;
    });
  });

  ngOnInit(): void {
    this.alertService.loadAlerts();
  }

  onViewAlert(id: number): void {
    this.router.navigate(['/alerts', id]);
  }

  onDeleteAlert(id: number): void {
    this.alertService.deleteAlert(id).subscribe();
  }

  clearFilters(): void {
    this.severityFilter.set('');
    this.statusFilter.set('');
    this.searchText.set('');
  }
}
