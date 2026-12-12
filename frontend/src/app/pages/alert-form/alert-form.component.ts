import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AlertStatus, AttackType, Severity } from '../../models/alert.model';
import { SeverityLabelPipe } from '../../pipes/severity-label-pipe';
import { AlertService } from '../../services/alert.service';
import { ipAddressValidator } from '../../validators/custom-validators';

@Component({
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
    SeverityLabelPipe,
  ],
  selector: 'siem-alert-form',
  styleUrl: './alert-form.component.css',
  templateUrl: './alert-form.component.html',
})
export class AlertFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);
  private readonly alertService = inject(AlertService);

  readonly attackTypes: AttackType[] = ['Brute Force', 'SQL Injection', 'Suspicious Login'];
  readonly severities: Severity[] = ['low', 'medium', 'high', 'critical'];
  readonly statuses: AlertStatus[] = ['open', 'investigating', 'resolved'];

  readonly typeIcons: Record<AttackType, string> = {
    'Brute Force': 'password',
    'SQL Injection': 'storage',
    'Suspicious Login': 'person_search',
  };

  readonly editId = signal<number | null>(null);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly serverErrors = signal<string[]>([]);

  readonly alertForm = this.fb.nonNullable.group({
    attackType: ['Brute Force' as AttackType, [Validators.required]],
    severity: ['medium' as Severity, [Validators.required]],
    status: ['open' as AlertStatus, [Validators.required]],
    ip: ['', [Validators.required, ipAddressValidator()]],
    description: ['', [Validators.required, Validators.minLength(5)]],
  });

  ngOnInit(): void {
    const rawId = this.route.snapshot.paramMap.get('id');
    if (!rawId) {
      return;
    }

    const id = Number(rawId);
    if (!Number.isInteger(id) || id <= 0) {
      this.serverErrors.set(['Invalid alert ID.']);
      return;
    }

    this.editId.set(id);
    this.loading.set(true);
    this.alertService.getAlertById(id).subscribe({
      next: (alert) => {
        this.alertForm.patchValue({
          attackType: alert.attackType,
          severity: alert.severity,
          status: alert.status,
          ip: alert.ip,
          description: alert.description,
        });
        this.loading.set(false);
      },
      error: () => {
        this.serverErrors.set(['Could not load alert for editing.']);
        this.loading.set(false);
      },
    });
  }

  onSubmit(): void {
    if (this.alertForm.invalid) {
      this.alertForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.serverErrors.set([]);

    const value = this.alertForm.getRawValue();
    const id = this.editId();

    const request$ = id
      ? this.alertService.updateAlert(id, value)
      : this.alertService.createAlert({
          attackType: value.attackType,
          severity: value.severity,
          ip: value.ip,
          description: value.description,
        });

    request$.subscribe({
      next: (saved) => {
        this.saving.set(false);
        this.snackBar.open(id ? 'Alert updated.' : 'Alert created.', 'Close', {
          duration: 3000,
        });
        this.router.navigate(['/alerts', saved.id]);
      },
      error: (err) => {
        this.saving.set(false);
        const details = err?.error?.details;
        if (Array.isArray(details) && details.length > 0) {
          this.serverErrors.set(details);
        } else {
          this.serverErrors.set([err?.error?.error || 'Could not save alert.']);
        }
      },
    });
  }
}
