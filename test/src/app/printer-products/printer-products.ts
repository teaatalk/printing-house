import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PrinterService } from '../services/printer-service';
import { Product } from '../models/product';
import { User } from '../models/user';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-printer-products',
  imports: [FormsModule],
  templateUrl: './printer-products.html',
  styleUrl: './printer-products.css',
})
export class PrinterProducts implements OnInit{
  private router= inject(Router)
  private route = inject(ActivatedRoute);
  private servis = inject(PrinterService)

  products:Product[]=[]
  user:User=new User
  quantityModeFlag = false

  private positiveIntRegex = /^(0|[1-9]\d*)$/

  ngOnInit(): void {
    const username= localStorage.getItem('ulogovanUsername') || ''
    this.servis.getProducts(username).subscribe(data=>{
        this.products=data
    })
    this.quantityModeFlag = this.route.snapshot.data['quantityMode'] || false;
  }

  loadProducts(){
    const username= localStorage.getItem('ulogovanUsername') || ''
    this.servis.getProducts(username).subscribe(data=>{
        this.products=data
    })
  }

  updateQuantity(product:Product){
    const quantityStr = String(product.quantity).trim();
    if (!this.positiveIntRegex.test(quantityStr)) {
      alert('Količina mora biti cio broj, jedna ili veci od nule');
      return;
    }

    const quantity=parseInt(quantityStr, 10)
    product.quantity=quantity

    if (quantity === 0) {
      product.status = 'neaktivan';
    } else {
      product.status = 'aktivan';
     }

    this.servis.updateQuantity(product._id!, product.quantity, product.status).subscribe(data=>{
      if(quantity==0){
        alert(`Kolicina za proizvod "${product.name}" je postavljena na 0, prozivod je sada nekativan!`)
      }else{
        alert(`Kolicina za proizvod "${product.name}" je uspjesno promijenjena`)
      }
    },
      (err:any) => {
      alert('Greška pri ažuriranju količine');
    })
  }

  addNewProduct(){
    this.router.navigate(['printer/new-product'])
  }


}
