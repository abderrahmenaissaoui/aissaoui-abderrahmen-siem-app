import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AlertService, IAnalysisResult } from '../../services/alert.service';
import { ILogImportResult, LogService } from '../../services/log.service';

@Component({
  imports: [
    FormsModule,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatListModule,
    MatProgressSpinnerModule,
  ],
  selector: 'siem-analyzer',
  styleUrl: './analyzer.component.css',
  templateUrl: './analyzer.component.html',
})
export class AnalyzerComponent {
  private readonly logService = inject(LogService);
  private readonly alertService = inject(AlertService);

  readonly rawLines = signal(
    [
      '2026-10-24 22:10:00 LOGIN_FAILED user=admin ip=45.99.1.2',
      '2026-10-24 22:10:30 LOGIN_FAILED user=admin ip=45.99.1.2',
      '2026-10-24 22:11:00 LOGIN_FAILED user=admin ip=45.99.1.2',
      '2026-10-24 22:11:30 LOGIN_FAILED user=admin ip=45.99.1.2',
      '2026-10-24 22:12:00 LOGIN_FAILED user=admin ip=45.99.1.2',
      "2026-10-24 22:13:00 REQUEST url=/api/users?id=1' OR 1=1-- ip=45.99.1.3",
    ].join('\n')
  );

  readonly importing = signal(false);
  readonly analyzing = signal(false);
  readonly error = signal<string | null>(null);
  readonly importResult = signal<ILogImportResult | null>(null);
  readonly analysisResult = signal<IAnalysisResult | null>(null);

  onImport(): void {
    const text = this.rawLines().trim();
    if (!text) {
      this.error.set('Please paste at least one log line before importing.');
      return;
    }

    this.importing.set(true);
    this.error.set(null);

    this.logService.importLogs(text).subscribe({
      next: (res) => {
        this.importResult.set(res);
        this.importing.set(false);
      },
      error: (err) => {
        this.error.set(err?.error?.error || 'Could not import log lines.');
        this.importing.set(false);
      },
    });
  }

  onRunAnalysis(): void {
    this.analyzing.set(true);
    this.error.set(null);

    this.alertService.runAnalysis().subscribe({
      next: (res) => {
        this.analysisResult.set(res);
        this.analyzing.set(false);
      },
      error: (err) => {
        this.error.set(err?.error?.error || 'Could not run detection analysis.');
        this.analyzing.set(false);
      },
    });
  }
}
