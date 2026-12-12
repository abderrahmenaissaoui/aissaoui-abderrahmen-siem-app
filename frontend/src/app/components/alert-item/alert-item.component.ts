import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AttackType, IAlert } from '../../models/alert.model';
import { SeverityLabelPipe } from '../../pipes/severity-label-pipe';
import { TimeAgoPipe } from '../../pipes/time-ago-pipe';
import { AuthService } from '../../services/auth.service';

const TYPE_ICONS: Record<AttackType, string> = {
  'Brute Force': 'password',
  'SQL Injection': 'storage',
  'Suspicious Login': 'person_search',
};

@Component({
  imports: [DatePipe, MatButtonModule, MatIconModule, SeverityLabelPipe, TimeAgoPipe],
  selector: 'siem-alert-item',
  styleUrl: './alert-item.component.css',
  templateUrl: './alert-item.component.html',
})
export class AlertItemComponent {
  readonly authService = inject(AuthService);
  @Input({ required: true }) alert!: IAlert;
  @Output() view = new EventEmitter<number>();
  @Output() remove = new EventEmitter<number>();

  get typeIcon(): string {
    return TYPE_ICONS[this.alert.attackType] ?? 'shield';
  }
}
