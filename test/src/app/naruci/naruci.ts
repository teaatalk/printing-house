import { Component, inject, OnInit } from '@angular/core';
import { Servis } from '../services/servis';
import { Router } from '@angular/router';
import { Korisnik } from '../models/korisnik';
import { Komentar, Kupovina, Proizvod } from '../models/proizvod';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-naruci',
  imports: [FormsModule],
  templateUrl: './naruci.html',
  styleUrl: './naruci.css',
})
export class Naruci implements OnInit {

  router= inject(Router)
  servis = inject(Servis)

  ngOnInit(): void {
    this.kupac= localStorage.getItem("ulogovan")!
    this.p_id=JSON.parse(localStorage.getItem("proizvod")!).id
    this.servis.getOneProduct(this.p_id).subscribe(data=>{
      this.proizvod=data
    })
}

  kupac = ''
  proizvod = new Proizvod()
  kupovina = new Kupovina()
  komentar = new Komentar()
  velicina =''
  kolicina =0
  p_id=0
  poruka=''
  poruka2=''

  kupi(){
    if(this.kolicina<=0 || this.velicina==null ){ 
      this.poruka='Ispravno unesite velicinu i zeljenu kolicinu'
      return; }
    this.kupovina.kolicina=this.kolicina
    this.kupovina.velicina=this.velicina
    this.kupovina.kupac=this.kupac
    this.servis.buy(this.p_id, this.kupovina).subscribe((data:any)=>{
      if(data && data.message=='OK'){
        alert("Kupovina uspesna")
        this.ngOnInit()
      }
      else{
        alert(data?.message)
      }
    })
  }

  komentarisi(){
    if(this.komentar.tekst==""){
      this.poruka2="Tekst komentara ne moze biti prazan"
      return
    }
    else{
      this.poruka2=''
      this.komentar.kupac=this.kupac
      this.komentar.status='neodobren'
      this.servis.comment(this.p_id,this.komentar).subscribe((data:any)=>{
        if(data && data.message=="OK"){
          this.poruka2="Komentar sacuvan"
          this.komentar.tekst = ""
          this.ngOnInit()
        }else{
          this.poruka2="Komentar nije postavljen"
        }
      })
    }
    
  }

  back(){
    this.router.navigate(['kupac'])
  }

}
