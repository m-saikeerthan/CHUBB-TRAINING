import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CurrencyPipe, RouterLink, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  productService = inject(ProductService);

  showPayment = signal(false);
  orderPlaced = signal(false);
  paymentMethod = 'UPI';
  orderId = '';

  proceedToPayment() {
    this.showPayment.set(true);
  }

  completeMockPayment() {
    this.orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    this.productService.clearCart();
    this.showPayment.set(false);
    this.orderPlaced.set(true);
  }
}