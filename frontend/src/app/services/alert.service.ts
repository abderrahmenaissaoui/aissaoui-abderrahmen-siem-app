import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API_BASE_URL } from '../core/api.config';
import { AlertStatus, AttackType, IAlert, Severity } from '../models/alert.model';

export interface IAlertPayload {
  attackType: AttackType;
  severity: Severity;
  status?: AlertStatus;
  ip: string;
  description: string;
  notes?: string[];
}

export interface IAnalysisResult {
  totalCreated: number;
  byRule: {
    bruteForce: number;
    sqlInjection: number;
    suspiciousLogin: number;
  };
  createdAlerts: IAlert[];
}

@Injectable({
  providedIn: 'root',
})
export class AlertService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${API_BASE_URL}/alerts`;

  private readonly alertsState = signal<IAlert[]>([]);
  private readonly loadingState = signal(false);
  private readonly errorState = signal<string | null>(null);

  readonly alerts = this.alertsState.asReadonly();
  readonly loading = this.loadingState.asReadonly();
  readonly error = this.errorState.asReadonly();

  loadAlerts(): void {
    this.loadingState.set(true);
    this.errorState.set(null);

    this.http.get<IAlert[]>(this.baseUrl).subscribe({
      next: (data) => {
        this.alertsState.set(data);
        this.loadingState.set(false);
      },
      error: (err) => {
        this.errorState.set(err?.error?.error || 'Failed to load alerts from the server.');
        this.loadingState.set(false);
      },
    });
  }

  getAlertById(id: number): Observable<IAlert> {
    return this.http.get<IAlert>(`${this.baseUrl}/${id}`);
  }

  createAlert(payload: IAlertPayload): Observable<IAlert> {
    return this.http.post<IAlert>(this.baseUrl, payload).pipe(
      tap((created) => this.alertsState.update((list) => [...list, created]))
    );
  }

  updateAlert(id: number, payload: IAlertPayload): Observable<IAlert> {
    return this.http.put<IAlert>(`${this.baseUrl}/${id}`, payload).pipe(
      tap((updated) =>
        this.alertsState.update((list) => list.map((a) => (a.id === id ? updated : a)))
      )
    );
  }

  updateStatus(id: number, status: AlertStatus): Observable<IAlert> {
    return this.http.patch<IAlert>(`${this.baseUrl}/${id}/status`, { status }).pipe(
      tap((updated) =>
        this.alertsState.update((list) => list.map((a) => (a.id === id ? updated : a)))
      )
    );
  }

  addNote(id: number, note: string): Observable<IAlert> {
    return this.http.post<IAlert>(`${this.baseUrl}/${id}/notes`, { note }).pipe(
      tap((updated) =>
        this.alertsState.update((list) => list.map((a) => (a.id === id ? updated : a)))
      )
    );
  }

  deleteAlert(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      tap(() => this.alertsState.update((list) => list.filter((a) => a.id !== id)))
    );
  }

  runAnalysis(): Observable<IAnalysisResult> {
    return this.http
      .post<IAnalysisResult>(`${API_BASE_URL}/analysis/run`, {})
      .pipe(tap(() => this.loadAlerts()));
  }
}
