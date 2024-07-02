import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RegisterService } from '../register.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent  implements OnInit {
  customers: any = {};
  Email:any;
  Password:any;
  cust:any;
constructor(private router:Router,private service:RegisterService){
this.Email='admin@gmail.com';
this.Password='admin@123';
}
ngOnInit(): void {
  this.service.getAllCustomers().subscribe((item:any)=>{
    this.cust=item;
  })
}
loginSubmit(loginForm: any): void {
  console.log(loginForm); // Check form values
  
  // Check if the entered credentials are for admin login
  if (loginForm.email === 'admin@gmail.com' && loginForm.password === 'admin@123') {
    alert("Admin login successful");
    this.service.setUserLoggedIn();
    this.router.navigate(['header-admin']);
    return;
  }

  // Check if customer data is available
  if (!this.cust) {
    console.error("Customer data not available");
    return;
  }

  // Find if there is a matching user in the customer data
  const matchedUser = this.cust.find((user: any) => {
    return user.Email === loginForm.email && user.Password === loginForm.password;
  });

  if (matchedUser) {
    alert("User login successful");
    this.service.setUserLoggedIn();
    this.router.navigate(['/']);
  } else {
    alert("Invalid credentials, please try again");
  }
}
}