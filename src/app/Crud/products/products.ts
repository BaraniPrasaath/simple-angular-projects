import { Component, signal } from '@angular/core';
import { ProductService } from '../../Services/product-service';
import { ProductCard } from '../product-card/product-card';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { productDataModel } from '../DataModels/productDataModel';

@Component({
  selector: 'app-products',
  imports: [ProductCard, CommonModule, RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products = signal<productDataModel[]>([]);

  arr = {
    title: '',
    description: '',
    category: '',
    condition: '',
    pricePerDay: 0,
    location: '',
  };

  constructor(private ps: ProductService) {}

  getAll() {
    this.ps.getProducts().subscribe((res) => {
      res.forEach((prod) => {
        const { title, description, category, condition, pricePerDay, location } = prod;
        const newValue = {
          title,
          description,
          pricePerDay,
          category,
          condition,
          location,
        };

        this.products.update((data) => [...data, newValue]);
      });
    });
    console.log('Got data:', this.products());
    // console.log('Got data:', this.products().length);
  }

  remove() {
    this.products.update((arr) => arr.slice(0, -1));
    console.log('removed');
    console.log('Got data:', this.products());
  }

  clear() {
    this.products.set([]);
    console.log('cleared');
  }
}
