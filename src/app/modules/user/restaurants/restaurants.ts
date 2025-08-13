import { Component, OnInit } from '@angular/core';
import { RestaurantService } from '../../../common/services/restaurant';
import { Router } from '@angular/router';

@Component({
  selector: 'app-restaurants',
  standalone: false,
  templateUrl: './restaurants.html',
  styleUrl: './restaurants.css'
})
export class Restaurants implements OnInit {
  searchText: string = '';
  restaurants: any[] = [];
  filteredRestaurants: any[] = [];

  currentPage: number = 1;
  pageSize: number = 6;
  totalRestaurants: number = 0;
  totalPages: number = 0;

  constructor(
    private restaurantService: RestaurantService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRestaurants();
  }

  loadRestaurants(): void {

    this.restaurantService //idea is to merge these two versions to display
    //both data and pagination
      .getRestaurants(undefined, this.currentPage, this.pageSize, true)
      .subscribe((response: any) => {
        if (response?.result?.Items) {
          // v2 contains the paginated response
          this.restaurants = response.result.Items || [];
          this.totalRestaurants = response.result.TotalCount || 0;
          this.totalPages = response.result.TotalPages || 0;
        } else if (Array.isArray(response)) {
          // v1 contains the full list response
          this.restaurants = response;
          this.totalRestaurants = this.restaurants.length;
          this.totalPages = 1;
        } else {

          this.restaurants = [];
          this.totalRestaurants = 0;
          this.totalPages = 0;
        }
        this.filteredRestaurants = [...this.restaurants];
      });
  }

  filterRestaurants(): void {
    if (this.searchText.trim() === '') {
      this.filteredRestaurants = [...this.restaurants];
    } else {
      this.filteredRestaurants = this.restaurants.filter((restaurant) =>
        restaurant.Name?.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }
  }

  goToMenu(restaurantId: number): void {
    this.router.navigateByUrl(`/user/menu/${restaurantId}`);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadRestaurants();
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadRestaurants();
    }
  }
  goToPage(page: number): void {
  if (page >= 1 && page <= this.totalPages) {
    this.currentPage = page;
    this.loadRestaurants();
  }
}

getPageNumbers(): number[] {
  return Array.from({ length: this.totalPages }, (_, i) => i + 1);
}
}
