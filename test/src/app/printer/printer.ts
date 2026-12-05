import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AdminService } from '../services/admin-service';
import { User } from '../models/user';
import { PrinterService } from '../services/printer-service';

@Component({
  selector: 'app-printer',
  imports: [FormsModule, RouterLink, RouterOutlet, RouterLinkActive],
  templateUrl: './printer.html',
  styleUrl: './printer.css',
})
export class Printer implements OnInit{
  private router= inject(Router)
  private servis = inject(PrinterService)

  user: User = new User

  ngOnInit(): void {
    //const uuser=JSON.parse(localStorage.getItem('ulogovan')|| '')
    const username = localStorage.getItem('ulogovanUsername') || ''
    this.servis.getUser(username).subscribe(user=>{
      this.user=user
    })
  }

  logout(){
    localStorage.removeItem('ulogovan')
    localStorage.removeItem('ulogovanUsername')
    this.router.navigate(['/'])
  }

}
