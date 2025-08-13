import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { CartService, CartItem } from '../../../common/services/cart';
import { Auth } from '../../../common/services/auth';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class Cart implements OnInit, OnDestroy {
  cartItems: CartItem[] = [];
  UserId: number = 0;

  subtotal: number = 0;
  gst: number = 0;
  tax: number = 0;
  discountAmount: number = 0;
  couponCode: string = '';

  private cartUpdateSubscription?: Subscription;

  constructor(
    private cartService: CartService,
    private auth: Auth,
    private router: Router
  ) {}

  ngOnInit(): void {
    const currentUser = this.auth.getCurrentUser();
    this.UserId = currentUser?.UserId || 0;

    if (this.UserId === 0) {
      console.error('UserId is 0 or invalid - cart cannot load.');
      return;
    }

    this.loadCart();

    this.cartUpdateSubscription = this.cartService.cartUpdated$.subscribe(() => {
      this.loadCart();
    });
  }

  ngOnDestroy(): void {
    this.cartUpdateSubscription?.unsubscribe();
  }

  loadCart(): void {
    this.cartService.getCart(this.UserId).subscribe({
      next: (response: any) => {
        this.cartItems = Array.isArray(response.result) ? response.result : [];
        this.updateCartCountFromItems();
        this.calculateTotals();
      },
      error: (err) => console.error('Failed to load cart:', err)
    });
  }

  removeItem(item: CartItem): void {
    if (!item.CartId) return;

    this.cartService.removeFromCart(item.CartId).subscribe({
      next: () => {

      },
      error: (err) => console.error('Failed to remove item:', err)
    });
  }

  increaseQuantity(item: CartItem): void {
    if (!item.CartId) return;

    item.Quantity++;
    this.cartService.updateCartItem(item).subscribe({
      next: () => {

      },
      error: (err) => console.error('❌ Failed to increase quantity:', err),
    });
  }

  decreaseQuantity(item: CartItem): void {
    if (!item.CartId || item.Quantity <= 1) return;

    item.Quantity--;
    this.cartService.updateCartItem(item).subscribe({
      next: () => {
        
      },
      error: (err) => console.error('❌ Failed to decrease quantity:', err),
    });
  }

  updateCartCountFromItems() {
    if (Array.isArray(this.cartItems)) {
      this.subtotal = this.cartItems.reduce((total, item) =>
        total + (item.MenuItemPrice * item.Quantity), 0
      );
    } else {
      this.subtotal = 0;
    }

    this.gst = this.subtotal * 0.05;
    this.tax = this.subtotal * 0.02;
  }

  private calculateTotals(): void {
    this.subtotal = (Array.isArray(this.cartItems) ? this.cartItems : [])
      .reduce((sum, item) => {
        const price = item.MenuItemPrice ?? 0;
        return sum + price * (item.Quantity || 0);
      }, 0);

    this.gst = this.subtotal * 0.05;
    this.tax = this.subtotal * 0.02;

    this.applyCoupon();
  }

  applyCoupon(): void {
    if (this.couponCode?.trim().toUpperCase() === 'WELCOME10') {
      this.discountAmount = this.subtotal * 0.1;
    } else {
      this.discountAmount = 0;
    }
  }

  get grandTotal(): number {
    return this.subtotal + this.gst + this.tax - this.discountAmount;
  }

  checkout(totalAmount: number, couponCode: string | null = null): void {
    const queryParams: any = { amount: totalAmount };
    if (couponCode) {
      queryParams.coupon = couponCode;
    }

    this.router.navigate(['/user/payment'], { queryParams });
  }
}
