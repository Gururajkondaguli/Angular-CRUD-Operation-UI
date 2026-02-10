import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Employee } from '../models/employee.model';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private apiUrl = 'https://localhost:7209/api/employee';
  private refreshRequired = new Subject<void>(); 
  refresh$=this.refreshRequired.asObservable();
  // change port if needed

  constructor(private http: HttpClient) {}

 insertEmployee(emp: Employee) {
  return this.http.post(
    `${this.apiUrl}/insert`,
    emp,
    { responseType: 'text' } // 🔥 IMPORTANT FIX
  );
}


  getAllEmployees(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.apiUrl}/getall`);
  }

updateEmployee(id: number, emp: Employee): Observable<any> {
  return this.http.put(
    `${this.apiUrl}/update/${id}`,
    emp,
    { responseType: 'text' }   // 🔥 REQUIRED
  );
}



deleteEmployee(id: number) {
  return this.http.delete(
    `${this.apiUrl}/delete/${id}`,
    { responseType: 'text' }
  );
}


  notifyRefresh() {
    this.refreshRequired.next();
  }
}
