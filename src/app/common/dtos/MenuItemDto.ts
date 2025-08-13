export interface MenuItem {
  MenuItemId: number;
  Name: string;
  Price: number;
  Description: string;
  RestaurantId: number;
  Category?: any;
  CategoryId: number;
  ImageUrl?:string;
}
