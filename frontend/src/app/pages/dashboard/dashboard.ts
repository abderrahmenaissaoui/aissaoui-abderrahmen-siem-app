import { Component } from '@angular/core';
import { IAlert } from '../../models/alert.model';
import { ILogEntry } from '../../models/log-entry.model';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  logLine: ILogEntry = {
  timestamp: '2026-10-24 10:01:03',
  action: 'LOGIN_FAILED',
  ip: '45.12.8.9',
  username: 'admin'
};
}
