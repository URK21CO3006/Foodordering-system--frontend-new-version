import { Cart } from './../../modules/user/cart/cart';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from '../dtos/CategoryDto';

export type{Category} from '../dtos/CategoryDto'

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private baseUrl = 'https://localhost:5001/api/v1/Category';

  constructor(private http: HttpClient) {}

  getCategoriesByRestaurant(restaurantId: number): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.baseUrl}/restaurant/${restaurantId}`);
  }
}



