import { Component, inject, OnInit } from '@angular/core';
import { Order, OrderItem } from '../models/order';
import { Router } from '@angular/router';
import { ClientService } from '../services/client-service';

@Component({
  selector: 'app-client-cart',
  imports: [],
  templateUrl: './client-cart.html',
  styleUrl: './client-cart.css',
})
export class ClientCart implements OnInit {
  private router = inject(Router);
  private servis = inject(ClientService);
 
  clientUsername: string = '';
  clientType: string = '';
  cartItems: any[] = [];
  groupedOrders: Order[] = [];
 
  ngOnInit(): void {
    const clientData = localStorage.getItem('ulogovan');
    if (clientData) {
      const client = JSON.parse(clientData);
      this.clientUsername = client.username;
      this.clientType = client.type;
    }
 
    const cartData = localStorage.getItem('korpa');
    if (cartData) {
      this.cartItems = JSON.parse(cartData);
      this.groupCartItems();
    }
  }
 
  groupCartItems(): void {
    const groups = new Map<string, Order>();
 
    for (let item of this.cartItems) {
      const pUsername = item.printer.username;
 
      if (!groups.has(pUsername)) {
        let newOrder = new Order();
        newOrder.clientUsername = this.clientUsername;
        newOrder.printerUsername = pUsername;
        newOrder.printerName = item.printer.institutionname;
        newOrder.printerCity = item.printer.city || '';
        newOrder.items = [];
        newOrder.totalAmount = 0;
        newOrder.status = 'naruceno';
 
        groups.set(pUsername, newOrder);
      }
 
      const order = groups.get(pUsername)!;
 
      let orderItem = new OrderItem();
      orderItem.productId = item.product._id;
      orderItem.productName = item.product.name;
      orderItem.quantity = item.orderQuantity;
      orderItem.color = item.selectedColor;
      orderItem.printType = item.selectedPrintType?.printType || 'Bez štampe';
      orderItem.unitPrice = item.product.unitPrice;
      orderItem.additionalPrice = item.printType?.additionalUnitPrice || 0;
      orderItem.lineTotal = item.itemTotalPrice;
      orderItem.printText = item.printText;
 
      order.items.push(orderItem);
      order.totalAmount += orderItem.lineTotal;
    }
 
    this.groupedOrders = Array.from(groups.values());
  }
 
  isprazniKorpu(): void {
    localStorage.removeItem('korpa');
    this.cartItems = [];
    this.groupedOrders = [];
  }
 
  potvrdiNarudzbinu(): void {
    if (this.cartItems.length === 0) return;
 
    const isPravnoLice = this.clientType === 'client_p';
 
    if (isPravnoLice) {
      const nabavkaItems = this.cartItems.map(item => {
        return {
          productId: item.product._id,
          productName: item.product.name,
          quantity: item.orderQuantity,
          category: item.product.category,
          //printType: item.selectedPrintType?.printType || 'Bez štampe',
          printText: item.printText
        };
      });
 
      const javnaNabavka = {
        clientUsername: this.clientUsername,
        items: nabavkaItems
      };
 
      this.servis.createProcurement(javnaNabavka).subscribe(
        (res: any) => {
          alert('Otvoren je poziv za javnu nabavku u trajanju od 10 minuta. Štamparije su obaviještene e-mejlom.');
          this.isprazniKorpu();
          this.router.navigate(['/client/search']);
        },
        (error: any) => {
          alert('Došlo je do greške prilikom otvaranja javne nabavke.');
        }
      );
 
    } else {
      this.servis.confirmOrders(this.groupedOrders).subscribe(
        (res: any) => {
          alert('Narudžbina je uspješno potvrđena! Formirano je ' + this.groupedOrders.length + ' faktura.');
          this.isprazniKorpu();
          this.router.navigate(['/client/search']);
        },
        (error: any) => {
          alert('Došlo je do greške prilikom naručivanja.');
        }
      );
    }
  }
}