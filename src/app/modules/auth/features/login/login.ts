import { Component } from '@angular/core';
import {  Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Auth } from '../../../../common/services/auth';


@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  email: string = '';
  password: string = '';

  constructor(

    private snackBar: MatSnackBar,
    private router: Router,
    private auth: Auth
  ) {}

  onLogin(): void {
    if (!this.email || !this.password) {
      this.snackBar.open('Please enter email and password', 'Close', { duration: 3000 });
      return;
    }

    this.auth.login({ Email: this.email, Password: this.password }).subscribe({
  next: () => {
    this.snackBar.open('Login successful!', 'Close', { duration: 3000 });
    this.router.navigateByUrl('/user/restaurants');
  },
      error: () => {
        this.snackBar.open('Invalid credentials!', 'Close', { duration: 3000 });
      }
    });
  }





}



