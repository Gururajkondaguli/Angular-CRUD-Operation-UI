import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeStateService {

  private employeeSource = new BehaviorSubject<Employee | null>(null);
  employee$ = this.employeeSource.asObservable();

  setEmployee(emp: Employee) {
    this.employeeSource.next(emp);
  }

  clear() {
    this.employeeSource.next(null);
  }
}
