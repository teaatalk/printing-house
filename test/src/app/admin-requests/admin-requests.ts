import { Component, inject, OnInit } from '@angular/core';
import { AdminService } from '../services/admin-service';
import { User } from '../models/user';

@Component({
  selector: 'app-admin-requests',
  imports: [],
  templateUrl: './admin-requests.html',
  styleUrl: './admin-requests.css',
})
export class AdminRequests implements OnInit {
  private servis = inject(AdminService);

  pendingUsers: User[] = [];

  ngOnInit() {
    this.loadPendingUsers();
  }

  loadPendingUsers() {
    this.servis.getUsersByStatus('pending').subscribe(data => {
      this.pendingUsers = data;
    });
  }

  approve(username: string) {
    this.servis.approveUser(username).subscribe(
      (data: any) => {
        this.loadPendingUsers();
      },
      (err: any) => {
        alert(err.error?.message || "Doslo je do greske pri prihvatanju zahtjeva za registraciju korisnika");
      }
    );
  }

  reject(username: string) {
    this.servis.rejectUser(username).subscribe(
      (data: any) => {
        this.loadPendingUsers();
      },
      (err: any) => {
        alert(err.error?.message || "Doslo je do greske pri odbijanju zahtjeva za registraciju korisnika");
      }
    );
  }
}