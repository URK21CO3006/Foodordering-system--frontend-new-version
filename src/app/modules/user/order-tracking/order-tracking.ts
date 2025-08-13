import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface OrderTrackResponse {
  orderId: number;
  status: string;
}

@Component({
  selector: 'app-order-tracking',
  standalone: false,
  templateUrl: './order-tracking.html',
  styleUrls: ['./order-tracking.css']
})
export class OrderTracking implements OnInit {
  orderId!: number;
  orderStatusText: string = 'Order Placed';
  orderStatusNumber: number = 0;

  showToast: boolean = false;
  toastMessage: string = '';
  toastTimer: any;

  private statusUpdateInterval: any;

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.orderId = +params['orderId'];
      this.fetchOrderStatus();
      this.startStatusSimulation();
    });
  }

  startStatusSimulation() {
    const statuses = ['Order Placed', 'Preparing in Kitchen', 'Out for Delivery', 'Delivered'];
    let idx = 0;

    this.statusUpdateInterval = setInterval(() => {
      if (idx >= statuses.length) {
        clearInterval(this.statusUpdateInterval);
        return;
      }
      this.applyStatus(statuses[idx]);
      this.showToastMessage(`🔔 Status: ${statuses[idx]}`);
      idx++;
    }, 7000);
  }

  applyStatus(text?: string) {
    if (!text) return;
    const parts = text.split(',').map(p => p.trim());

    parts.forEach((statusPart) => {
      this.orderStatusText = statusPart;
      this.orderStatusNumber = this.getStatusNumber(statusPart);
      this.showToastMessage(`🛎️ Status: ${statusPart}`);
    });
  }

  fetchOrderStatus() {
    this.http.get<any>(`https://localhost:5001/api/v1/Orders/track/${this.orderId}`)
      .subscribe({
        next: res => {
          if (res && res.result && res.result.status) {
            this.applyStatus(res.result.status);
          }
        },
        error: err => {
          console.error('Failed to fetch order status:', err);
        }
      });
  }

  getStatusNumber(status: string): number {
    switch (status) {
      case 'Order Placed': return 0;
      case 'Preparing in Kitchen': return 1;
      case 'Out for Delivery': return 2;
      case 'Delivered': return 3;
      default: return 0;
    }
  }

  showToastMessage(msg: string) {
    this.toastMessage = '';
    this.showToast = false;

    setTimeout(() => {
      this.toastMessage = msg;
      this.showToast = true;

      if (this.toastTimer) {
        clearTimeout(this.toastTimer);
      }

      this.toastTimer = setTimeout(() => {
        this.showToast = false;
      }, 5000);
    }, 0);
  }
}
