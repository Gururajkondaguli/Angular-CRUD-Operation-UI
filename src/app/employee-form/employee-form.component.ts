// import { Component } from '@angular/core';
// import { OnInit } from '@angular/core';
// import { EmployeeStateService } from '../services/employee-state.service';
// import { Employee } from '../models/employee.model';
// import { EmployeeService } from '../services/employee.service';
// import { FormGroup } from '@angular/forms';

// @Component({
//   selector: 'app-employee-form',
//   templateUrl: './employee-form.component.html',
//   styleUrls: ['./employee-form.component.css']
// })
// export class EmployeeFormComponent implements OnInit {


//   employeeForm!:FormGroup;

//   emailExist=false;
//   phoneExist=false;
//   isEdit = false; 


//    employee: Employee = {
//     firstName: '',
//     lastName: '',
//     email: '',
//     phoneNo: '',
//     departmentId: 0,
//     jobTitle: '',
//     dateOfJoining: '',
//     salary: 0,
//     status: ''
//   };


//     constructor(private empService: EmployeeService,private empState: EmployeeStateService) {}
 
//   onSubmit() {

//   this.emailExist = false;
//   this.phoneExist = false;

//   // 🔹 UPDATE case
//   if (this.isEdit && this.employee.employeeId) {

//     this.empService
//       .updateEmployee(this.employee.employeeId, this.employee)
//       .subscribe({
//         next: () => {
//           alert('Employee updated successfully ✅');

//           this.empService.notifyRefresh();
//           this.resetForm();
//           this.isEdit = false;
//         },
//         error: err => {
//           console.error('UPDATE ERROR 👉', err);
//           alert('Update failed ❌');
//         }
//       });

//   } 
//   // 🔹 INSERT case
//   else {

//     this.empService.insertEmployee(this.employee).subscribe({
//       next: () => {
//         alert('Employee inserted successfully 🎉');

//         this.empService.notifyRefresh();
//         this.resetForm();
//       },
//       error: (err) => {
//         console.error(err);

//         if (err.status === 409) {
//           const msg = err.error?.message || '';

//           if (msg.includes('Email')) this.emailExist = true;
//           if (msg.includes('Phone')) this.phoneExist = true;
//         } else {
//           alert('Something went wrong ❌');
//         }
//       }
//     });
//   }
// }




//   resetForm() {
//     this.employee = {
//       firstName: '',
//       lastName: '',
//       email: '',
//       phoneNo: '',
//       departmentId: 0,
//       jobTitle: '',
//       dateOfJoining: '',
//       salary: 0,
//       status: ''
//     };
//   }


//       ngOnInit(): void {
//         this.empState.employee$.subscribe((emp:any) => {
//           if (emp) {
//             this.employee = { ...emp };
//             this.isEdit = true;
//           }
//         });
//       }


  
// }


import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeeStateService } from '../services/employee-state.service';
import { EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css']
})
export class EmployeeFormComponent implements OnInit {

  employeeForm!: FormGroup;

  emailExist = false;
  phoneExist = false;
  isEdit = false;
  employeeId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private empService: EmployeeService,
    private empState: EmployeeStateService
  ) {}

  ngOnInit(): void {

    // 🔹 Create Form
    this.employeeForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(3)]],
      lastName: ['', [Validators.required,Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phoneNo: ['',[Validators.required]],
      departmentId: ['',[Validators.required]],
      jobTitle: ['',[Validators.required]],
      dateOfJoining: ['',[Validators.required]],
      salary: ['',[Validators.required]],
      status: ['',[Validators.required]]
    });

    // 🔹 Edit Mode
    this.empState.employee$.subscribe((emp: any) => {
      if (emp) {
        this.isEdit = true;
        this.employeeId = emp.employeeId;
        this.employeeForm.patchValue(emp);
      }
    });
  }

  onSubmit() {

    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    const formValue = this.employeeForm.value;

    this.emailExist = false;
    this.phoneExist = false;

    // 🔹 UPDATE
    if (this.isEdit && this.employeeId) {

      this.empService.updateEmployee(this.employeeId, formValue)
        .subscribe({
          next: () => {
            alert('Employee updated successfully ✅');
            this.empService.notifyRefresh();
            this.resetForm();
          },
          error: () => alert('Update failed ❌')
        });

    } else {

      // 🔹 INSERT
      this.empService.insertEmployee(formValue)
        .subscribe({
          next: () => {
            alert('Employee inserted successfully 🎉');
            this.empService.notifyRefresh();
            this.resetForm();
          },
          error: (err) => {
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
    this.employeeForm.reset();
    this.isEdit = false;
    this.employeeId = null;
  }
}
