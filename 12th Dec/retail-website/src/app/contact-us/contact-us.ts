import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css',
})
export class ContactUs {
  contactData = {
    fullName: '',
    email: '',
    phone: '',
    subject: 'Order Inquiry',
    message: '',
  };

  submittedData: typeof this.contactData | null = null;

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.submittedData = { ...this.contactData };
      form.resetForm({ subject: 'Order Inquiry' });
    }
  }
}