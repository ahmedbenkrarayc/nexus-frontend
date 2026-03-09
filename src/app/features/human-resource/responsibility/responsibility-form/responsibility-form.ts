import { Component, inject, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subject, takeUntil, debounceTime, distinctUntilChanged } from 'rxjs';
import { ResponsibilityActions } from '../../../../store/responsibility/responsibility.actions';
import { selectResponsibilityLoading, selectCurrentResponsibility, selectResponsibilityError } from '../../../../store/responsibility/responsibility.selectors';
import { EmployeeService } from '../../../../core/services/employee.service';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { SearchableSelectComponent, SearchOption } from '../../../../shared/components/form/searchable-select/searchable-select';

@Component({
  selector: 'app-responsibility-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, ButtonComponent, SearchableSelectComponent],
  templateUrl: './responsibility-form.html',
})
export class ResponsibilityForm implements OnInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);
  private readonly employeeService = inject(EmployeeService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroy$ = new Subject<void>();
  private readonly searchEmployeeSubject = new Subject<string>();
  private readonly searchRMSubject = new Subject<string>();

  respForm: FormGroup;
  loading$ = this.store.select(selectResponsibilityLoading);
  error$ = this.store.select(selectResponsibilityError);
  isEditMode = false;
  employeeIdFromQuery: number | null = null;

  employeeOptions: SearchOption[] = [];
  rmOptions: SearchOption[] = [];
  employeeLoading = true;
  rmLoading = true;
  typeOptions: SearchOption[] = [
    { value: 'RESOURCE_MANAGER', label: 'Primary RM' },
    { value: 'TECHNICAL_LEAD', label: 'Technical Lead' },
    { value: 'MENTOR', label: 'Mentor' }
  ];

  constructor() {
    this.respForm = this.fb.group({
      employeeId: [null, [Validators.required]],
      resourceManagerId: [null, [Validators.required]],
      type: [null, [Validators.required]],
      startDate: ['', [Validators.required]],
      endDate: [''],
      active: [true]
    });
  }

  ngOnInit() {
    // Load employees and resource managers independently via direct service calls
    this.loadEmployeesByRole('EMPLOYEE');
    this.loadEmployeesByRole('RESOURCE_MANAGER');

    // Check for employeeId in query params (if coming from employee details)
    this.route.queryParams.pipe(takeUntil(this.destroy$)).subscribe(params => {
      if (params['empId']) {
        this.employeeIdFromQuery = +params['empId'];
        this.respForm.patchValue({ employeeId: this.employeeIdFromQuery });
        this.store.dispatch(ResponsibilityActions.loadCurrentRMResponsibility({ employeeId: this.employeeIdFromQuery }));
      }
    });

    this.searchEmployeeSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(query => {
      this.loadEmployeesByRole('EMPLOYEE', query);
    });

    this.searchRMSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(query => {
      this.loadEmployeesByRole('RESOURCE_MANAGER', query);
    });

    this.store.select(selectCurrentResponsibility).pipe(takeUntil(this.destroy$)).subscribe(resp => {
      if (resp && this.employeeIdFromQuery === resp.employeeId) {
        this.isEditMode = true;
        this.respForm.patchValue({
          resourceManagerId: resp.resourceManagerId,
          type: resp.type,
          startDate: resp.startDate?.split('T')[0] || '',
          endDate: resp.endDate?.split('T')[0] || '',
          active: resp.active
        });
      }
    });
  }

  private loadEmployeesByRole(role: string, search: string = '', page: number = 0, size: number = 50) {
    if (role === 'RESOURCE_MANAGER') this.rmLoading = true;
    else this.employeeLoading = true;

    this.employeeService.listEmployeesPage(search, role, page, size)
      .pipe(takeUntil(this.destroy$))
      .subscribe(response => {
        const options: SearchOption[] = (response.content || []).map((emp: any) => ({
          value: emp.id,
          label: `${emp.fname} ${emp.lname} - ${emp.code}`
        }));
        if (role === 'RESOURCE_MANAGER') {
          this.rmOptions = options;
          this.rmLoading = false;
        } else {
          this.employeeOptions = options;
          this.employeeLoading = false;
        }
        this.cdr.detectChanges();
      }, () => {
        if (role === 'RESOURCE_MANAGER') this.rmLoading = false;
        else this.employeeLoading = false;
        this.cdr.detectChanges();
      });
  }

  onSearchEmployee(query: string) {
    this.searchEmployeeSubject.next(query);
  }

  onSearchRM(query: string) {
    this.searchRMSubject.next(query);
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSubmit() {
    if (this.respForm.valid) {
      const { employeeId, resourceManagerId } = this.respForm.value;
      
      if (this.isEditMode) {
        this.store.dispatch(ResponsibilityActions.changeResourceManager({ 
          employeeId, 
          request: { newResourceManagerId: resourceManagerId }
        }));
      } else {
        this.store.dispatch(ResponsibilityActions.assignResourceManager({ 
          employeeId, 
          request: { resourceManagerId }
        }));
      }
    } else {
      this.respForm.markAllAsTouched();
    }
  }
}
