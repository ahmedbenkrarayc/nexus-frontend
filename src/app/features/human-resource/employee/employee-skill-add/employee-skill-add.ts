import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subject, takeUntil } from 'rxjs';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { SearchableSelectComponent, SearchOption } from '../../../../shared/components/form/searchable-select/searchable-select';
import { EmployeeSkillService } from '../../../../core/services/employee-skill.service';
import { SkillActions } from '../../../../store/skill/skill.actions';
import { selectActiveSkills } from '../../../../store/skill/skill.selectors';
import { EmployeeManagementActions } from '../../../../store/employee-management/employee-management.actions';
import { selectEmployeeLoading, selectEmployeeError } from '../../../../store/employee-management/employee-management.selectors';

@Component({
  selector: 'app-employee-skill-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, ButtonComponent, SearchableSelectComponent, AsyncPipe],
  templateUrl: './employee-skill-add.html',
})
export class EmployeeSkillAdd implements OnInit, OnDestroy {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);
  private readonly employeeSkillService = inject(EmployeeSkillService);
  private readonly destroy$ = new Subject<void>();

  skillForm: FormGroup;
  loading$ = this.store.select(selectEmployeeLoading);
  error$ = this.store.select(selectEmployeeError);
  employeeId = '';

  skillOptions: SearchOption[] = [];
  
  levelOptions: SearchOption[] = [
    { value: 'BEGINNER', label: 'Beginner' },
    { value: 'INTERMEDIATE', label: 'Intermediate' },
    { value: 'ADVANCED', label: 'Advanced' },
    { value: 'EXPERT', label: 'Expert' }
  ];

  constructor() {
    this.employeeId = this.route.snapshot.paramMap.get('id') || '1';
    
    this.skillForm = this.fb.group({
      skillId: [null, [Validators.required]],
      level: [null, [Validators.required]]
    });
  }

  ngOnInit() {
    this.store.dispatch(SkillActions.loadActiveSkills());
    this.store.select(selectActiveSkills).pipe(takeUntil(this.destroy$)).subscribe(skills => {
      this.skillOptions = skills.map(skill => ({
        value: skill.id,
        label: skill.name
      }));
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSubmit() {
    if (this.skillForm.valid) {
      const { skillId, level } = this.skillForm.value;
      
      this.store.dispatch(EmployeeManagementActions.addSkillsToEmployee({
         employeeId: +this.employeeId,
         request: { skills: [{ skillId, level }] }
      }));
    } else {
      this.skillForm.markAllAsTouched();
    }
  }
}
