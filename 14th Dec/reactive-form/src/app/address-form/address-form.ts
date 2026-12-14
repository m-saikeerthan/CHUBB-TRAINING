import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  FormArray,
  Validators
} from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-address-form',
  styleUrl: './address-form.css',
  templateUrl: './address-form.html',
})
export class AddressForm {
  AddressForm = new FormGroup({

    name: new FormControl('', Validators.required),
    phone: new FormControl('', Validators.required),

    addresses: new FormArray([
      new FormControl('', Validators.required)
    ])

  });

  get addresses(): FormArray {
    return this.AddressForm.controls.addresses;
  }

  addAddress() {
    if (this.addresses.length < 5){
      this.addresses.push(
        new FormControl('', Validators.required)
      );
    }
  }

  removeAddress(index: number) {
    if (this.addresses.length > 1) {
      this.addresses.removeAt(index);
    }
  }

  clearAll() {
  this.addresses.clear();
  }

  submitForm() {
    if (this.AddressForm.valid) {
      console.log(this.AddressForm.value);
    }
  }

}
