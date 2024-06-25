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
  user_name:any;
  password:any;
  cust:any;
  constructor(private router:Router,private service:RegisterService){
    this.user_name='admin@gmail.com';
this.password='admin@123';
}
ngOnInit(): void {
  this.service.getAllCustomers().subscribe((item:any)=>{
    this.cust=item;
  })
}

 

  loginSubmit(loginForm: any) {
    console.log(loginForm);
    
    if (loginForm.emailId == 'HR' && loginForm.password == 'HR') {
      alert('Login Success');
    } else {
      alert('Invalid Credentials');
    }
  }




}
