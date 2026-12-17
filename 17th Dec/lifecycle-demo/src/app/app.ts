import { Component } from '@angular/core';
import { MaskPipe } from './mask-pipe';
import { EmpGradePipe } from './emp-grade-pipe';
import { DiscountPipe } from './discount-pipe';
import { Card } from './card/card';
import { FileSizePipe } from './file-size-pipe';  

/*import {
  UpperCasePipe,
  LowerCasePipe,
  TitleCasePipe,
  CurrencyPipe,
  DatePipe,
  DecimalPipe,
  PercentPipe,
  JsonPipe,
  SlicePipe
} from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [
    UpperCasePipe,
    LowerCasePipe,
    TitleCasePipe,
    CurrencyPipe,
    DatePipe,
    DecimalPipe,
    PercentPipe,
    JsonPipe,
    SlicePipe
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  name = 'rahul sharma';

  salary = 50000;

  joiningDate = new Date(2026, 11, 17);

  performance = 0.85;

  rating = 4.56789;

  employee = {
    id: 101,
    name: 'Rahul Sharma',
    department: 'IT'
  };

}
*/

@Component({
  selector: 'app-root',
  imports: [DiscountPipe, Card, FileSizePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

/*
export class App {

  policyNumber = '1234567890';
  accountNumber = '9876543210';
  mobileNumber = '9876543210';

}*/

export class App {
  
}