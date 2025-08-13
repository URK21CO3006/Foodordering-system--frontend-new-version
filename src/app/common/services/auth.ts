import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, map, catchError, of } from 'rxjs';
import { RegisterRequest } from '../dtos/RegisterRequestDto';
import { LoginRequest } from '../dtos/LoginRequestDto';

export type { LoginRequest } from '../dtos/LoginRequestDto';
export type { RegisterRequest } from '../dtos/RegisterRequestDto';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private baseUrl = 'https://localhost:5001/api/v1/Auth';

  constructor(private http: HttpClient) {}

  register(data: RegisterRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, data);
  }

 login(data: LoginRequest): Observable<any> {
  return this.http.post<any>(`${this.baseUrl}/login`, data).pipe(
    tap(response => {
      const token = response?.result?.Token;
      const refreshToken = response?.result?.RefreshToken;
      console.log(token);
      console.log(refreshToken);
     if (response?.result?.Token && response?.result?.RefreshToken) {
  this.saveTokens(response.result.Token, response.result.RefreshToken);
}

if (response?.result?.User) {
  localStorage.setItem('user', JSON.stringify(response.result.User));
}
    })
  );
}

  getCurrentUser(): any {
    const userJson = localStorage.getItem('user');
    if (!userJson) return null;

    const user = JSON.parse(userJson);

    return {
      ...user,
      UserId: user.UserId || user.userId || user.id || 0
    };
  }

saveTokens(AccessToken: string, RefreshToken: string) {
  localStorage.setItem('AccessToken', AccessToken);
  localStorage.setItem('RefreshToken', RefreshToken);
}

getAccessToken(): string | null {
  return localStorage.getItem('AccessToken');
}
getRefreshToken(): string | null {
  return localStorage.getItem('RefreshToken'); // now matches saved key
}


  isLoggedIn(): boolean {
    return !!this.getAccessToken();
  }

  logout() {
    localStorage.removeItem('AccessToken');
    localStorage.removeItem('RefreshToken');
    localStorage.removeItem('user');
  }

refreshTokens(tokens: { accessToken: string; refreshToken: string }): Observable<boolean> {
  return this.http.post<{ accessToken: string; refreshToken: string }>(
    `${this.baseUrl}/refresh-token`,
    tokens
  ).pipe(
    tap(res => {
      if (res.accessToken && res.refreshToken) {
        this.saveTokens(res.accessToken, res.refreshToken);
      }
    }),
    map(() => true),
    catchError(() => of(false))
  );
}


}
