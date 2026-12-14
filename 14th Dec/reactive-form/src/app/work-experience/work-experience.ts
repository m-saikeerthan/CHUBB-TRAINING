import { Component } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  FormArray,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-work-experience',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './work-experience.html',
  styleUrl: './work-experience.css',
})
export class WorkExperience {
  experienceForm = new FormGroup({
    employeeName: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    experience: new FormArray([
      this.createExperience()
    ])
  });

  createExperience() {
    return new FormGroup({
      companyName: new FormControl('', Validators.required),
      designation: new FormControl('', Validators.required),
      years: new FormControl<number | null>(null, [
        Validators.required,
        Validators.min(1)
      ]),
      salary: new FormControl<number | null>(null, [
        Validators.required,
        Validators.min(0)
      ])
    });
  }

  get experiences() {
    return this.experienceForm.controls.experience;
  }

  addExperience() {
    this.experiences.push(this.createExperience());
  }

  removeExperience(index: number) {
    this.experiences.removeAt(index);
  }

  get totalExperience(): number {
    let total = 0;
    for (const exp of this.experiences.controls) {
      const years = Number(exp.controls.years.value) || 0;
      total += years;
    }
    return total;
  }

  submitForm() {
    if (this.experienceForm.valid && this.experiences.length > 0) {
      console.log(this.experienceForm.value);
      console.log('Total Experience:', this.totalExperience);
    }
  }
}