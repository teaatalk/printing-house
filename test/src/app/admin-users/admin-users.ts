import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AdminService } from '../services/admin-service';
import { User } from '../models/user';

@Component({
  selector: 'app-admin-users',
  imports: [],
  templateUrl: './admin-users.html',
  styleUrl: './admin-users.css',
})
export class AdminUsers implements OnInit {
  private router = inject(Router);
  private servis = inject(AdminService);

  approvedUsers: User[] = [];

  ngOnInit() {
    this.loadApprovedUsers();
  }

  loadApprovedUsers() {
    this.servis.getUsersByStatus('approved').subscribe(data => {
      this.approvedUsers = data;
    });
  }

  edit(username: string) {
    this.router.navigate(['/admin/admin-update', username]);
  }

  delete(username: string) {
    this.servis.deleteUser(username).subscribe(
      (res: any) => {
        alert(res.message);
        this.loadApprovedUsers();
      },
      (err: any) => {
        alert(err.error?.message || "Doslo je do greske pri brisanju korisnika");
      }
    );
  }
}