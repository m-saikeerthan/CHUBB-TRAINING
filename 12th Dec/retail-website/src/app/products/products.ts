import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product, ProductService } from '../services/product';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  productService = inject(ProductService);
  selectedCategory = signal<string>('All');
  maxPrice = signal<number>(150000);

  categories = ['All', 'Electronics', 'Laptops', 'Fashion', 'Wearables', 'Accessories', 'Home & Kitchen'];

  filteredProducts = computed(() => {
    const query = this.productService.searchQuery().toLowerCase();
    const cat = this.selectedCategory();
    const max = this.maxPrice();

    return this.productService.products().filter((p) => {
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query);
      const matchesCategory = cat === 'All' || p.category === cat;
      const matchesPrice = p.price <= max;
      return matchesQuery && matchesCategory && matchesPrice;
    });
  });

  clearFilters() {
    this.selectedCategory.set('All');
    this.maxPrice.set(150000);
    this.productService.searchQuery.set('');
  }

  addToCart(product: Product) {
    this.productService.addToCart(product);
  }
}