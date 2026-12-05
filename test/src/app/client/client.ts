import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { User } from '../models/user';

@Component({
  selector: 'app-client',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './client.html',
  styleUrl: './client.css',
})
export class Client implements OnInit{
  private router = inject(Router);
  
  user: User = new User();
  isLegalClient: boolean = false;

  ngOnInit(): void {
    const ulogovan = localStorage.getItem('ulogovan')
    
    if (ulogovan) {
      this.user = JSON.parse(ulogovan)
      if (this.user.type === 'client_p') {
        this.isLegalClient = true;
      }
    } else {
      this.router.navigate(['/login'])
    }
  }

    logout(){
    localStorage.removeItem('ulogovan')
    localStorage.removeItem('ulogovanUsername')
    localStorage.removeItem('proizvod')
    localStorage.removeItem('korpa')
    localStorage.removeItem('preparedOrder')
    this.router.navigate(['/'])
  }
}
