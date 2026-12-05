import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClientService } from '../services/client-service';

@Component({
  selector: 'app-client-prrepare-product',
  imports: [FormsModule],
  templateUrl: './client-prrepare-product.html',
  styleUrl: './client-prrepare-product.css',
})
export class ClientPrrepareProduct implements OnInit{
  private router = inject(Router);
  private servis = inject(ClientService);

  printText: string = '';
  quantity: number = 1;
  preparedOrder: any = null;
  errorMessage: string = '';

  ngOnInit(): void {
    const data = localStorage.getItem('preparedOrder');
    if (data) {
      this.preparedOrder = JSON.parse(data);
    } else {
      this.router.navigate(['/client/search']); 
    }
  }

  goBack(): void {
    this.router.navigate(['/client/product-details']);
  }

  resetForm(): void {
    this.printText = '';
    this.quantity = 1;
    this.errorMessage = '';
  }

  addToCart(): void {
    this.errorMessage = '';

    if (!this.printText || this.printText.trim() === '') {
      this.errorMessage = 'Tekst za štampu ne smije biti prazan.';
      return;
    }
    
    const num = Number(this.quantity);
    if (!this.quantity || !Number.isInteger(num) || num <= 0) {
      this.errorMessage = 'Količina mora biti pozitivan cio broj.';
      return;
    }

    if (this.quantity > this.preparedOrder.product.quantity) {
      this.errorMessage = 'Nedovoljna količina proizvoda na stanju za ovu porudžbinu';
      return;
    }

    const cartItem = {
      product: this.preparedOrder.product,
      printer: this.preparedOrder.printer,
      color: this.preparedOrder.selectedColor,
      printType: this.preparedOrder.selectedPrintType,
      printText: this.printText,
      orderQuantity: this.quantity, 
      itemTotalPrice: (this.preparedOrder.product.unitPrice + (this.preparedOrder.selectedPrintType?.additionalUnitPrice || 0)) * this.quantity
    }

    let korpa = [];
    const korpaData = localStorage.getItem('korpa');
    if (korpaData) {
      korpa = JSON.parse(korpaData);
    }
    korpa.push(cartItem);
    localStorage.setItem('korpa', JSON.stringify(korpa));

    alert("Proizvod je uspješno dodat u korpu!");
    this.router.navigate(['/client/search']); 
  }

  clearError(): void {
    this.errorMessage = '';
  }
  }

  
  

