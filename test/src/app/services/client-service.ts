import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../models/user';
import { Order } from '../models/order';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class ClientService {

  private http = inject(HttpClient);
  url = "http://localhost:4000"

  getUser(username:String){
      return this.http.get<User>(`${this.url}/client/getUser?username=${username}`)
    }
  
  updateProfile(formData:any){
    return this.http.put(`${this.url}/client/updateProfile`, formData)
  }

  getOrders(username: string) {
    return this.http.get<Order[]>(`${this.url}/client/getOrders?username=${username}`);
}
  getActiveCategories(){
    return this.http.get(`${this.url}/client/getActiveCategories`)
  }

  searchProductsInStock(searchName:string, searchCategory:string){
      const data = {
        name: searchName,
        category: searchCategory
    };
    return this.http.get(`${this.url}/client/getProductsInStock`, { params: data });
  }
  
  createProcurement(nabavka: any) {
    return this.http.post(`${this.url}/client/createProcurement`, nabavka);
  }

  confirmOrders(orders: Order[]){
    return this.http.post(`${this.url}/client/confirmOrders`, { orders: orders });
  }

  getMyProcurements(username: string) {
    return this.http.get(`${this.url}/client/getMyProcurements?username=${username}`)
  }

  getArchive(username: string) {
    return this.http.get(`${this.url}/client/getArchive?username=${username}`)
}

markReceived(orderId: string) {
    return this.http.put(`${this.url}/client/markReceived`, { orderId })
}

addReaction(productId: string, username: string, type: string) {
  return this.http.post(`${this.url}/client/addReaction`, { productId, username, type });
}

addComment(productId: string, username: string, text: string) {
  return this.http.post(`${this.url}/client/addComment`, { productId, username, text });
}

getProductDetails(id: string, username?: string) {
    let url = `${this.url}/client/getProductDetails?id=${id}`;
    if (username) {
        url += `&username=${username}`;
    }
    return this.http.get<{ product: Product; printer: User; myReaction: string | null }>(url);
}

}