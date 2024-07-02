import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { RegisterService } from '../register.service'; // Import RegisterService
@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contact = {
    firstname: '',
    Email: '',
    country: '',
    address:'',
    message: ''
  };

  errorMessage: string = '';

  constructor(private registerService: RegisterService) {}

  submitForm(form: NgForm): void {
    if (form.invalid) {
      // Form is invalid, Angular validation messages will be shown automatically
      return;
    }

    // Form is valid, send data to backend via RegisterService
    this.registerService.contact(this.contact)
      .subscribe(
        () => {
          alert('Contact form submitted successfully!');
          form.resetForm();
          this.errorMessage = '';
        },
        (error) => {
          console.error('Error submitting contact form:', error);
          if (error.error && error.error.message === 'Email already exists') {
            this.errorMessage = 'Email already exists. Please use a different email.';
          } else {
            this.errorMessage = 'Failed to submit contact form. Please try again later.';
          }
        }
      );
  }
}