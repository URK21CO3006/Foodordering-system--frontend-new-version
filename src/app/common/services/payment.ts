import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Payment } from '../dtos/PaymentDto';

export type{Payment} from '../dtos/PaymentDto';
@Injectable({
  providedIn: 'root'
})
export class PaymentService {
private baseUrl = 'https://localhost:5001/api/v1/Payments';

  constructor(private http: HttpClient) {}

processPayment(payment: Payment): Observable<any> {
  return this.http.post(`${this.baseUrl}/process`, payment);
}
}




