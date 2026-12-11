import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog.component';
import { AlertStatus, IAlert } from '../../models/alert.model';
import { SeverityLabelPipe } from '../../pipes/severity-label-pipe';
import { AlertService } from '../../services/alert.service';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [
    DatePipe,
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatListModule,
    MatProgressSpinnerModule,
    SeverityLabelPipe,
  ],
  selector: 'siem-alert-detail',
  styleUrl: './alert-detail.component.css',
  templateUrl: './alert-detail.component.html',
})
export class AlertDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly dialog = inject(MatDialog);
  private readonly alertService = inject(AlertService);
  readonly authService = inject(AuthService);

  readonly alert = signal<IAlert | null>(null);
  readonly loading = signal(true);
  readonly notFound = signal(false);
  readonly error = signal<string | null>(null);
  readonly saving = signal(false);

  readonly nextStatus = computed<AlertStatus | null>(() => {
    const current = this.alert()?.status;
    if (current === 'open') {
      return 'investigating';
    }
    if (current === 'investigating') {
      return 'resolved';
    }
    return null;
  });

  readonly noteForm = this.fb.nonNullable.group({
    note: ['', [Validators.required, Validators.minLength(3)]],
  });

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!Number.isInteger(id) || id <= 0) {
      this.loading.set(false);
      this.notFound.set(true);
      return;
    }

    this.alertService.getAlertById(id).subscribe({
      next: (data) => {
        this.alert.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        if (err?.status === 404 || err?.status === 400) {
          this.notFound.set(true);
        } else {
          this.error.set('Failed to load alert details.');
        }
      },
    });
  }

  advanceStatus(): void {
    const currentAlert = this.alert();
    const target = this.nextStatus();
    if (!currentAlert || !target) {
      return;
    }

    this.saving.set(true);
    this.alertService.updateStatus(currentAlert.id, target).subscribe({
      next: (updated) => {
        this.alert.set(updated);
        this.saving.set(false);
      },
      error: () => {
        this.error.set('Could not update alert status.');
        this.saving.set(false);
      },
    });
  }

  submitNote(): void {
    const currentAlert = this.alert();
    if (!currentAlert || this.noteForm.invalid) {
      return;
    }

    const noteText = this.noteForm.controls.note.value.trim();
    if (noteText.length < 3) {
      return;
    }

    this.saving.set(true);
    this.alertService.addNote(currentAlert.id, noteText).subscribe({
      next: (updated) => {
        this.alert.set(updated);
        this.noteForm.reset();
        this.saving.set(false);
      },
      error: () => {
        this.error.set('Could not add note.');
        this.saving.set(false);
      },
    });
  }

  confirmDelete(): void {
    const currentAlert = this.alert();
    if (!currentAlert) {
      return;
    }

    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete Alert',
        message: `Are you sure you want to delete alert #${currentAlert.id} (${currentAlert.attackType})?`,
        confirmLabel: 'Delete',
      },
    });

    ref.afterClosed().subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }
      this.saving.set(true);
      this.alertService.deleteAlert(currentAlert.id).subscribe({
        next: () => {
          this.router.navigate(['/alerts']);
        },
        error: () => {
          this.error.set('Could not delete alert.');
          this.saving.set(false);
        },
      });
    });
  }
}
