import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

export interface IConfirmDialogData {
  title: string;
  message: string;
  confirmLabel?: string;
}

@Component({
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  selector: 'siem-confirm-dialog',
  styleUrl: './confirm-dialog.component.css',
  templateUrl: './confirm-dialog.component.html',
})
export class ConfirmDialogComponent {
  readonly dialogRef = inject(MatDialogRef<ConfirmDialogComponent>);
  readonly data = inject<IConfirmDialogData>(MAT_DIALOG_DATA);
}
