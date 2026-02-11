import { Component, OnDestroy, OnInit } from '@angular/core';
import {EmployeeService} from '../services/employee.service'
import { Subscription } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Employee } from '../models/employee.model';
import { EmployeeStateService } from '../services/employee-state.service';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit,OnDestroy {

  employee: any = {};
  employees: any[] = [];
  isEdit = false;

  
  private refreshSub!: Subscription;

  constructor(private empService: EmployeeService,
    private empState: EmployeeStateService) {}

        ngOnInit(): void {
          this.loadEmployees();

            this.refreshSub = this.empService.refresh$.subscribe(() => {
            this.loadEmployees();
          });
        }
       onSubmit() {
          if (this.isEdit) {
            this.empService
              .updateEmployee(this.employee.employeeId!, this.employee)
              .subscribe({
                next: () => {
                  alert('Employee updated successfully ✅');

                  // refresh table
                  this.loadEmployees();

                  // optional: exit edit mode
                  this.isEdit = false;
                },
                error: err => {
                  console.error('UPDATE ERROR 👉', err);
                  alert('Update failed ❌');
                }
              });
          } else {
            this.empService
              .insertEmployee(this.employee)
              .subscribe({
                next: () => {
                  alert('Employee inserted successfully 🎉');

                  this.loadEmployees();
                },
                error: err => {
                  console.error('INSERT ERROR 👉', err);
                  alert('Insert failed ❌');
                }
              });
          }
        }

          editEmployee(emp: Employee) {
          console.log('EDIT CLICKED 👉', emp);
          this.empState.setEmployee({ ...emp });
          }

          ngOnDestroy(): void {
            if (this.refreshSub) {
              this.refreshSub.unsubscribe();
            }
          }

        loadEmployees() {
          this.empService.getAllEmployees().subscribe(data => {
            this.employees = data;
          });
        }
        
        deleteEmployee(id: number) {
          if (!id) {
            alert('Invalid employee ID ❌');
            return;
          }

          if (confirm('Are you sure you want to delete?')) {
            this.empService.deleteEmployee(id).subscribe({
              next: () => {
                // ✅ update UI immediately
                this.employees = this.employees.filter(
                  emp => emp.employeeId !== id
                );
              },
              error: err => {
                console.error('DELETE ERROR 👉', err);
                alert('Delete failed ❌');
              }
            });
          }
        }


        
  resetForm() {
    this.employee = {};
    this.isEdit = false;
  }

}
