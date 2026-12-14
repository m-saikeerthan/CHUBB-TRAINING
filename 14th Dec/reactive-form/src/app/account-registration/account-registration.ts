import { Component } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

@Component({
  selector: 'app-account-registration',
  imports: [ReactiveFormsModule],
  templateUrl: './account-registration.html',
  styleUrl: './account-registration.css'
})
export class AccountRegistration {

  registrationForm = new FormGroup({

    username: new FormControl('', [
      Validators.required,
      this.noSpaces
    ]),

    mobileNumber: new FormControl('', [
      Validators.required,
      this.no_pattern
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),

    confirmPassword: new FormControl('', [
      Validators.required
    ])

  }, {
    validators: this.passwordMatch
  });


  noSpaces(control: AbstractControl): ValidationErrors | null {

    if (control.value?.includes(' ')) { // null.includes(' ') will throw an error if control.value is null or undefined, so we use optional chaining (?.) to safely check for spaces
      return { spacesNotAllowed: true };
    }

    return null;
  }

  no_pattern(control: AbstractControl): ValidationErrors | null {

    const pattern = /^[0-9]+$/;

    if (control.value?.startsWith('0')) {
      return { start_zero: true };
    }

    if (control.value?.length !== 10) {
      return { no_length: true };
    }


    if (!pattern.test(control.value)) {
      return { patternNotAllowed: true };
    }

    return null;
  }

  passwordMatch(control: AbstractControl): ValidationErrors | null {

    let password = control.get('password')?.value;

    let confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }


  register() {
    if (this.registrationForm.valid) {
      console.log('Registration Successful');
    }
  }

}