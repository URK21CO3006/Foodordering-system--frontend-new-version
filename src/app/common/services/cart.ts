// src/app/common/services/cart.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { CartItem } from '../dtos/CartItemDto';
import { MenuItem } from './menu-item';

export type { CartItem } from '../dtos/CartItemDto';
@Injectable({
  providedIn: 'root',
})
export class CartService {
  private baseUrl = 'https://localhost:5001/api/v1/Cart';

  private cartUpdatedSubject = new BehaviorSubject<void>(undefined);
  cartUpdated$ = this.cartUpdatedSubject.asObservable();

  private cartCountSubject = new BehaviorSubject<number>(0);

  constructor(private http: HttpClient) {}

  getCartCount(): number {
    return this.cartCountSubject.value;
  }

  updateCartCount(count: number) {
    this.cartCountSubject.next(count);
  }

  getCart(UserId: number): Observable<CartItem[]> {
    return this.http.get<CartItem[]>(`${this.baseUrl}/user/${UserId}`);
  }

  addToCart(cartItem: CartItem): Observable<any> {
    return this.http.post(`${this.baseUrl}/user/${cartItem.UserId}`, cartItem).pipe(
      tap(() => this.cartUpdatedSubject.next())
    );
  }

  updateCartItem(cartItem: CartItem): Observable<any> {
    return this.http.put(`${this.baseUrl}/${cartItem.CartId}`, {
      quantity: cartItem.Quantity
    });
  }

  removeFromCart(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`).pipe(
      tap(() => this.cartUpdatedSubject.next())
    );
  }

  clearCart(userId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/clear?userId=${userId}`).pipe(
      tap(() => this.cartUpdatedSubject.next())
    );
  }
}
