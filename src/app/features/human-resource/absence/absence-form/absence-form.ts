import { Component, inject, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subject, takeUntil, debounceTime, distinctUntilChanged } from 'rxjs';
import { AbsenceActions } from '../../../../store/absence/absence.actions';
import { selectAbsenceLoading, selectSelectedAbsence } from '../../../../store/absence/absence.selectors';
import { EmployeeService } from '../../../../core/services/employee.service';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { SearchableSelectComponent, SearchOption } from '../../../../shared/components/form/searchable-select/searchable-select';

@Component({
  selector: 'app-absence-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, ButtonComponent, SearchableSelectComponent, AsyncPipe],
  templateUrl: './absence-form.html',
})
export class AbsenceForm implements OnInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);
  private readonly employeeService = inject(EmployeeService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroy$ = new Subject<void>();

  absenceForm: FormGroup;
  loading$ = this.store.select(selectAbsenceLoading);
  isEditMode = false;
  absenceId: number | null = null;

  employeeOptions: SearchOption[] = [];
  employeeLoading = true;
  private readonly searchEmployeeSubject = new Subject<string>();
  typeOptions: SearchOption[] = [
    { value: 'Vacation', label: 'Vacation' },
    { value: 'Sick Leave', label: 'Sick Leave' },
    { value: 'Maternity/Paternity Leave', label: 'Maternity/Paternity Leave' },
    { value: 'Bereavement Leave', label: 'Bereavement Leave' },
    { value: 'Marriage Leave', label: 'Marriage Leave' },
    { value: 'Unpaid Leave', label: 'Unpaid Leave' },
    { value: 'Compensatory Leave', label: 'Compensatory Leave' },
    { value: 'Other', label: 'Other' }
  ];

  constructor() {
    this.absenceForm = this.fb.group({
      employeeId: [null, [Validators.required]],
      type: [null, [Validators.required]],
      customType: [''],
      start: ['', [Validators.required]],
      end: ['', [Validators.required]],
      approved: [false],
      comment: ['', [Validators.maxLength(500)]]
    });
  }

  ngOnInit() {
    // Load employees directly via service to avoid shared NgRx store race conditions
    this.loadEmployees();

    this.searchEmployeeSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(query => {
      this.loadEmployees(query);
    });

    // Handle dynamic validation for customType
    this.absenceForm.get('type')?.valueChanges.pipe(takeUntil(this.destroy$)).subscribe(value => {
      const customTypeControl = this.absenceForm.get('customType');
      if (value === 'Other') {
        customTypeControl?.setValidators([Validators.required]);
      } else {
        customTypeControl?.clearValidators();
      }
      customTypeControl?.updateValueAndValidity();
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.absenceId = +id;
      this.store.dispatch(AbsenceActions.loadAbsenceDetails({ id: this.absenceId }));

      this.store.select(selectSelectedAbsence).pipe(takeUntil(this.destroy$)).subscribe(absence => {
        if (absence) {
          const isStandardType = this.typeOptions.some(opt => opt.value === absence.type && opt.value !== 'Other');
          
          this.absenceForm.patchValue({
            employeeId: absence.employeeId,
            type: isStandardType ? absence.type : 'Other',
            customType: isStandardType ? '' : absence.type,
            start: absence.start?.toString().split('T')[0] ?? '',
            end: absence.end?.toString().split('T')[0] ?? '',
            approved: absence.approved,
            comment: absence.comment
          });
        }
      });
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadEmployees(search: string = '') {
    this.employeeLoading = true;
    this.employeeService.listEmployeesPage(search, 'EMPLOYEE', 0, 50)
      .pipe(takeUntil(this.destroy$))
      .subscribe(response => {
        this.employeeOptions = (response.content || []).map((emp: any) => ({
          value: emp.id,
          label: `${emp.fname} ${emp.lname} - ${emp.code}`
        }));
        this.employeeLoading = false;
        this.cdr.detectChanges();
      }, () => {
        this.employeeLoading = false;
        this.cdr.detectChanges();
      });
  }

  onSearch(query: string) {
    this.searchEmployeeSubject.next(query);
  }

  onSubmit() {
    if (this.absenceForm.valid) {
      const formValue = { ...this.absenceForm.value };
      
      // If "Other" is selected, use the customType value for the type field
      if (formValue.type === 'Other') {
        formValue.type = formValue.customType;
      }
      
      // Remove customType from the final request as it's not expected by the backend
      delete formValue.customType;

      if (this.isEditMode && this.absenceId) {
        const { employeeId, ...updateFields } = formValue;
        this.store.dispatch(AbsenceActions.updateAbsence({
          id: this.absenceId,
          request: updateFields
        }));
      } else {
        this.store.dispatch(AbsenceActions.createAbsence({
          request: formValue
        }));
      }
    } else {
      this.absenceForm.markAllAsTouched();
    }
  }
}
