import { Component } from '@angular/core';
import { Employee } from '../models/employee.model';
import { EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css']
})
export class EmployeeFormComponent {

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


    constructor(private empService: EmployeeService) {}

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

    this.emailExist=false;
    this.phoneExist=false;


  this.empService.insertEmployee(this.employee).subscribe({
    next: () => {
      alert('Employee inserted successfully 🎉');

      // refresh table
      this.empService.notifyRefresh();
      this.resetForm();
    },
    error: (err) => {
      console.error(err);

      // ✅ handle already-exist cases
      if (err.status === 409) {
         const msg = err.error?.message || err.error || '';

         if(msg.includes('Email'))
         {
            this.emailExist=true;
         }

         if(msg.includes('Phone'))
         {
            this.phoneExist=true;
         }
      }
      else {
        alert('Something went wrong ❌');
      }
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
