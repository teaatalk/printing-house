import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Korisnik } from '../models/korisnik';
import { Komentar, Kupovina, Proizvod } from '../models/proizvod';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root',
})
export class Servis {
  private http = inject(HttpClient);

  url = "http://localhost:4000"

  login(username:String, password:String){
    const data={
      username:username,
      password:password
    }
    return this.http.post<User>(`${this.url}/login`, data)
  }

  getUser(username:String){
    const data={
      username:username
    }
    return this.http.post<User>(`${this.url}/getUser`,data)
  }

  getAllUsers(){
    return this.http.get<Korisnik[]>(`${this.url}/getAllUsers`)
  }

  getAllProducts(){
    return this.http.get<Proizvod[]>(`${this.url}/getAllProducts`)
  }

  getOneProduct(id:Number){
    const data ={
      'id':id
    }
    return this.http.post<Proizvod>(`${this.url}/getOneProduct`,data)
  }

  buy(id:Number,kupovina:Kupovina){
    const data={
      'id':id,
      'kupovina':kupovina
    }

    return this.http.post(`${this.url}/buy`,data)

  }

  comment(id:Number, komentar:Komentar){
    const data={
      'id':id,
      'komentar':komentar
    }

    return this.http.post(`${this.url}/comment`,data)
  }

  add(novi:Proizvod){
    const data={
      naziv: novi.naziv, 
      opis: novi.opis
    }

    return this.http.post(`${this.url}/add`,data)
  }
}
