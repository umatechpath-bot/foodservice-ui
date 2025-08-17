import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FoodItem } from '../models/food-item';

@Injectable({
  providedIn: 'root'
})
export class FoodItemService {

  private api = 'http://localhost:3000/food-item';

  constructor(private http: HttpClient) { }

  getItems(): Observable<any> {
    return this.http.get(this.api);
  }

  addItem(data: any): Observable<any> {
    return this.http.post(this.api, data);
  }

  deleteItem(id: number): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }

  getAll() {
    return this.http.get<FoodItem[]>(this.api);
  }
}
