import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MenuService, MenuItem } from '../../../common/services/menu-item';
import { CartService, CartItem } from '../../../common/services/cart';
import { Auth } from '../../../common/services/auth';
import { CategoryService, Category } from '../../../common/services/category';
import { RestaurantService } from '../../../common/services/restaurant';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-menu',
  standalone: false,
  templateUrl: './menu.html',
  styleUrls: ['./menu.css'],
})
export class Menu implements OnInit {
  restaurantId = 0;
  restaurantName = '';
  menuItems: MenuItem[] = [];
  categories: Category[] = [];
  filteredMenuItems: MenuItem[] = [];
  selectedCategoryId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private cartService: CartService,
    private menuService: MenuService,
    private auth: Auth,
    private restaurantService: RestaurantService,
    private categoryService: CategoryService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      console.log('📌 Route param id:', idParam);

      const id = Number(idParam);
      if (idParam === null || isNaN(id) || id <= 0) {
        console.error('❌ Restaurant ID missing or invalid');
        return;
      }

      this.restaurantId = id;
      this.fetchMenuItems();
      this.fetchCategories();
      this.loadRestaurantName(id);
    });
  }

  loadRestaurantName(id: number): void {
    this.restaurantService.getRestaurants(id).subscribe({
      next: (res) => {
        this.restaurantName = !Array.isArray(res) ? res.Name : 'Unknown Restaurant';
      },
      error: () => {
        this.restaurantName = 'Unknown Restaurant';
      },
    });
  }

  fetchCategories(): void {
    this.categoryService.getCategoriesByRestaurant(this.restaurantId).subscribe({
      next: (res: any) => {
        this.categories = res.result || [];
      },
      error: (err) => {
        console.error('❌ Failed to fetch categories:', err);
      },
    });
  }

  fetchMenuItems(): void {
    this.menuService.getMenuItemsByRestaurant(this.restaurantId).subscribe({
      next: (res: any) => {
        this.menuItems = res.result || [];
        this.filteredMenuItems = this.menuItems;
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  filterByCategory(categoryId: number | null): void {
    this.selectedCategoryId = categoryId;
    this.filteredMenuItems =
      categoryId === null
        ? this.menuItems: this.menuItems.filter(item => item.CategoryId === categoryId);
  }

  clearCategoryFilter(): void {
    this.selectedCategoryId = null;
    this.filteredMenuItems = this.menuItems;
  }

  addToCart(item: MenuItem): void {
    const user = this.auth.getCurrentUser();
    if (!user?.UserId) return;

    const cartItem: CartItem = {
      UserId: user.UserId,
      MenuItemId: item.MenuItemId,
      Quantity: 1,
      MenuItemName: item.Name,
      MenuItemPrice: item.Price
    };

    this.cartService.addToCart(cartItem).subscribe({
      next: () => {
        this.cartService.updateCartCount(this.cartService.getCartCount() + 1);
        this.snackBar.open(`${item.Name} added to cart!`, 'Close', {
          duration: 2500,
          panelClass: 'snackbar-success'
        });
      },
      error: (err) => {
        console.error('❌ Error adding to cart:', err);
      },
    });
  }
}
