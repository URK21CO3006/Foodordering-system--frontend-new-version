import { OrderService } from './../../common/services/order';
import { OrderTracking } from './order-tracking/order-tracking';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutUs } from './about-us/about-us';
import { Cart } from './cart/cart';
import { Home } from './home/home';
import { Menu } from './menu/menu';
import { Orders } from './orders/orders';
import { Payment } from './payment/payment';
import { Restaurants } from './restaurants/restaurants';
import { UserProfile } from './user-profile/user-profile';
import { MainLayoutComponent } from '../../common/components/main-layout/main-layout.component';
import { AuthGuard } from '../../common/guards/auth-guard';

const routes: Routes = [

  { path: 'home', component: Home },

  {
    path: '',

    component: MainLayoutComponent,
    children: [

      { path: 'restaurants', component: Restaurants, canActivate: [AuthGuard] },
      { path: 'cart', component: Cart, canActivate: [AuthGuard] },
      { path: 'profile', component: UserProfile, canActivate: [AuthGuard] },
      { path: 'orders', component: Orders, canActivate: [AuthGuard] },
      { path: 'about-us', component: AboutUs },
      { path: 'menu/:id', component: Menu, canActivate: [AuthGuard] },
      { path: 'order-tracking/:orderId', component: OrderTracking, canActivate: [AuthGuard] },
      { path: 'payment', component: Payment, canActivate: [AuthGuard] },

    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
