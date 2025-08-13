import { MenuItem } from "../services/menu-item";

export interface CartItem {
  CartId?: number;
  UserId: number;
  MenuItemId: number;
  Quantity: number;
  MenuItem?: MenuItem;
   MenuItemName: string;
  MenuItemPrice: number;
}
