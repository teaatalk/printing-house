import { Component, inject, OnInit } from '@angular/core';
import { User } from '../models/user';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AdminService } from '../services/admin-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit {
  private router = inject(Router);
  private servis = inject(AdminService);

  user: User = new User();

  ngOnInit(): void {
    const data = localStorage.getItem('ulogovan');
    if (data) {
      this.user = JSON.parse(data);
    }
  }

  logout() {
    localStorage.removeItem('ulogovan');
    localStorage.removeItem('ulogovanUsername');
    this.router.navigate(['/']);
  }

}