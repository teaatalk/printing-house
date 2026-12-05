import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IndexService } from '../services/index-service';
import { FormsModule } from '@angular/forms';
import { Product } from '../models/product';

@Component({
  selector: 'app-index',
  imports: [FormsModule, RouterLink],
  templateUrl: './index.html',
  styleUrl: './index.css',
})
export class Index implements OnInit {
  private router = inject(Router)
  private servis = inject(IndexService)
 
  printerCount = 0
  topProducts: any[] = []
  categories: string[] = []
 
  searchName = ''
  searchCategory = ''
  results: any[] = []
  hasSearched = false
 
  sortAsc = true
 
  ngOnInit(): void {
    this.servis.getPrinterCount().subscribe((res: any) => {
      this.printerCount = res.count
    })
 
    this.servis.getTopProducts().subscribe((data: any) => {
      this.topProducts = data
    })
 
    this.servis.getActiveCategories().subscribe((data: any) => {
      this.categories = data
    })
  }
 
  search() {
    this.servis.searchProducts(this.searchName, this.searchCategory).subscribe((data: any) => {
      this.results = data
      this.hasSearched = true
    })
  }
 
  sortByName() {
    this.sortAsc = !this.sortAsc
    this.results.sort((a, b) => {
      const cmp = a.name.localeCompare(b.name)
      return this.sortAsc ? cmp : -cmp
    })
  }
 
  productDetails(p:Product) {
    localStorage.setItem("prozivod",JSON.stringify(p))
    this.router.navigate(['/product-details'])
  }
}
