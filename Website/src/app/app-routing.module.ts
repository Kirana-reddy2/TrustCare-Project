import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { DepartmentsComponent } from './departments/departments.component';
import { HomeComponent } from './home/home.component';
import { BookingComponent } from './booking/booking.component';
import { BlogComponent } from './blog/blog.component';
import { ForgotpasswordComponent } from './forgotpassword/forgotpassword.component';

const routes: Routes = [
 {path:'' ,component:HomeComponent},
  {path:'register',    component:RegisterComponent},
  {path:'login',       component:LoginComponent},
  {path:'about',       component:AboutComponent},
  {path:'contact',     component:ContactComponent},
  {path:'departments', component:DepartmentsComponent},
  {path:'booking',  component:BookingComponent},
  {path:'blog',component:BlogComponent},
  {path:'forgot',component:ForgotpasswordComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
