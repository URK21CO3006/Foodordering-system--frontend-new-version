export interface Order {
  OrderId: number;
  OrderDate: string;
  TotalAmount: number;
  Status: string;
  UserId?: number;
  RestaurantId?: number;
}
