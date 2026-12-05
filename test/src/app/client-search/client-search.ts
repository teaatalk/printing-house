import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClientService } from '../services/client-service';
import { Category } from '../models/category';
import { Product } from '../models/product';

@Component({
  selector: 'app-client-search',
  imports: [FormsModule],
  templateUrl: './client-search.html',
  styleUrl: './client-search.css',
})
export class ClientSearch implements OnInit {
  private router = inject(Router);
  private servis = inject(ClientService);

  categories: string[] = [];
  searchName = '';
  searchCategory = '';

  results: any[] = [];
  hasSearched = false;
  sortAsc = true;

  ngOnInit(): void {
    this.servis.getActiveCategories().subscribe((data: any) => {
      this.categories = data;
    });
  }

  search() {
    this.servis.searchProductsInStock(this.searchName, this.searchCategory).subscribe((data: any) => {
      this.results = data;
      this.hasSearched = true;
    });
  }
 
  sortByName() {
    this.sortAsc = !this.sortAsc;
    this.results.sort((a, b) => {
      const cmp = a.name.localeCompare(b.name);
      return this.sortAsc ? cmp : -cmp;
    });
  }
 
  productDetails(p: Product) {
    localStorage.setItem("proizvod", JSON.stringify(p));
    this.router.navigate(['/client/product-details']);
  }
}

