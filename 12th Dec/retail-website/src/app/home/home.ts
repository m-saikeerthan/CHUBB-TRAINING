import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { Product, ProductService } from '../services/product';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  productService = inject(ProductService);
  private router = inject(Router);

  categories = [
    { name: 'Electronics', img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80', offer: 'Up to 40% Off' },
    { name: 'Laptops', img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80', offer: 'Starting ₹39,990' },
    { name: 'Fashion', img: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80', offer: 'Min. 50% Off' },
    { name: 'Home & Kitchen', img: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&q=80', offer: 'Under ₹15,000' },
  ];

  filterByCategory(category: string) {
    this.productService.searchQuery.set(category);
    this.router.navigate(['/products']);
  }

  addToCart(product: Product) {
    this.productService.addToCart(product);
  }
}