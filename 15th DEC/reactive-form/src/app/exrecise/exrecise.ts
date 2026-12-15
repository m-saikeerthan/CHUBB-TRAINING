import { Component } from '@angular/core';
import { of,take,interval,map,filter } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-exrecise',
  styleUrl: './exrecise.css',
  templateUrl: './exrecise.html',
})
export class Exrecise {


  /*
  //Square of numbers
  startObservable() {
    let observable = of(1,2,3,4,5);
    observable.pipe(
      map(value => value **2)
    ).subscribe(value => console.log(value));
  }
  

  //salaries grater than 50000
  startObservable(){
    let observable= of (10000,50000,75000,80000,60000);
    observable.pipe(
      filter(value => value >50000)
    ).subscribe(value => console.log(value));
  }

  
  //generating 10 numbers
  startObservable(){
    interval(1000).pipe(
      take(10)
    ).subscribe(value => console.log(value));
  }

  //multiples of 5 
  startObservable(){
    interval(1000).pipe(
      map(value=> value*5),
      take(10)
    ).subscribe(value => console.log(value));
  }*/

  //square of odd numbers
  startObservable(){
    interval(1000).pipe(
      filter(value=>value%2!==0),
      map(value => value ** 2),
      take(10)
    ).subscribe(value=>console.log(value));
  }
}