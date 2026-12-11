import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  showproducts = true;

  products=[
    {id:101,name:'laptop',price:55000,stock:10,producttype:'Electronics'}
    ,{id:102,name:'chair',price:3000,stock:5,producttype:'Furniture'}
    ,{id:103,name:'watch',price:2000,stock:0,producttype:'Accessories'}
    ,{id:104,name:'phone',price:25000,stock:8,producttype:'Electronics'}
    ,{id:105,name:'tablet',price:15000,stock:3,producttype:'Electronics'}
  ]

  selectedProduct = '';

  changeProduct(producttype: string) {
    this.selectedProduct = producttype;
  }

  toggleEmployees() {
    this.showproducts = !this.showproducts;
  }


  deleteproduct(id:number){
    this.products = this.products.filter(product => product.id !== id);
  }
  clearProducts() {
    this.products=[]
    // Implement the logic to clear products here
  }


}
