import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { BadgeComponent } from '../../../shared/components/ui/badge/badge';
import { ButtonComponent } from '../../../shared/components/ui/button/button';
import { ProjectActions, selectMyProjects, selectProjectLoading } from '../../../store';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterModule, BadgeComponent, ButtonComponent],
  templateUrl: './projects.html',
})
export class Projects implements OnInit {
  private readonly store = inject(Store);
  
  myProjects$ = this.store.select(selectMyProjects);
  loading$ = this.store.select(selectProjectLoading);

  ngOnInit() {
    this.store.dispatch(ProjectActions.loadMyProjects({ page: 0, size: 50 }));
  }
}
