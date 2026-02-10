import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { EmployeeStateService } from '../services/employee-state.service';
import { Employee } from '../models/employee.model';
import { EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css']
})
export class EmployeeFormComponent implements OnInit {

  emailExist=false;
  phoneExist=false;
  isEdit = false; 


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


    constructor(private empService: EmployeeService,
      private empState: EmployeeStateService
    ) {}

        // onSubmit() {
        //   this.empService.insertEmployee(this.employee).subscribe({
        //     next: (res: any) => {
        //       console.log('SUCCESS RESPONSE 👉', res);

        //       // If backend sends JSON
        //       if (res?.success === true || res?.message) {
        //         alert(res.message || 'Employee inserted successfully 🎉');
        //       } 
        //       // If backend sends plain text
        //       else {
        //         alert('Employee inserted successfully 🎉');
        //       }

        //       this.resetForm();
        //     },
        //     error: (err) => {
        //       console.error('ERROR RESPONSE 👉', err);

        //       // Handle parsing / CORS / backend issues gracefully
        //       alert(
        //         err?.error?.message ||
        //         'Something went wrong, but data may be saved ⚠️'
        //       );
        //     }
        //   });
        // }


onSubmit() {

  this.emailExist = false;
  this.phoneExist = false;

  // 🔹 UPDATE case
  if (this.isEdit && this.employee.employeeId) {

    this.empService
      .updateEmployee(this.employee.employeeId, this.employee)
      .subscribe({
        next: () => {
          alert('Employee updated successfully ✅');

          this.empService.notifyRefresh();
          this.resetForm();
          this.isEdit = false;
        },
        error: err => {
          console.error('UPDATE ERROR 👉', err);
          alert('Update failed ❌');
        }
      });

  } 
  // 🔹 INSERT case
  else {

    this.empService.insertEmployee(this.employee).subscribe({
      next: () => {
        alert('Employee inserted successfully 🎉');

        this.empService.notifyRefresh();
        this.resetForm();
      },
      error: (err) => {
        console.error(err);

        if (err.status === 409) {
          const msg = err.error?.message || '';

          if (msg.includes('Email')) this.emailExist = true;
          if (msg.includes('Phone')) this.phoneExist = true;
        } else {
          alert('Something went wrong ❌');
        }
      }
    });
  }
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


      ngOnInit(): void {
        this.empState.employee$.subscribe((emp:any) => {
          if (emp) {
            this.employee = { ...emp };
            this.isEdit = true;
          }
        });
      }


  
}
