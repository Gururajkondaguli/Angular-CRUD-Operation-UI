import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Employee } from '../models/employee.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private apiUrl = 'https://localhost:7209/api/employee'; 
  // change port if needed

  constructor(private http: HttpClient) {}

  insertEmployee(emp: Employee): Observable<any> {
    return this.http.post(`${this.apiUrl}/insert`, emp);
  }

  getAllEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.apiUrl}/getall`);
  }

  updateEmployee(id: number, emp: Employee): Observable<any> {
    return this.http.put(`${this.apiUrl}/update/${id}`, emp);
  }

  deleteEmployee(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete/${id}`);
  }
}
