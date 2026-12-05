import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../models/user';
import { Product } from '../models/product';
import { Category } from '../models/category';

@Injectable({
  providedIn: 'root',
})
export class PrinterService {

  private http = inject(HttpClient);
  url = "http://localhost:4000"

  getUser(username:String){
      return this.http.get<User>(`${this.url}/printer/getUser?username=${username}`)
    }
  
  updateProfile(formData:any){
    return this.http.put(`${this.url}/printer/updateProfile`, formData)
  }

  getProducts(username:String){
    return this.http.get<Product[]>(`${this.url}/printer/getProducts?username=${username}`)
  }

  getCategories(){
    return this.http.get<Category[]>(`${this.url}/printer/getCategories`)
  }

  getNextProductCode(printHouseId:String){
    return this.http.get<String>(`${this.url}/printer/getNextProductCode?printHouseId=${printHouseId}`)
  }

  addProduct(formData:any){
    return this.http.post(`${this.url}/printer/addProduct`, formData)
  }

  updateQuantity(productId:String, quantity:Number,status:String){
    const data={
      id:productId,
      quantity:quantity,
      status:status
    }
    return this.http.put(`${this.url}/printer/updateQuantity`, data)
  }

  getActiveProcurements() {
    return this.http.get(`${this.url}/printer/activeProcurements`)
  }

  submitBid(bid: any) {
    return this.http.post(`${this.url}/printer/submitBid`, bid)
  }

  getOrders(username: string) {
    return this.http.get(`${this.url}/printer/getOrders?username=${username}`)
}

updateOrderStatus(orderId: string, newStatus: string) {
    const data = {
        orderId: orderId,
        newStatus: newStatus
      }
    return this.http.put(`${this.url}/printer/updateOrderStatus`, data)
}

}
