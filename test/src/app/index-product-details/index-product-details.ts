import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { IndexService } from '../services/index-service';
import { Product } from '../models/product';
import { User } from '../models/user';

@Component({
  selector: 'app-index-product-details',
  imports: [RouterLink],
  templateUrl: './index-product-details.html',
  styleUrl: './index-product-details.css',
})
export class IndexProductDetails implements OnInit{
  private route = inject(ActivatedRoute);
  private servis = inject(IndexService);
  private router = inject(Router)

  product: Product = new Product();
  printer: User = new User();
  address: string = '';

  ngOnInit(): void {
    const pprouct = localStorage.getItem('prozivod');
    if (pprouct) {
      this.product = JSON.parse(pprouct);
    }
    if (this.product && this.product._id){
      this.servis.getProductDetails(this.product._id).subscribe(
        (data)=>{
            this.printer=data.printer
            this.product=data.product
            this.address = this.addressToCity(this.printer.address);
        })
    }
  }

  addressToCity(address:String){
    if (!address) return 'Nije naveden grad';
    const index = address.lastIndexOf(',');
    if (index !== -1) {
      return address.substring(index + 1).trim();
    }
    return address.trim();
  }
}
