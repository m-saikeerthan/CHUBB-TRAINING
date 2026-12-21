import { Component, inject } from '@angular/core';
import { Discount } from '../discount';

@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  discountService = inject(Discount);

  price=2000;
  finalPrice: number | null = null;
  
  calculateFinalPrice() {
    const discountPercentage = this.discountService.getDiscountPercentage();
    this.finalPrice = this.price - (this.price * discountPercentage) / 100;
    return this.finalPrice;
  }
}
