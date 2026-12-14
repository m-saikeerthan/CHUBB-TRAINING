import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  products = [
    {id:101,name:'Laptop'},
    {id:102,name:"Smartphone"},
    {id:103,name:'Monitor'},
    {id:104,name:'Keyboard'},
    {id:105,name:'Mouse'}

  ];
}
