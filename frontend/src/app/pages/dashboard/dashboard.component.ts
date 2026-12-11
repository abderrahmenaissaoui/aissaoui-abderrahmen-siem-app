import { Component } from '@angular/core';
<<<<<<< HEAD
import { IAlert } from '../../models/alert.model';
=======
>>>>>>> us6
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
<<<<<<< HEAD

  sampleAlert: IAlert = {
    id: 1,
    attackType: 'Brute Force',
    severity: 'high',
    status: 'open',
    ip: '45.12.8.9',
    timestamp: '2026-10-24 10:01:05',
    description: 'Multiple failed login attempts on admin account',
    notes: [],
  };
=======
>>>>>>> us6
}
