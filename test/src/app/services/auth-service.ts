import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Korisnik } from '../models/korisnik';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  url = "http://localhost:4000"

  login(username:String, password:String){
    const data={
      username:username,
      password:password
    }
    return this.http.post<User>(`${this.url}/user/login`, data)
  }

  getUser(username:String){
    const data={
      username:username
    }
    return this.http.post<User>(`${this.url}/user/getUser`,data)
  }

  getAllUsers(){
    return this.http.get<User[]>(`${this.url}/user/getAllUsers`)
  }

  register(registerData:any, profilePictureFile: File | null){
    const data = new FormData()
   
    Object.keys(registerData).forEach(key=>{
      if(registerData[key]!==null && registerData[key]){
        data.append(key, registerData[key])
      }
      })
      if(profilePictureFile){
        data.append('profilepicture', profilePictureFile)
      }

   return this.http.post(`${this.url}/user/register`, data)

  }

}
