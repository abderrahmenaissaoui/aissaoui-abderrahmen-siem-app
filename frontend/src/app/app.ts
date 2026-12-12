import { Component, HostListener, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AlertService } from './services/alert.service';
import { AuthService } from './services/auth.service';
import { ThemeService } from './services/theme.service';

interface INavLink {
  label: string;
  path: string;
  icon: string;
}

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatButtonModule, MatIconModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  readonly authService = inject(AuthService);
  readonly themeService = inject(ThemeService);
  private readonly alertService = inject(AlertService);

  readonly menuOpen = signal(false);

  private readonly baseLinks: INavLink[] = [
    { label: 'Dashboard', path: '/dashboard', icon: 'space_dashboard' },
    { label: 'Alerts', path: '/alerts', icon: 'notifications_active' },
    { label: 'Event stream', path: '/logs', icon: 'stream' },
    { label: 'Analyzer', path: '/analyzer', icon: 'radar' },
  ];

  readonly navLinks = computed<INavLink[]>(() =>
    this.authService.isAdmin()
      ? [...this.baseLinks, { label: 'Users', path: '/admin/users', icon: 'group' }]
      : this.baseLinks
  );

  /** Number shown on the Alerts link: alerts that still need someone. */
  readonly openAlertCount = computed(
    () => this.alertService.alerts().filter((a) => a.status === 'open').length
  );

  readonly initial = computed(() => (this.authService.currentUser()?.username ?? '?').charAt(0));

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.alertService.loadAlerts();
    }
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  @HostListener('document:keydown.escape')
  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
