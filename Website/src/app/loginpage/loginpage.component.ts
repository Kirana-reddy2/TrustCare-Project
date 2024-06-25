
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RegisterService } from '../register.service';

@Component({
  selector: 'app-loginpage',
  templateUrl: './loginpage.component.html',
  styleUrls: ['./loginpage.component.css'] // Corrected here
})
export class LoginpageComponent {
  patientData: any = {};

  constructor(private router: Router, private registerService: RegisterService) {}

  registerpatient(registerForm: any): void {
    if (registerForm.valid) {
      this.registerService.register(this.patientData).subscribe(
        (response) => {
          alert("Registration Successful");
          console.log('Registration successful:', response);
          this.router.navigate(['/header/login']);
        },
        (error) => {
          alert("Registration Failed");
          console.error('Registration failed:', error);
        }
      );
    } else {
      alert("Please fill in all required fields correctly.");
    }
  }
}
