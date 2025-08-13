import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MenuItem } from '../dtos/MenuItemDto';
export type { MenuItem } from '../dtos/MenuItemDto';
@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private baseUrl = 'https://localhost:5001/api/v1/MenuItems';

  constructor(private http: HttpClient) {}

  getMenuItemsByRestaurant(restaurantId: number): Observable<MenuItem[]> {
    return this.http.get<MenuItem[]>(`${this.baseUrl}/restaurant/${restaurantId}`);
  }
 getMenuItemById(id: number): Observable<MenuItem> {
  return this.http.get<MenuItem>(`${this.baseUrl}/${id}`);
}
getAllMenuItems(): Observable<MenuItem[]> {
  return this.http.get<MenuItem[]>(this.baseUrl);
}
}



