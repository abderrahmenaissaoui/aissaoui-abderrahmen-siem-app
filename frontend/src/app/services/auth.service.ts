import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { API_BASE_URL } from '../core/api.config';
import { IUser } from '../models/user.model';

export interface ILoginResponse {
  token: string;
  user: IUser;
}

const TOKEN_KEY = 'siem_token';
const USER_KEY = 'siem_user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly tokenState = signal<string | null>(sessionStorage.getItem(TOKEN_KEY));
  private readonly userState = signal<IUser | null>(this.readStoredUser());

  readonly token = this.tokenState.asReadonly();
  readonly currentUser = this.userState.asReadonly();
  readonly isLoggedIn = computed(() => this.userState() !== null && this.tokenState() !== null);
  readonly role = computed(() => this.userState()?.role ?? null);
  readonly isAdmin = computed(() => this.role() === 'admin');

  login(username: string, password: string): Observable<ILoginResponse> {
    return this.http
      .post<ILoginResponse>(`${API_BASE_URL}/auth/login`, { username, password })
      .pipe(
        tap((res) => {
          sessionStorage.setItem(TOKEN_KEY, res.token);
          sessionStorage.setItem(USER_KEY, JSON.stringify(res.user));
          this.tokenState.set(res.token);
          this.userState.set(res.user);
        })
      );
  }

  logout(): void {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USER_KEY);
    this.tokenState.set(null);
    this.userState.set(null);
    this.router.navigate(['/login']);
  }

  getUsers(): Observable<IUser[]> {
    return this.http.get<IUser[]>(`${API_BASE_URL}/users`);
  }

  private readStoredUser(): IUser | null {
    const raw = sessionStorage.getItem(USER_KEY);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as IUser;
    } catch {
      return null;
    }
  }
}
