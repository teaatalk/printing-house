import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ClientService } from '../services/client-service';
import { User } from '../models/user';
import { Product } from '../models/product';

@Component({
  selector: 'app-client-product-details',
  imports: [FormsModule, RouterLink, DatePipe],
  templateUrl: './client-product-details.html',
  styleUrl: './client-product-details.css',
})
export class ClientProductDetails implements OnInit {
  private servis = inject(ClientService);
  private router = inject(Router);

  product: Product = new Product();
  printer: User = new User();
  address: string = '';

  availableColors: string[] = [];
  selectedColor: string = 'Bijela';
  selectedPrintType: any = null;

  username: string = '';
  myReaction: string | null = null;
  newCommentText: string = '';

  ngOnInit(): void {
    const savedProduct = localStorage.getItem('proizvod');
    if (savedProduct) {
      this.product = JSON.parse(savedProduct);
    }

    const data = localStorage.getItem('ulogovan');
    if (data) {
      this.username = JSON.parse(data).username;
    }

    if (this.product && this.product._id) {
      this.servis.getProductDetails(this.product._id, this.username).subscribe(
        (data: any) => {
          if (data.printer) this.printer = data.printer;
          if (data.product) this.product = data.product;
          this.myReaction = data.myReaction;
          this.address = this.addressToCity(this.printer.address);
          this.setupOptions();
        },
        (error: any) => {
          this.setupOptions();
        }
      );
    }
  }

  setupOptions(): void {
    if (this.product.availableColors && Array.isArray(this.product.availableColors) && this.product.availableColors.length > 0) {
      this.availableColors = this.product.availableColors;
      this.selectedColor = this.availableColors[0];
    } else {
      this.availableColors = ['Bijela'];
      this.selectedColor = 'Bijela';
    }

    if (this.product.printServices && this.product.printServices.length > 0) {
      this.selectedPrintType = this.product.printServices[0];
    }
  }

  addressToCity(address: string): string {
    if (!address) return 'Nije naveden grad';
    const index = address.lastIndexOf(',');
    if (index !== -1) {
      return address.substring(index + 1).trim();
    }
    return address.trim();
  }

  next(): void {
    const preparedOrder = {
      product: this.product,
      printer: this.printer,
      selectedColor: this.selectedColor,
      selectedPrintType: this.selectedPrintType
    };

    localStorage.setItem('preparedOrder', JSON.stringify(preparedOrder));
    this.router.navigate(['/client/product-prepare']);
  }

  get recentComments() {
    if (!this.product.comments) return [];
    return [...this.product.comments].slice(-5).reverse();
  }

  toggleReaction(type: 'like' | 'dislike') {
    this.servis.addReaction(this.product._id!, this.username, type).subscribe((res: any) => {
      this.product.likesCount = res.likesCount;
      this.product.dislikesCount = res.dislikesCount;
      this.myReaction = this.myReaction === type ? null : type;
    });
  }

  submitComment() {
    if (!this.newCommentText || this.newCommentText.trim() === '') return;

    this.servis.addComment(this.product._id!, this.username, this.newCommentText).subscribe(() => {
      this.product.comments.push({ username: this.username, text: this.newCommentText, createdAt: new Date() });
      this.newCommentText = '';
    });
  }
}