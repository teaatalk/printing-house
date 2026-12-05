import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-login',
  imports: [FormsModule],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.css',
})
export class AdminLogin {

  private router= inject(Router)
  private servis = inject(AuthService)

  username=''
  password=''
  type=''
  message=''

  login(){
    if(this.username=='' || this.password==''){
      this.message='Niste unijeli sve podatke!';
      return;
    }
    this.message=''
    this.servis.login(this.username,this.password).subscribe((korisnik)=>{
      if(korisnik){
        localStorage.setItem("ulogovan",JSON.stringify(korisnik))
        localStorage.setItem("ulogovanUsername", korisnik.username)
        if(korisnik.type=='admin'){
          this.router.navigate(['admin'])
        }
        else {
          alert('Niste admin i bicete preusmjereni na za vas odogvarajucu login formu')
          this.router.navigate(['login'])
        }
      }
      else{
        this.message="Losi podaci!"
        return;
      }
    })
  }

}
