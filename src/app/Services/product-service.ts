import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Base_URL, productDataModel } from '../Crud/DataModels/productDataModel';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get<productDataModel[]>(
      `${Base_URL}/all`,
    );
  }

  addProducts(data: productDataModel) {
    return this.http.post<productDataModel[]>(
      `${Base_URL}/add`,
      data,
    );
  }
}
