import { TestBed } from '@angular/core/testing';
import { HttpInterceptorFn } from '@angular/common/http';

import { JwtInterceptor } from './jwt.interceptor';

import { Auth } from '../services/auth';
import { HttpClient } from '@angular/common/http';

describe('tokenInterceptor', () => {
  let interceptor: JwtInterceptor;
  let auth: Auth;
  let http: HttpClient;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        Auth,
        { provide: HttpClient, useValue: {} }
      ]
    });
    auth = TestBed.inject(Auth);
    interceptor = new JwtInterceptor(auth);
  });

  it('should be created', () => {
    expect(interceptor).toBeTruthy();
  });
});
