import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from './services/product';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  productService = inject(ProductService);
  private router = inject(Router);
  searchInput = '';

  onSearch() {
    this.productService.searchQuery.set(this.searchInput.trim());
    this.router.navigate(['/products']);
  }
}