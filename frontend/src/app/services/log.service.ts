import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API_BASE_URL } from '../core/api.config';
import { ILogEntry, LogAction } from '../models/log-entry.model';

export interface ILogEntryPayload {
  action: LogAction;
  ip: string;
  username?: string;
  url?: string;
  timestamp?: string;
}

export interface ILogImportResult {
  imported: ILogEntry[];
  rejected: { line: string; reason: string }[];
}

@Injectable({
  providedIn: 'root',
})
export class LogService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${API_BASE_URL}/logs`;

  private readonly logsState = signal<ILogEntry[]>([]);
  private readonly loadingState = signal(false);
  private readonly errorState = signal<string | null>(null);

  readonly logs = this.logsState.asReadonly();
  readonly loading = this.loadingState.asReadonly();
  readonly error = this.errorState.asReadonly();

  loadLogs(): void {
    this.loadingState.set(true);
    this.errorState.set(null);

    this.http.get<ILogEntry[]>(this.baseUrl).subscribe({
      next: (data) => {
        this.logsState.set(data);
        this.loadingState.set(false);
      },
      error: (err) => {
        this.errorState.set(err?.error?.error || 'Failed to load log entries.');
        this.loadingState.set(false);
      },
    });
  }

  createLog(payload: ILogEntryPayload): Observable<ILogEntry> {
    return this.http.post<ILogEntry>(this.baseUrl, payload).pipe(
      tap((created) => this.logsState.update((list) => [created, ...list]))
    );
  }

  importLogs(lines: string): Observable<ILogImportResult> {
    return this.http.post<ILogImportResult>(`${this.baseUrl}/import`, { lines }).pipe(
      tap((result) => {
        if (result.imported.length > 0) {
          this.logsState.update((list) => [...result.imported, ...list]);
        }
      })
    );
  }

  deleteLog(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      tap(() => this.logsState.update((list) => list.filter((entry) => entry.id !== id)))
    );
  }
}
