import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { InputFieldComponent } from '../../../../shared/components/form/input/input-field';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { SelectComponent, Option } from '../../../../shared/components/form/select/select';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';
import { StaffingActions, selectCandidateMatches, selectStaffingLoading, selectStaffingError } from '../../../../store';

@Component({
  selector: 'app-candidate-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, InputFieldComponent, SelectComponent, ButtonComponent, BadgeComponent],
  templateUrl: './candidate-search.html',
})
export class CandidateSearchComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);

  searchForm: FormGroup;
  projectId?: number;
  
  matches$ = this.store.select(selectCandidateMatches);
  loading$ = this.store.select(selectStaffingLoading);
  error$ = this.store.select(selectStaffingError);

  engagementOptions: Option[] = [
    { label: 'Full Time', value: 'FULL_TIME' },
    { label: 'Part Time', value: 'PART_TIME' },
    { label: 'Consultant', value: 'CONSULTANT' }
  ];

  constructor() {
    this.searchForm = this.fb.group({
      requiredSkills: ['', Validators.required], // Comma-separated string for simplicity
      niceToHaveSkills: [''],
      engagementLevel: ['FULL_TIME', Validators.required],
      requestedStartDate: ['', Validators.required],
      requestedEndDate: ['', Validators.required],
    });
  }

  ngOnInit() {
    this.projectId = this.route.snapshot.params['id'];
  }

  onSubmit() {
    if (this.searchForm.valid && this.projectId) {
      const formValue = this.searchForm.value;
      
      const requiredSkills = formValue.requiredSkills.split(',').map((s: string) => s.trim()).filter(Boolean);
      const niceToHaveSkills = formValue.niceToHaveSkills ? formValue.niceToHaveSkills.split(',').map((s: string) => s.trim()).filter(Boolean) : [];

      this.store.dispatch(StaffingActions.searchCandidates({ 
        projectId: +this.projectId,
        request: {
          projectId: +this.projectId,
          requiredSkills,
          niceToHaveSkills,
          engagementLevel: formValue.engagementLevel,
          requestedStartDate: formValue.requestedStartDate,
          requestedEndDate: formValue.requestedEndDate,
          maxResults: 20
        }
      }));
    } else {
      this.searchForm.markAllAsTouched();
    }
  }
}
