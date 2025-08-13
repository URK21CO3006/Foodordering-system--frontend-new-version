export interface Payment {
  orderId: number;
  amount: number;
  method: string; // e.g., 'Card', 'UPI', 'NetBanking', 'CashOnDelivery'
}
