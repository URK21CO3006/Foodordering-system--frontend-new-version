
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Auth } from '../../../common/services/auth';
@Component({
  selector: 'app-user-profile',
  standalone: false,
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css'
})

export class UserProfile implements OnInit {
  user: any = null;
  shippingAddress: any = null;

  constructor(private auth: Auth) {}

  ngOnInit(): void {
    this.user = this.auth.getCurrentUser();
    console.log('Loaded user:', this.user);

    const shippingAddressJson = localStorage.getItem('shippingAddress');
    if (shippingAddressJson) {
      this.shippingAddress = JSON.parse(shippingAddressJson);
      console.log('Loaded shipping address:', this.shippingAddress);
    }
  }
}



