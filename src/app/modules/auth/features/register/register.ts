import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterModule, Router } from '@angular/router';
import { Auth } from '../../../../common/services/auth';



@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  name = '';
  email = '';
  password = '';
  phoneNumber = '';

  constructor(

    private router: Router,
    private snackBar: MatSnackBar,
    private auth:Auth
  ) {}

  onRegister(): void {
    if (!this.name || !this.email || !this.password) {
      this.snackBar.open('Please fill all fields!', 'Close', { duration: 3000 });
      return;
    }


    const registerData = {
      name: this.name,
      email: this.email,
      password: this.password,
      phoneNumber: this.phoneNumber || '0000000000'
    };


    this.auth.register(registerData).subscribe({
      next: () => {
        this.snackBar.open('Registration successful!', 'Close', { duration: 3000 });
        this.router.navigate(['/']);
      },
      error: () => {
        this.snackBar.open('Registration failed or user already exists!', 'Close', { duration: 3000 });
      }
    });
  }



  }



