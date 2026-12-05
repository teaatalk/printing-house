import { Component, inject, OnInit } from '@angular/core';
import { Servis } from '../services/servis';
import { Router } from '@angular/router';
import { Komentar, Proizvod } from '../models/proizvod';
import { Korisnik } from '../models/korisnik';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prodavac',
  imports: [FormsModule, CommonModule],
  templateUrl: './prodavac.html',
  styleUrl: './prodavac.css',
})
export class Prodavac implements OnInit {
  
  router = inject(Router)
  servis = inject(Servis)

  ngOnInit(): void {
    this.servis.getAllProducts().subscribe((data)=>{
      this.proizvodi=data;

    })

    this.servis.getAllUsers().subscribe((data)=>{
      this.korisnici=data;
    })
    }

  proizvodi:Proizvod[]=[]
  korisnici:Korisnik[]=[]
  novi=new Proizvod()

  logout(){
    localStorage.clear()
    this.router.navigate(['']);
  }

  kupio(k:Komentar, p:Proizvod){
   if(p.kupovine==null || p.kupovine.length==0) return false;
   for( let i=0; i<p.kupovine.length;i++){
    if(p.kupovine[i].kupac==k.kupac) return true;
   }
   return false;
  }

  dodaj(){
    if(this.novi.naziv==""){ 
      alert("Naziv proizvoda je obavezan");
      return
      }
    this.servis.add(this.novi).subscribe((data:any)=>{
      if(data && data.message =='OK'){
        alert("Proizvod je dodat")
        this.ngOnInit()
      }
      else{
        alert("Greska pri dodavanju")
      }
    })
    }
}
