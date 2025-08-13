import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreateOrder } from '../dtos/CreateOrderDto';

export type  { CreateOrder } from '../dtos/CreateOrderDto';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private baseUrl = 'https://localhost:5001/api/v1/Orders';

  constructor(private http: HttpClient) {}

  placeOrder(order: CreateOrder): Observable<{ orderId: number }> {

  const payload = {
    userId: order.userId,
    totalAmount: order.totalAmount
  };

  return this.http.post<{ orderId: number }>(this.baseUrl, payload);
}
}
