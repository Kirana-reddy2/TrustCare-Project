import { Component } from '@angular/core';
import emailjs, { EmailJSResponseStatus } from 'emailjs-com';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css']
})
export class BookingComponent {
  appointmentData = {
    name: '',
    gender: '',
    mobile: '',
    email: '',
    department: '',
    date: '',
    time: ''
  };

  agreedToTerms: boolean = false; // Add this line to define agreedToTerms

  minDate: string = new Date().toISOString().split('T')[0];
  maxDate: string = new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0];

  public sendEmail(data: any): void {
    const emailData = {
      user_name: data.name,
      user_email: data.email,
      user_mobile: data.mobile,
      user_department: data.department,
      user_date: data.date,
      user_time: data.time,
      to_email: data.email, // Send to user's email
      subject: 'Booking Confirmation'
    };

    emailjs.send('service_5y0zqsg', 'template_blqulid', emailData, '8Ym5D9eWUCL_Wz8sR')
      .then((result: EmailJSResponseStatus) => {
        console.log(result.text);
        alert('Booking confirmation email sent successfully.');
      }, (error) => {
        console.log(error.text);
        alert('Failed to send booking confirmation email. Please try again.');
      });
  }

  public generateOTP(form: any): void {
    if (form.invalid) {
      return;
    }

    // Implement your booking service logic here
    // For example, you can use your booking service to send booking data to the backend

    this.sendEmail(this.appointmentData); // Call the sendEmail method

    // Show an alert for successful booking submission
    alert('Booking submitted successfully.');
  }
}
