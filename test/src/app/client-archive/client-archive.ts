import { Component, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ClientService } from '../services/client-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-client-archive',
  imports: [FormsModule,DatePipe],
  templateUrl: './client-archive.html',
  styleUrl: './client-archive.css',
})
export class ClientArchive implements OnInit {
  private servis = inject(ClientService);

  username = '';
  items: any[] = [];

  sortField = '';
  sortAsc = true;

  ngOnInit() {
    const data = localStorage.getItem('ulogovan');
    if (data) {
      this.username = JSON.parse(data).username;
    }
    this.load();
  }

  load() {
    this.servis.getArchive(this.username).subscribe((data: any) => {
      this.items = data;
    });
  }

  sortBy(field: string) {
    if (this.sortField === field) {
      this.sortAsc = !this.sortAsc;
    } else {
      this.sortField = field;
      this.sortAsc = true;
    }

    this.items.sort((a: any, b: any) => {
      let cmp: number;
      if (field === 'quantity') {
        cmp = a.quantity - b.quantity;
      } else if (field === 'createdAt') {
        cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      } else {
        cmp = String(a[field]).localeCompare(String(b[field]));
      }
      return this.sortAsc ? cmp : -cmp;
    });
  }

  markReceived(item: any) {
    this.servis.markReceived(item.orderId).subscribe(
      () => {
        this.items.forEach(i => {
          if (i.orderId === item.orderId) i.status = 'primljeno';
        });
      },
      (err: any) => { alert(err.error?.message || 'Greška pri ažuriranju statusa'); }
    );
  }

  toggleReaction(item: any, type: 'like' | 'dislike') {
    this.servis.addReaction(item.productId, this.username, type).subscribe(
      () => {
        alert('Vaša ocena je zabeležena!');
      },
      (err: any) => { alert('Greška pri beleženju ocene.'); }
    );
  }

  submitComment(item: any) {
    if (!item.newComment || item.newComment.trim() === '') {
      alert('Komentar ne sme biti prazan.');
      return;
    }

    this.servis.addComment(item.productId, this.username, item.newComment).subscribe(
      (data) => {
        alert('Komentar je uspešno postavljen!');
        item.newComment = ''; 
      },
      (err: any) => { alert('Greška pri slanju komentara.'); }
    );
  }
}