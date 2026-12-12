import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AlertService, IAnalysisResult } from '../../services/alert.service';
import { ILogImportResult, LogService } from '../../services/log.service';

const SAMPLE_LINES = [
  '2026-10-24 22:10:00 LOGIN_FAILED user=admin ip=45.99.1.2',
  '2026-10-24 22:10:30 LOGIN_FAILED user=admin ip=45.99.1.2',
  '2026-10-24 22:11:00 LOGIN_FAILED user=admin ip=45.99.1.2',
  '2026-10-24 22:11:30 LOGIN_FAILED user=admin ip=45.99.1.2',
  '2026-10-24 22:12:00 LOGIN_FAILED user=admin ip=45.99.1.2',
  "2026-10-24 22:13:00 REQUEST url=/api/users?id=1' OR 1=1-- ip=45.99.1.3",
].join('\n');

@Component({
  imports: [FormsModule, RouterLink, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  selector: 'siem-analyzer',
  styleUrl: './analyzer.component.css',
  templateUrl: './analyzer.component.html',
})
export class AnalyzerComponent {
  private readonly logService = inject(LogService);
  private readonly alertService = inject(AlertService);
  private readonly snackBar = inject(MatSnackBar);

  readonly rawLines = signal(SAMPLE_LINES);

  readonly importing = signal(false);
  readonly analyzing = signal(false);
  readonly error = signal<string | null>(null);
  readonly importResult = signal<ILogImportResult | null>(null);
  readonly analysisResult = signal<IAnalysisResult | null>(null);

  /** Number of non-empty lines in the text area. */
  readonly lineCount = computed(
    () => this.rawLines().split('\n').filter((line) => line.trim().length > 0).length
  );

  /** One entry per detection rule, with the number of alerts it created. */
  readonly rules = computed(() => {
    const by = this.analysisResult()?.byRule;
    return [
      { name: 'Brute force', hint: '5+ failed logins from one IP', icon: 'password', count: by?.bruteForce ?? 0 },
      { name: 'SQL injection', hint: 'SQL keywords inside request URLs', icon: 'storage', count: by?.sqlInjection ?? 0 },
      { name: 'Suspicious login', hint: 'A success right after failures', icon: 'person_search', count: by?.suspiciousLogin ?? 0 },
    ];
  });

  loadSample(): void {
    this.rawLines.set(SAMPLE_LINES);
  }

  clear(): void {
    this.rawLines.set('');
    this.importResult.set(null);
  }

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
        this.snackBar.open(
          `Imported ${res.imported.length} line(s), rejected ${res.rejected.length}.`,
          'OK',
          { duration: 3500 }
        );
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
