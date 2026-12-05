import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  private http = inject(HttpClient);

  url = "http://localhost:4000"

  getUsersByStatus(status:string){
      return this.http.get<User[]>(`${this.url}/admin/getUsersByStatus?status=${status}`)
    }

  getUser(username:String){
    return this.http.get<User>(`${this.url}/admin/getUser?username=${username}`)
  }

  updateUser(formData:any){
   return this.http.put(`${this.url}/admin/updateUser`, formData)
  }

  deleteUser(username:string){
    return this.http.post(`${this.url}/admin/deleteUser`,{username:username})
  }

  approveUser(username:string){
    return this.http.post(`${this.url}/admin/approveUser`,{username:username})
  }
  rejectUser(username:string){
    return this.http.post(`${this.url}/admin/rejectUser`,{username:username})
  }

  getCategories() {
    return this.http.get(`${this.url}/admin/getCategories`)
}

addCategory(tittle: string) {
    return this.http.post(`${this.url}/admin/addCategory`, { tittle })
}

addSubcategory(categoryId: string, subcategoryName: string) {
    return this.http.post(`${this.url}/admin/addSubcategory`, { categoryId, subcategoryName })
}
  
  
  
}
