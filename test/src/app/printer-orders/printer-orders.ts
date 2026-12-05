import { Component, inject, OnInit } from '@angular/core';
import { PrinterService } from '../services/printer-service';

@Component({
  selector: 'app-printer-orders',
  imports: [],
  templateUrl: './printer-orders.html',
  styleUrl: './printer-orders.css',
})
export class PrinterOrders implements OnInit {
  private servis = inject(PrinterService);
 
  printerUsername = '';
  orders: any[] = [];
 
  ngOnInit(): void {
    const data = localStorage.getItem('ulogovan');
    if (data) {
      this.printerUsername = JSON.parse(data).username;
    }
    this.loadOrders();
  }
 
  loadOrders() {
    this.servis.getOrders(this.printerUsername).subscribe((data: any) => {
      this.orders = data;
    });
  }

  nextStatus(currentStatus: string): string | null {
    if (currentStatus === 'naručeno') {
      return 'u štampi';
    }
    if (currentStatus === 'u štampi') {
      return 'isporučeno';
    }
    return null;
  }
 
  canAdvance(status: string): boolean {
    return this.nextStatus(status) !== null;
  }
 
  advanceStatus(order: any) {
    const newStatus = this.nextStatus(order.status);
    if (!newStatus) return;
 
    this.servis.updateOrderStatus(order._id, newStatus).subscribe(
      () => { order.status = newStatus; },
      (err: any) => { alert(err.error?.message || 'Greška pri promjeni statusa'); }
    );
  }
}