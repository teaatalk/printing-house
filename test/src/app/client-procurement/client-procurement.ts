import { Component, inject, OnInit } from '@angular/core';
import { ClientService } from '../services/client-service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-client-procurement',
  imports: [DatePipe],
  templateUrl: './client-procurement.html',
  styleUrl: './client-procurement.css',
})
export class ClientProcurement implements OnInit {
  private servis = inject(ClientService);

  clientUsername: string = '';
  procurements: any[] = [];

  ngOnInit(): void {
    const clientData = localStorage.getItem('ulogovan');
    if (clientData) {
      const client = JSON.parse(clientData);
      this.clientUsername = client.username;
    }

    this.loadProcurements();
  }

  loadProcurements(): void {
    this.servis.getMyProcurements(this.clientUsername).subscribe((data: any) => {
      this.procurements = data;
    });
  }
}