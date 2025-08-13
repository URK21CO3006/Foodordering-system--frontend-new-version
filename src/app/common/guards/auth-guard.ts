import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Auth } from '../services/auth';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable, of } from 'rxjs';
import { switchMap, tap, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    private router: Router,
    private snackBar: MatSnackBar,
    private jwtHelper: JwtHelperService,
    private auth: Auth
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {
    const token = localStorage.getItem('AccessToken');
    const refreshToken = localStorage.getItem('RefreshToken');

    if (token && !this.jwtHelper.isTokenExpired(token)) {
      return of(true);
    }

    if (!token || !refreshToken) {
      this.snackBar.open('You must be logged in to access this page.', 'Close', { duration: 3000 });
      this.router.navigate(['/auth/login'], { queryParams: { returnUrl: state.url } });
      return of(false);
    }

    // Token expired, try refresh
    return this.auth.refreshTokens({ accessToken: token, refreshToken }).pipe(
      tap(success => {
        if (!success) {
          this.snackBar.open('Session expired. Please log in again.', 'Close', { duration: 3000 });
        this.router.navigate(['/auth/login'], { queryParams: { returnUrl: state.url } });
        }
      }),
      switchMap(success => of(success)),
      catchError(() => {
        this.snackBar.open('Session expired. Please log in again.', 'Close', { duration: 3000 });
       this.router.navigate(['/auth/login'], { queryParams: { returnUrl: state.url } });
        return of(false);
      })
    );
  }
}
