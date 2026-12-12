import { Component, OnInit, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { IUser } from '../../models/user.model';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  selector: 'siem-users',
  styleUrl: './users.component.css',
  templateUrl: './users.component.html',
})
export class UsersComponent implements OnInit {
  private readonly authService = inject(AuthService);

  readonly roleHints: Record<string, string> = {
    admin: 'Manages alerts, logs and users',
    analyst: 'Investigates alerts and adds notes',
  };

  readonly users = signal<IUser[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.authService.getUsers().subscribe({
      next: (data) => {
        this.users.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load users.');
        this.loading.set(false);
      },
    });
  }
}
