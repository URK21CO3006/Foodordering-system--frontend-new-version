import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Auth } from '../../../common/services/auth';
import { Order } from './../../../common/dtos/OrderDto';

@Component({
  selector: 'app-orders',
  standalone: false,
  templateUrl: './orders.html',
  styleUrls: ['./orders.css']
})
export class Orders implements OnInit {
  orders: Order[] = [];

  constructor(
    private http: HttpClient,
    private router: Router,
    private auth: Auth
  ) {}

  ngOnInit(): void {
    const user = this.auth.getCurrentUser();
    const userId = user?.UserId || 0;

    this.http.get<{ message: string; result: Order[] }>(
      `https://localhost:5001/api/v1/Orders/user/${userId}`
    ).subscribe(response => {
      if (response && response.result) {
        this.orders = response.result.map(order => ({
          ...order,
          OrderDate: order.OrderDate || new Date().toISOString(),
          TotalAmount: order.TotalAmount || 0,
          Status: 'Order Placed'
        }));

        this.simulateStatusUpdates();
      }
    });
  }

  simulateStatusUpdates(): void {
    const steps = ['Preparing in Kitchen', 'Out for Delivery', 'Delivered'];
    let stepIndex = 0;

    const interval = setInterval(() => {
      if (stepIndex >= steps.length) {
        clearInterval(interval);
        return;
      }

      for (let order of this.orders) {
        order.Status = steps[stepIndex];
        // Removed popup animation logic
      }

      stepIndex++;
    }, 6000); // every 6 seconds
  }

  trackOrder(orderId: number) {
    this.router.navigate(['/user/order-tracking', orderId]);
  }
}
