import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { InputFieldComponent } from '../../../../shared/components/form/input/input-field';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { SelectComponent, Option } from '../../../../shared/components/form/select/select';
import { StaffingActions, selectStaffingLoading, selectStaffingError } from '../../../../store';
import { EmployeeService } from '../../../../core/services/employee.service';
import { Employee } from '../../../../shared/models/employee/employee.model';

@Component({
  selector: 'app-allocation-request-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, InputFieldComponent, SelectComponent, ButtonComponent],
  templateUrl: './allocation-request-create.html',
})
export class AllocationRequestCreateComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);

  requestForm: FormGroup;
  projectId?: number;
  selectedEmployee: Employee | null = null;
  
  private readonly employeeService = inject(EmployeeService);
  loading$ = this.store.select(selectStaffingLoading);
  error$ = this.store.select(selectStaffingError);

  engagementOptions: Option[] = [
    { label: 'Full Time', value: 'FULL_TIME' },
    { label: 'Part Time', value: 'PART_TIME' },
    { label: 'Consultant', value: 'CONSULTANT' }
  ];

  constructor() {
    this.requestForm = this.fb.group({
      requiredRole: ['', Validators.required],
      requiredSkill: ['', Validators.required],
      engagementLevel: ['FULL_TIME', Validators.required],
      startDate: ['', Validators.required],
      endDate: [''],
      comment: [''],
      specificEmployeeId: ['']
    });
  }

  ngOnInit() {
    this.projectId = this.route.snapshot.params['id'];
    this.route.queryParams.subscribe(params => {
      if (params['candidateId']) {
        const candidateId = +params['candidateId'];
        this.requestForm.patchValue({ specificEmployeeId: candidateId });
        
        // Fetch employee details to display name
        this.employeeService.getEmployeeDetails(candidateId).subscribe(employee => {
          this.selectedEmployee = employee;
        });

        // Pre-fill from search context if available
        if (params['requiredSkills']) {
          // Take the first skill or just put the whole string
          this.requestForm.patchValue({ requiredSkill: params['requiredSkills'] });
        }
        if (params['engagementLevel']) {
          this.requestForm.patchValue({ engagementLevel: params['engagementLevel'] });
        }
        if (params['startDate']) {
          this.requestForm.patchValue({ startDate: params['startDate'] });
        }
        if (params['endDate']) {
          this.requestForm.patchValue({ endDate: params['endDate'] });
        }
      }
    });
  }

  onSubmit() {
    if (this.requestForm.valid && this.projectId) {
      const formValue = this.requestForm.value;
      
      this.store.dispatch(StaffingActions.createAllocationRequest({ 
        request: {
          projectId: +this.projectId,
          requiredRole: formValue.requiredRole,
          requiredSkill: formValue.requiredSkill,
          engagementLevel: formValue.engagementLevel,
          startDate: formValue.startDate,
          endDate: formValue.endDate || undefined,
          comment: formValue.comment || undefined,
          specificEmployeeId: formValue.specificEmployeeId ? +formValue.specificEmployeeId : undefined
        }
      }));
    } else {
      this.requestForm.markAllAsTouched();
    }
  }
}
