import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../services/admin-service';
import { Category } from '../models/category';

@Component({
  selector: 'app-admin-categories',
  imports: [FormsModule],
  templateUrl: './admin-categories.html',
  styleUrl: './admin-categories.css',
})
export class AdminCategories implements OnInit {
  private servis = inject(AdminService);

  categories: Category[] = [];

  newCategoryName = '';
  newSubcategoryNames: { [categoryId: string]: string } = {};

  categoryError = '';
  subcategoryErrors: { [categoryId: string]: string } = {};

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.servis.getCategories().subscribe((data: any) => {
      this.categories = data;
    });
  }

  addCategory() {
    this.categoryError = '';

    if (!this.newCategoryName || this.newCategoryName.trim() === '') {
      this.categoryError = 'Naziv kategorije ne sme biti prazan';
      return;
    }

    this.servis.addCategory(this.newCategoryName).subscribe(
      () => {
        this.newCategoryName = '';
        this.loadCategories();
      },
      (err: any) => {
        this.categoryError = err.error?.message || 'Greška pri dodavanju kategorije';
      }
    );
  }

  addSubcategory(category: any) {
    this.subcategoryErrors[category._id] = '';
    const name = this.newSubcategoryNames[category._id];

    if (!name || name.trim() === '') {
      this.subcategoryErrors[category._id] = 'Naziv potkategorije ne sme biti prazan';
      return;
    }

    this.servis.addSubcategory(category._id, name).subscribe(
      () => {
        this.newSubcategoryNames[category._id] = '';
        this.loadCategories();
      },
      (err: any) => {
        this.subcategoryErrors[category._id] = err.error?.message || 'Greška pri dodavanju potkategorije';
      }
    );
  }
}