import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth-service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private router= inject(Router)
  private servis = inject(AuthService)

  username=''
  password=''
  type=''
  message=''

  login(){
    if(this.username=='' || this.password=='' || this.username.trim() === '' || this.password.trim() === ''){
      this.message='Niste unijeli sve podatke!';
      return;
    }
    this.message=''
    this.servis.login(this.username,this.password).subscribe((korisnik)=>{
      console.log('LOGIN RESPONSE:', korisnik)
      if(korisnik){
        localStorage.setItem("ulogovan",JSON.stringify(korisnik))
        localStorage.setItem("ulogovanUsername", korisnik.username)
        if(korisnik.type=='printer'){
          this.router.navigate(['printer'])
        }
        else if(korisnik.type=='client_p' || korisnik.type=='client_f'){
          this.router.navigate(['client'])
        }
      }
    }, err=>{
      this.message = err?.error?.message || 'Doslo je do greske. Pokusajte ponovo.';
    }
  )
  }
}
