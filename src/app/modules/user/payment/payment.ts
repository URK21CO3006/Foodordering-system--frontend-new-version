import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';  // Import ActivatedRoute
import { PaymentService } from '../../../common/services/payment';
import { OrderService } from '../../../common/services/order';
import { CartService } from '../../../common/services/cart';
import { CartItem } from '../../../common/dtos/CartItemDto';
import { Auth } from '../../../common/services/auth';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-payment',
  standalone: false,
  templateUrl: './payment.html',
  styleUrl: './payment.css'
})
export class Payment implements OnInit {
  userId: number = 0;
  restaurantId: number = 0;
  totalAmount: number = 0;
  cartItems: CartItem[] = [];

  name = '';
  email = '';
  phone = '';
  address = '';
  city = '';
  zip = '';

  paymentMethod = 'card';
  cardNumber = '';
  expiry = '';
  cvv = '';
  upiId = '';
  netBankingBank = '';
  walletType = '';

  paymentSummary = '';
  showModal = false;
  showErrorModal = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,       // Inject ActivatedRoute here
    private orderService: OrderService,
    private paymentService: PaymentService,
    private cartService: CartService,
    private auth: Auth,
    private snackBar: MatSnackBar
  ) {}

ngOnInit() {
  // Set userId first
  const user = this.auth.getCurrentUser();
  this.userId = user?.UserId || 0;

  this.route.queryParams.subscribe(params => {
    const amount = parseFloat(params['amount']);
    if (!isNaN(amount) && amount > 0) {
      this.totalAmount = amount;
      console.log('💰 totalAmount set from URL query param:', this.totalAmount);
    } else {
      // If no valid amount param, fallback to loading cart data
      this.loadCartData();
    }
  });
}

  loadCartData() {
    const user = this.auth.getCurrentUser();
    this.userId = user?.UserId || 0;

    if (!this.userId) {
      this.showError('User not logged in.');
      return;
    }

    this.cartService.getCart(this.userId).subscribe({
      next: (items: CartItem[]) => {
        if (!items.length) {
          this.showError('Cart is empty.');
          return;
        }

        this.cartItems = items;

        // Calculate total amount from cart items
        this.totalAmount = items.reduce((sum, item) => {
          const price = item.MenuItemPrice ?? 0; // <-- make sure this matches your model
          return sum + price * item.Quantity;
        }, 0);

        console.log('💰 Calculated totalAmount from cart:', this.totalAmount);

        this.restaurantId = items[0].MenuItem?.RestaurantId || 0;
      },
      error: (err) => {
        this.showError('Failed to load cart. Please try again.');
        console.error(err);
      }
    });
  }

  makePayment() {
    const inputsValid = this.validateInputs();
    console.log("✅ Inputs validated:", inputsValid);
    if (!inputsValid) return;

    this.snackBar.open('Payment Initiated', 'Close', { duration: 2000 });

    console.log('💰 totalAmount at payment time:', this.totalAmount);

    const orderData = {
      userId: this.userId,
      totalAmount: this.totalAmount
    };

    console.log("📦 Sending Order Payload:", orderData);

    const shippingAddress = {
      name: this.name,
      email: this.email,
      phone: this.phone,
      address: this.address,
      city: this.city,
      zip: this.zip
    };
    localStorage.setItem('shippingAddress', JSON.stringify(shippingAddress));
    console.log("📝 Saved shipping address to localStorage:", shippingAddress);

    this.orderService.placeOrder(orderData).subscribe({
  next: (orderRes: any) => {
    console.log("✅ Order Response Received:", orderRes);

    const orderId = orderRes?.result?.OrderId;  // <--- here, access orderId inside result

    if (!orderId) {
      this.showError('Order created but no orderId returned.');
      console.error("❌ orderId missing in orderRes:", orderRes);
      return;
    }

        const paymentPayload = {
          orderId,
          amount: this.totalAmount,
          method: this.paymentMethod
        };
        console.log("💳 Sending Payment Payload:", paymentPayload);

        this.paymentService.processPayment(paymentPayload).subscribe({
          next: () => {
            let message = `Payment Successful! Thank you, ${this.name}.`;

            switch (this.paymentMethod) {
              case 'card':
                message += `\nPaid using card ending with ${this.cardNumber.slice(-4)}.`;
                break;
              case 'upi':
                message += `\nPaid using UPI ID: ${this.upiId}.`;
                break;
              case 'cod':
                message += `\nYou chose Cash on Delivery.`;
                break;
            }

            console.log("✅ Payment processed successfully.");
            this.paymentSummary = message;
            this.showModal = true;

            this.cartService.clearCart(this.userId).subscribe(() => {
              console.log("🛒 Cart cleared after payment.");
            });
          },
          error: (err) => {
            this.showError('Payment failed. Please try again.');
            console.error('❌ Payment error:', err);
          }
        });
      },
      error: (err) => {
        this.showError('Order placement failed. Please try again.');
        console.error('❌ Order error:', err);
      }
    });
  }

  validateInputs(): boolean {
    if (!this.name || !this.email || !this.phone || !this.address || !this.city || !this.zip) {
      this.showError('Please fill in all shipping details.');
      return false;
    }

    if (this.paymentMethod === 'card' && (!this.cardNumber || !this.expiry || !this.cvv)) {
      this.showError('Please fill in complete card details.');
      return false;
    }

    if (this.paymentMethod === 'upi' && !this.upiId) {
      this.showError('Please enter your UPI ID.');
      return false;
    }

    if (this.paymentMethod === 'netbanking') {
      const url = this.getBankUrl(this.netBankingBank);
      if (url) {
        window.open(url, '_blank');
      } else {
        this.showError('Please select a valid NetBanking option.');
      }
      return false;
    }

    if (this.paymentMethod === 'wallet') {
      const url = this.getWalletUrl(this.walletType);
      if (url) {
        window.open(url, '_blank');
      } else {
        this.showError('Please select a valid wallet.');
      }
      return false;
    }

    return true;
  }

  getBankUrl(bank: string): string | undefined {
    const urls: { [key: string]: string } = {
      'SBI': 'https://retail.onlinesbi.sbi',
      'HDFC': 'https://netbanking.hdfcbank.com',
      'ICICI': 'https://www.icicibank.com',
      'Axis': 'https://www.axisbank.com',
      'Kotak': 'https://www.kotak.com',
      'PNB': 'https://netpnb.com',
      'BOB': 'https://www.bobibanking.com',
      'IDFC': 'https://my.idfcfirstbank.com'
    };
    return urls[bank];
  }

  getWalletUrl(wallet: string): string | undefined {
    const urls: { [key: string]: string } = {
      'PhonePe': 'https://www.phonepe.com/',
      'AmazonPay': 'https://www.amazon.in/amazonpay',
      'Paytm': 'https://paytm.com/',
      'GooglePay': 'https://pay.google.com/'
    };
    return urls[wallet];
  }

  showError(message: string) {
    this.errorMessage = message;
    this.showErrorModal = true;
  }

  closeModals() {
    this.showModal = false;
    this.showErrorModal = false;
  }
}
