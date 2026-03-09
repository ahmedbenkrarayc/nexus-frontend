import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { InputFieldComponent } from '../../../../shared/components/form/input/input-field';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { EmployeeManagementActions, selectSelectedEmployee, selectEmployeeLoading, selectEmployeeError } from '../../../../store';
import { CampusActions, selectAllCampuses } from '../../../../store';
import { SearchableSelectComponent, SearchOption } from '../../../../shared/components/form/searchable-select/searchable-select';
import { MultiSelectComponent } from '../../../../shared/components/form/multi-select/multi-select';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, InputFieldComponent, ButtonComponent, SearchableSelectComponent, MultiSelectComponent],
  templateUrl: './employee-form.html',
})
export class EmployeeFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);
  private readonly authService = inject(AuthService);

  employeeForm: FormGroup;
  isEditMode = false;
  employeeId?: number;

  loading$ = this.store.select(selectEmployeeLoading);
  error$ = this.store.select(selectEmployeeError);

  campuses$ = this.store.select(selectAllCampuses);

  roleOptions = [
    { value: 'PROJECT_MANAGER', text: 'Project Manager' },
    { value: 'RESOURCE_MANAGER', text: 'Resource Manager' },
    { value: 'HR_MANAGER', text: 'HR Manager' },
    { value: 'EMPLOYEE', text: 'Employee' }
  ];

  campusOptions: SearchOption[] = [];

  constructor() {
    this.employeeForm = this.fb.group({
      employee: this.fb.group({
        fname: ['', [Validators.required, Validators.maxLength(120)]],
        lname: ['', [Validators.required, Validators.maxLength(120)]],
        code: ['', [Validators.required, Validators.maxLength(100)]],
        campusId: [null, [Validators.required]]
      }),
      user: this.fb.group({
        username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
        email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
        password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(100)]],
        roles: [[], [Validators.required, Validators.minLength(1)]]
      })
    });
  }

  ngOnInit() {
    this.store.dispatch(CampusActions.loadCampuses());
    this.campuses$.subscribe(campuses => {
      this.campusOptions = campuses.map(c => ({
        value: c.id,
        label: c.name
      }));
    });
    this.employeeId = this.route.snapshot.params['id'];
    this.isEditMode = !!this.employeeId;

    if (this.isEditMode && this.employeeId) {
      this.store.dispatch(EmployeeManagementActions.loadEmployeeDetails({ id: +this.employeeId }));
      this.store.select(selectSelectedEmployee).subscribe(employee => {
        if (employee) {
          this.employeeForm.patchValue({
            employee: {
              fname: employee.fname,
              lname: employee.lname,
              code: employee.code,
              campusId: employee.campusId
            },
            user: {
              username: employee.email.split('@')[0],
              email: employee.email
            }
          });

          if (employee.authUser) {
            this.authService.getUserRoles(employee.authUser).subscribe({
              next: (res) => {
                // Roles are already in name format from backend
                this.employeeForm.get('user.roles')?.setValue(res.roles || []);
              }
            });
          }
          // Account details (username/email/password) are typically not updatable via UpdateEmployeeInfoRequest,
          // but we keep roles enabled if the user wants to update them.
          this.employeeForm.get('user.username')?.disable();
          this.employeeForm.get('user.email')?.disable();
          this.employeeForm.get('user.password')?.disable();
        }
      });
    }
  }

  onSubmit() {
    if (this.employeeForm.valid) {
      if (this.isEditMode && this.employeeId) {
        // Backend UpdateEmployeeInfoRequest expects flattened employee fields
        const employeeData = this.employeeForm.getRawValue().employee;
        const userData = this.employeeForm.getRawValue().user;
        
        const updatePayload = {
          ...employeeData,
          user: {
            roles: userData.roles
          }
        };
        this.store.dispatch(EmployeeManagementActions.updateEmployee({
          id: +this.employeeId,
          employee: updatePayload as any
        }));
      } else {
        // Backend CreateEmployeeRequest expects nested employee and user objects
        const createPayload = {
          employee: {
            ...this.employeeForm.value.employee
          },
          user: {
            username: this.employeeForm.value.user.username,
            email: this.employeeForm.value.user.email,
            password: this.employeeForm.value.user.password,
            roles: this.employeeForm.value.user.roles
          }
        };
        this.store.dispatch(EmployeeManagementActions.createEmployee({
          employee: createPayload
        }));
      }
    } else {
      this.employeeForm.markAllAsTouched();
    }
  }
}

