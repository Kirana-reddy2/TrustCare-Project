import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DoctorsService {

  private baseUrl = 'http://localhost:8083/getdoctorsbydept/dentistry';

  constructor(private http: HttpClient) { }

  getDoctorsByDepartment(dept: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/getdoctorsbydept/${dept}`);
  }
}
