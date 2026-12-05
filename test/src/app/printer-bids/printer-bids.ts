import { DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PrinterService } from '../services/printer-service';

@Component({
  selector: 'app-printer-bids',
  imports: [FormsModule, DatePipe],
  templateUrl: './printer-bids.html',
  styleUrl: './printer-bids.css',
})
export class PrinterBids implements OnInit {
  private servis = inject(PrinterService);
 
  printerUsername = '';
  printerName = '';
  procurements: any[] = [];
  products: any[] = [];
 
  bidDrafts: { [procurementId: string]: any } = {};

  ngOnInit(): void {
   const data = localStorage.getItem('ulogovan');
    if (data) {
      const user = JSON.parse(data);
      this.printerUsername = user.username;
      this.printerName = user.institutionname;
    }
    this.servis.getActiveProcurements().subscribe((data: any) => {
      this.procurements = data;
      data.forEach((proc: any) => {
        this.bidDrafts[proc._id] = proc.items.map((item: any) => ({
          productName: item.productName,
          quantity: item.quantity,
          matchedProductId: '',
          unitPrice: null,
          availableQuantity: null
        }));
      });
    });

    this.servis.getProducts(this.printerUsername).subscribe((data: any) => {
      this.products = data;
    });
  }

    matchingProducts(productName: string) {
    return this.products.filter(p => p.name.toLowerCase() === productName.toLowerCase());
  }

  onProductSelected(procurementId: string, index: number, productId: string) {
    const draft = this.bidDrafts[procurementId][index];
    const product = this.products.find(p => p._id === productId);
    if (product) {
      draft.matchedProductId = product._id;
      draft.unitPrice = product.unitPrice;
      draft.availableQuantity = product.quantity;
    }
  }

  submitBid(procurement: any) {
    const items = this.bidDrafts[procurement._id];
 
    const incomplete = items.some((i: any) => !i.matchedProductId || !i.unitPrice);
    if (incomplete) {
      alert('Za svaku stavku morate izabrati proizvod i uneti cijenu.');
      return;
    }

    const invalidPrice = items.some((i: any) => i.unitPrice <= 0);
    if (invalidPrice) {
      alert('Cijena mora biti veća od 0.');
    return;
    }

    const bid = {
      procurementId: procurement._id,
      printerUsername: this.printerUsername,
      printerName: this.printerName,
      items: items
    };

    this.servis.submitBid(bid).subscribe(
      (res:any) => {
        alert('Ponuda uspješno poslata');
        this.procurements = this.procurements.filter(p => p._id !== procurement._id);
      },
      (err: any) => {
        alert(err.error?.message || 'Greška pri slanju ponude');
      }
    );
  }

  }

