import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { InputFieldComponent } from '../../../../shared/components/form/input/input-field';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { SelectComponent, Option } from '../../../../shared/components/form/select/select';
import { ProjectActions, selectCurrentProject, selectProjectLoading, selectProjectError } from '../../../../store';
import { RichTextEditorComponent } from '../../../../shared/components/form/rich-text-editor/rich-text-editor';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, InputFieldComponent, SelectComponent, ButtonComponent, RichTextEditorComponent],
  templateUrl: './project-form.html',
})
export class ProjectFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);

  projectForm: FormGroup;
  isEditMode = false;
  projectId?: number;
  loading$ = this.store.select(selectProjectLoading);
  error$ = this.store.select(selectProjectError);

  statusOptions: Option[] = [
    { label: 'Planned', value: 'PLANNED' },
    { label: 'Active', value: 'ACTIVE' },
    { label: 'On Hold', value: 'ON_HOLD' },
    { label: 'Completed', value: 'COMPLETED' },
    { label: 'Cancelled', value: 'CANCELLED' }
  ];

  constructor() {
    this.projectForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      startDate: ['', Validators.required],
      endDate: [''],
      businessContext: [''],
      client: [''],
      status: ['PLANNED'] // Only used in edit mode, default to planned to satisfy form
    });
  }

  ngOnInit() {
    this.projectId = this.route.snapshot.params['id'];
    this.isEditMode = !!this.projectId;

    if (this.isEditMode && this.projectId) {
      this.store.dispatch(ProjectActions.loadProjectDetails({ projectId: +this.projectId }));
      this.store.select(selectCurrentProject).subscribe(project => {
        if (project) {
          this.projectForm.patchValue(project);
        }
      });
    }
  }

  onSubmit() {
    if (this.projectForm.valid) {
      if (this.isEditMode && this.projectId) {
        // Exclude fields not in UpdateProjectRequest or handle them
        const { name, description, startDate, endDate, status } = this.projectForm.value;
        this.store.dispatch(ProjectActions.updateProject({ 
          projectId: +this.projectId, 
          request: { name, description, startDate, endDate, status }
        }));
      } else {
        const { name, description, startDate, endDate, businessContext, client } = this.projectForm.value;
        this.store.dispatch(ProjectActions.createProject({ 
          request: { name, description, startDate, endDate, businessContext, client }
        }));
      }
    } else {
      this.projectForm.markAllAsTouched();
    }
  }
}
