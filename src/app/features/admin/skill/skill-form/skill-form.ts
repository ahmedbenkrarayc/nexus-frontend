import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { catchError, map, of, switchMap, tap, take } from 'rxjs';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { InputFieldComponent } from '../../../../shared/components/form/input/input-field';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { SkillActions, selectSelectedSkill, selectSkillLoading, selectSkillError } from '../../../../store';

@Component({
  selector: 'app-skill-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, InputFieldComponent, ButtonComponent],
  templateUrl: './skill-form.html',
})
export class SkillFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);

  skillForm: FormGroup;
  isEditMode = false;
  skillId?: number;
  
  loading$ = this.store.select(selectSkillLoading);
  error$ = this.store.select(selectSkillError);

  constructor() {
    this.skillForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(150)]],
      category: ['', [Validators.required, Validators.maxLength(150)]]
    });
  }

  ngOnInit() {
    this.skillId = this.route.snapshot.params['id'];
    this.isEditMode = !!this.skillId;

    if (this.isEditMode && this.skillId) {
      this.store.dispatch(SkillActions.loadSkill({ id: +this.skillId }));
      this.store.select(selectSelectedSkill).subscribe(skill => {
        if (skill) {
          this.skillForm.patchValue(skill);
        }
      });
    }
  }

  onSubmit() {
    if (this.skillForm.valid) {
      if (this.isEditMode && this.skillId) {
        // Find existing skill to preserve 'active' status if not in form
        this.store.select(selectSelectedSkill).pipe(take(1)).subscribe(skill => {
          this.store.dispatch(SkillActions.updateSkill({ 
            id: +this.skillId!, 
            skill: { ...skill, ...this.skillForm.value } 
          }));
        });
      } else {
        this.store.dispatch(SkillActions.createSkill({ 
          skill: { ...this.skillForm.value, active: true } 
        }));
      }
    } else {
      this.skillForm.markAllAsTouched();
    }
  }
}

