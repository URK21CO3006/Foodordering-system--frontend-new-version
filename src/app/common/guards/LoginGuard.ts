import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginGuard implements CanActivate {
  constructor(private router: Router, private jwtHelper: JwtHelperService) {}

  canActivate(): Observable<boolean> {
    const token = localStorage.getItem('AccessToken');
    if (token && !this.jwtHelper.isTokenExpired(token)) {
      this.router.navigate(['/user/restaurants']);
      return of(false);
    }
    return of(true);
  }
}
