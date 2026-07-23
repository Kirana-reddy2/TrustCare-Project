import { Component } from '@angular/core';
import emailjs, { EmailJSResponseStatus } from 'emailjs-com';
@Component({
  selector: 'app-email',
  templateUrl: './email.component.html',
  styleUrl: './email.component.css'
})
export class EmailComponent {
  public sendEmail(e: Event): void {
    e.preventDefault(); // Prevent default form submission

    emailjs.sendForm('service_5y0zqsg', 'template_blqulid', e.target as HTMLFormElement, '8Ym5D9eWUCL_Wz8sR')
      .then((result: EmailJSResponseStatus) => {
        console.log(result.text);
        alert('Email sent successfully!');
      }, (error) => {
        console.log(error.text);
        alert('Failed to send email. Please try again.');
      });
  }

}


