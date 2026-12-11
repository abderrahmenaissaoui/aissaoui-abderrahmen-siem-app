import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const snackBar = inject(MatSnackBar);
  const router = inject(Router);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401 && !router.url.startsWith('/login')) {
        authService.logout();
        snackBar.open('Session expired. Please log in again.', 'Close', { duration: 3500 });
      } else if (err.status === 403) {
        snackBar.open('Access denied: admin role required.', 'Close', { duration: 3500 });
      } else if (err.status === 0 || err.status >= 500) {
        snackBar.open('Server or network error. Please try again.', 'Close', { duration: 3500 });
      }
      return throwError(() => err);
    })
  );
};
