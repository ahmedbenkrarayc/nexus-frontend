import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subject, takeUntil, Observable, map } from 'rxjs';
import { InputFieldComponent } from '../../../../shared/components/form/input/input-field';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { SearchableSelectComponent, SearchOption } from '../../../../shared/components/form/searchable-select/searchable-select';
import { EmployeeManagementActions } from '../../../../store/employee-management/employee-management.actions';
import { selectSelectedEmployee, selectEmployeeLoading, selectEmployeeError } from '../../../../store/employee-management/employee-management.selectors';
import { CampusActions } from '../../../../store/campus/campus.actions';
import { selectAllCampuses } from '../../../../store/campus/campus.selectors';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, InputFieldComponent, ButtonComponent, SearchableSelectComponent],
  templateUrl: './employee-form.html',
})
export class EmployeeForm implements OnInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);

  employeeForm: FormGroup;
  employeeId!: number;
  private readonly destroy$ = new Subject<void>();

  loading$: Observable<boolean> = this.store.select(selectEmployeeLoading);
  error$: Observable<string | null> = this.store.select(selectEmployeeError);
  
  campusOptions$: Observable<SearchOption[]> = this.store.select(selectAllCampuses).pipe(
    map(campuses => campuses.map(c => ({ value: c.id, label: c.name })))
  );

  constructor() {
    this.employeeForm = this.fb.group({
      employee: this.fb.group({
        fname: ['', [Validators.required, Validators.maxLength(120)]],
        lname: ['', [Validators.required, Validators.maxLength(120)]],
        code: [{ value: '', disabled: true }, [Validators.required, Validators.maxLength(100)]],
        campusId: [null, [Validators.required]]
      })
    });
  }

  ngOnInit() {
    this.employeeId = Number(this.route.snapshot.paramMap.get('id'));
    
    // Load necessary data
    this.store.dispatch(CampusActions.loadCampuses());
    this.store.dispatch(EmployeeManagementActions.loadEmployeeDetails({ id: this.employeeId }));

    this.store.select(selectSelectedEmployee)
      .pipe(takeUntil(this.destroy$))
      .subscribe(employee => {
        if (employee) {
          this.employeeForm.patchValue({
            employee: {
              fname: employee.fname,
              lname: employee.lname,
              code: employee.code,
              campusId: employee.campusId
            }
          });
        }
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSubmit() {
    if (this.employeeForm.valid) {
      const formData = this.employeeForm.getRawValue().employee; // Use getRawValue to get disabled 'code' if necessary, though update might not need it
      
      this.store.dispatch(EmployeeManagementActions.updateEmployee({
        id: this.employeeId,
        employee: {
          fname: formData.fname,
          lname: formData.lname,
          code: formData.code,
          campusId: formData.campusId
        },
        returnUrl: `/human-resource/employees/${this.employeeId}/details`
      }));
    } else {
      this.employeeForm.markAllAsTouched();
    }
  }
}
