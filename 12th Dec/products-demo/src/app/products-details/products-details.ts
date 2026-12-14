import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './products-details.html',
  styleUrl: './products-details.css'
})
export class ProductsDetails {

  route = inject(ActivatedRoute);
  router = inject(Router);

  productId = this.route.snapshot.paramMap.get('id');
  productName = this.route.snapshot.paramMap.get('name');

  productsDetails = [
    { id: 101, name: 'Laptop' },
    { id: 102, name: 'Smartphone' },
    { id: 103, name: 'Monitor' },
    { id: 104, name: 'Keyboard' },
    { id: 105, name: 'Mouse' }
  ];

  product = this.productsDetails.find(
    p => p.id === Number(this.productId)
  );

  goBack() {
    this.router.navigate(['/products']);
  }

}