import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { IAlert } from '../../models/alert.model';
import { SeverityLabelPipe } from '../../pipes/severity-label-pipe';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [
    DatePipe,
    MatCardModule,
    MatChipsModule,
    MatButtonModule,
    MatIconModule,
    SeverityLabelPipe,
  ],
  selector: 'siem-alert-item',
  styleUrl: './alert-item.component.css',
  templateUrl: './alert-item.component.html',
})
export class AlertItemComponent {
  readonly authService = inject(AuthService);
  @Input({ required: true }) alert!: IAlert;
  @Output() view = new EventEmitter<number>();
  @Output() remove = new EventEmitter<number>();
}
