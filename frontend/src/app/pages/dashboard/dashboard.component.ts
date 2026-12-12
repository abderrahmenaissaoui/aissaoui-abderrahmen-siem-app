import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Severity } from '../../models/alert.model';
import { SeverityLabelPipe } from '../../pipes/severity-label-pipe';
import { TimeAgoPipe } from '../../pipes/time-ago-pipe';
import { AlertService } from '../../services/alert.service';
import { AuthService } from '../../services/auth.service';
import { LogService } from '../../services/log.service';

const SEVERITY_ORDER: Severity[] = ['critical', 'high', 'medium', 'low'];
const SEVERITY_WEIGHT: Record<Severity, number> = { critical: 8, high: 4, medium: 2, low: 1 };

interface IThreatLevel {
  label: string;
  tone: 'calm' | 'guarded' | 'elevated' | 'severe';
}

@Component({
  imports: [
    DatePipe,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    SeverityLabelPipe,
    TimeAgoPipe,
  ],
  selector: 'siem-dashboard',
  styleUrl: './dashboard.component.css',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  readonly alertService = inject(AlertService);
  readonly logService = inject(LogService);
  readonly authService = inject(AuthService);

  readonly totalAlerts = computed(() => this.alertService.alerts().length);
  readonly openAlerts = computed(
    () => this.alertService.alerts().filter((a) => a.status === 'open').length
  );
  readonly criticalAlerts = computed(
    () =>
      this.alertService.alerts().filter((a) => a.severity === 'critical' && a.status !== 'resolved')
        .length
  );
  readonly resolvedPercent = computed(() => {
    const total = this.totalAlerts();
    if (total === 0) {
      return 0;
    }
    const resolved = this.alertService.alerts().filter((a) => a.status === 'resolved').length;
    return Math.round((resolved / total) * 100);
  });

  /** Friendly greeting that follows the hour of the day. */
  readonly greeting = computed(() => {
    const hour = new Date().getHours();
    if (hour < 5) {
      return 'Still up';
    }
    return hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  });

  /** Weighted score of everything not resolved yet: a critical alert counts more than a low one. */
  readonly threatScore = computed(() =>
    this.alertService
      .alerts()
      .filter((a) => a.status !== 'resolved')
      .reduce((sum, a) => sum + SEVERITY_WEIGHT[a.severity], 0)
  );

  readonly threatPercent = computed(() => Math.min(100, Math.round((this.threatScore() / 40) * 100)));

  readonly threatLevel = computed<IThreatLevel>(() => {
    const score = this.threatScore();
    if (score === 0) {
      return { label: 'Calm', tone: 'calm' };
    }
    if (score < 10) {
      return { label: 'Guarded', tone: 'guarded' };
    }
    if (score < 24) {
      return { label: 'Elevated', tone: 'elevated' };
    }
    return { label: 'Severe', tone: 'severe' };
  });

  readonly headline = computed(() => {
    const critical = this.criticalAlerts();
    const open = this.openAlerts();
    if (critical > 0) {
      return `${critical} critical alert${critical > 1 ? 's' : ''} need${critical > 1 ? '' : 's'} your attention.`;
    }
    if (open > 0) {
      return `${open} open alert${open > 1 ? 's are' : ' is'} waiting for an analyst.`;
    }
    return 'All quiet. No open alerts right now.';
  });

  readonly selectedSeverity = linkedSignal({
    source: this.alertService.alerts,
    computation: (): Severity | null => null,
  });

  readonly severityBars = computed(() => {
    const alerts = this.alertService.alerts();
    const total = alerts.length || 1;

    return SEVERITY_ORDER.map((level) => {
      const count = alerts.filter((a) => a.severity === level).length;
      return { level, count, percent: Math.round((count / total) * 100) };
    });
  });

  /** CSS conic-gradient for the donut: one coloured slice per severity, in severity order. */
  readonly donutBackground = computed(() => {
    const total = this.totalAlerts();
    if (total === 0) {
      return 'var(--line)';
    }
    let start = 0;
    const stops: string[] = [];
    for (const bar of this.severityBars()) {
      if (bar.count === 0) {
        continue;
      }
      const end = start + (bar.count / total) * 100;
      stops.push(`var(--sev-${bar.level}) ${start}% ${end}%`);
      start = end;
    }
    return `conic-gradient(${stops.join(', ')})`;
  });

  readonly topIps = computed(() => {
    const counts = new Map<string, number>();
    for (const alert of this.alertService.alerts()) {
      counts.set(alert.ip, (counts.get(alert.ip) ?? 0) + 1);
    }
    const ranked = Array.from(counts.entries())
      .map(([ip, count]) => ({ ip, count }))
      .sort((a, b) => b.count - a.count || a.ip.localeCompare(b.ip))
      .slice(0, 5);
    const max = ranked[0]?.count ?? 1;
    return ranked.map((item) => ({ ...item, percent: Math.round((item.count / max) * 100) }));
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

  /** The six newest events, newest first. */
  readonly latestEvents = computed(() =>
    [...this.logService.logs()]
      .sort(
        (a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp) || (b.id ?? 0) - (a.id ?? 0)
      )
      .slice(0, 6)
  );

  ngOnInit(): void {
    this.alertService.loadAlerts();
    this.logService.loadLogs();
  }

  toggleSeverity(level: Severity): void {
    this.selectedSeverity.update((current) => (current === level ? null : level));
  }
}
