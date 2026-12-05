import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../models/product';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class IndexService {

  private http = inject(HttpClient);

  url = "http://localhost:4000"

  getPrinterCount(){
    return this.http.get(`${this.url}/index/getPrinterCounter`)
  }
 
  getTopProducts(){
    return this.http.get(`${this.url}/index/getTopProducts`)
  }
 
  getActiveCategories(){
    return this.http.get(`${this.url}/index/getActiveCategories`)
  }
 
  searchProducts(searchName:string, searchCategory:string){
    const data={
      name:searchName,
      category:searchCategory
    }
    return this.http.get(`${this.url}/index/getSearchProudcts`, {params:data})
  }

  getProductDetails(id: string) {
    return this.http.get<{ product: Product; printer: User }>(`${this.url}/index/getProductDetails?id=${id}`);
  }
  
}
