import { Component } from '@angular/core';
import { ILogEntry } from '../../models/log-entry.model';

@Component({
  imports: [],
  selector: 'siem-dashboard',
  styleUrl: './dashboard.component.css',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  logLine: ILogEntry = {
    timestamp: '2026-10-24 10:01:03',
    action: 'LOGIN_FAILED',
    ip: '45.12.8.9',
    username: 'admin',
  };
}
