import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DoctorsService } from '../doctors.service';
@Component({
  selector: 'app-departments',
  templateUrl: './departments.component.html',
  styleUrl: './departments.component.css'
})
export class DepartmentsComponent {
  doctors: any[] = [];

  constructor(private router: Router, private doctorService: DoctorsService) { }

  ngOnInit(): void { }

  onSpecialityChange(department: string): void {
    this.doctorService.getDoctorsByDepartment(department).subscribe((data: any[]) => {
      this.doctors = data;
    });
  }

  
}
