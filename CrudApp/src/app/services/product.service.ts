import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'https://localhost:7172/api/Product/getAllProduct'
  private apiPosturl = 'https://localhost:7172/api/Product/AddProduct'
  private apiPutUrl = 'https://localhost:7172/api/Product/UpdateProduct'
  private apiDeleteUrl = 'https://localhost:7172/api/Product/DeleteProduct'
  constructor() { }
  http = inject(HttpClient);
  getallProduct()
  {
    return this.http.get<Product[]>(this.apiUrl); 
  }
  addProduct(data:any)
  {
    return this.http.post(this.apiPosturl,data) ;
  }
  updateEmployee(product:Product)
  {
    return this.http.put(`${this.apiPutUrl}/${product.productId}`,product);
  }
  deleteProduct(productId:number)
  {
    return this.http.delete(`${this.apiDeleteUrl}/${productId}`);
  }

}
