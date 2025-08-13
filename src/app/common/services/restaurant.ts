import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Restaurant } from '../dtos/RestaurantDto';

export type{Restaurant} from '../dtos/RestaurantDto';

@Injectable({
  providedIn: 'root'
})
export class RestaurantService {
  private apiV1Url = 'https://localhost:5001/api/v1/Restaurants';
  private apiV2Url = 'https://localhost:5001/api/v2/Restaurants/paginated';

  constructor(private http: HttpClient) {}

  getRestaurants(
    id?: number,
    pageNumber?: number,
    pageSize?: number,
    useV2: boolean = false
  ): Observable<any> {
    if (id) {
      // Fetch single restaurant (v1)
      return this.http.get<Restaurant>(`${this.apiV1Url}/${id}`);
    } else if (useV2) {
      // Fetch paginated list from v2
      let params: any = {};
      if (pageNumber !== undefined) params.PageNumber = pageNumber;
      if (pageSize !== undefined) params.PageSize = pageSize;
      return this.http.get<any>(this.apiV2Url, { params });
    } else {
      // Fetch full list from v1
      return this.http.get<Restaurant[]>(this.apiV1Url);
    }
  }
}
