import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getProducts(category?: string, page: number = 0, limit: number = 10): Observable<ProductsResponse> {
    let params = new HttpParams()
      .set('limit', limit.toString())
      .set('skip', (page * limit).toString());

    const url = category
      ? `${this.apiUrl}/products/category/${encodeURIComponent(category)}`
      : `${this.apiUrl}/products`;

    return this.http.get<ProductsResponse>(url, { params });
  }

  getCategories(): Observable<{ slug: string; name: string }[]> {
    return this.http.get<{ slug: string; name: string; url?: string }[]>(
      `${this.apiUrl}/products/categories`
    );
  }
}
