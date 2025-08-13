import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserRoutingModule } from './user-routing-module';
import { Cart } from './cart/cart';
import { Home } from './home/home';
import { Menu } from './menu/menu';
import { OrderTracking } from './order-tracking/order-tracking';
import { Payment } from './payment/payment';
import { Restaurants } from './restaurants/restaurants';
import { AboutUs } from './about-us/about-us';
import { UserProfile } from './user-profile/user-profile';
import { Orders } from './orders/orders';
import { Footer } from './shared/components/footer/footer';
import { UserLayout } from './shared/components/user-layout/user-layout';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatSnackBarModule } from '@angular/material/snack-bar';


@NgModule({
  declarations: [
    Cart,
    Home,
    Menu,
    OrderTracking,
    Payment,
    Restaurants,
    AboutUs,
    UserProfile,
    Orders,
    Footer,
    UserLayout,
  ],
  imports: [
    CommonModule,
    UserRoutingModule,
    CommonModule,
    MatCardModule,
    MatButtonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSnackBarModule,

  ]
})
export class UserModule { }
