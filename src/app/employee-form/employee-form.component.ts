import { Component } from '@angular/core';
import { Employee } from '../models/employee.model';
import { EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css']
})
export class EmployeeFormComponent {


   employee: Employee = {
    firstName: '',
    lastName: '',
    email: '',
    phoneNo: '',
    departmentId: 0,
    jobTitle: '',
    dateOfJoining: '',
    salary: 0,
    status: ''
  };


    constructor(private empService: EmployeeService) {}

  onSubmit() {
    this.empService.insertEmployee(this.employee).subscribe({
      next: res => {
        alert('Employee inserted successfully 🎉');
        this.resetForm();
      },
      error: err => {
        console.error(err);
        alert('Error inserting employee ❌');
      }
    });
  }

  resetForm() {
    this.employee = {
      firstName: '',
      lastName: '',
      email: '',
      phoneNo: '',
      departmentId: 0,
      jobTitle: '',
      dateOfJoining: '',
      salary: 0,
      status: ''
    };
  }
}
