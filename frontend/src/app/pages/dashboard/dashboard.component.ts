import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Severity } from '../../models/alert.model';
import { SeverityLabelPipe } from '../../pipes/severity-label-pipe';
import { AlertService } from '../../services/alert.service';

@Component({
  imports: [
    DatePipe,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatIconModule,
    MatListModule,
    MatProgressSpinnerModule,
    SeverityLabelPipe,
  ],
  selector: 'siem-dashboard',
  styleUrl: './dashboard.component.css',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  readonly alertService = inject(AlertService);

  readonly totalAlerts = computed(() => this.alertService.alerts().length);
  readonly openAlerts = computed(
    () => this.alertService.alerts().filter((a) => a.status === 'open').length
  );
  readonly criticalAlerts = computed(
    () => this.alertService.alerts().filter((a) => a.severity === 'critical').length
  );

  readonly selectedSeverity = linkedSignal({
    source: this.alertService.alerts,
    computation: (): Severity | null => null,
  });

  readonly severityBars = computed(() => {
    const alerts = this.alertService.alerts();
    const total = alerts.length || 1;
    const levels: Severity[] = ['critical', 'high', 'medium', 'low'];

    return levels.map((level) => {
      const count = alerts.filter((a) => a.severity === level).length;
      return {
        level,
        count,
        percent: Math.round((count / total) * 100),
      };
    });
  });

  readonly topIps = computed(() => {
    const counts = new Map<string, number>();
    for (const alert of this.alertService.alerts()) {
      counts.set(alert.ip, (counts.get(alert.ip) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([ip, count]) => ({ ip, count }))
      .sort((a, b) => b.count - a.count || a.ip.localeCompare(b.ip))
      .slice(0, 5);
  });

  readonly recentAlerts = computed(() => {
    const filter = this.selectedSeverity();
    const list = filter
      ? this.alertService.alerts().filter((a) => a.severity === filter)
      : this.alertService.alerts();

    return [...list]
      .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp))
      .slice(0, 5);
  });

  ngOnInit(): void {
    this.alertService.loadAlerts();
  }

  toggleSeverity(level: Severity): void {
    this.selectedSeverity.update((current) => (current === level ? null : level));
  }
}
