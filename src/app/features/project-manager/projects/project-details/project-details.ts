import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { 
  ProjectActions, 
  StaffingActions,
  selectCurrentProject, 
  selectProjectLoading,
  selectProjectTeam,
  selectAllocationRequests,
  selectStaffingLoading 
} from '../../../../store';

@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [CommonModule, RouterModule, BadgeComponent, ButtonComponent],
  templateUrl: './project-details.html',
})
export class ProjectDetailsComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly route = inject(ActivatedRoute);

  project$ = this.store.select(selectCurrentProject);
  projectLoading$ = this.store.select(selectProjectLoading);
  
  team$ = this.store.select(selectProjectTeam);
  requests$ = this.store.select(selectAllocationRequests);
  staffingLoading$ = this.store.select(selectStaffingLoading);

  projectId?: number;

  ngOnInit() {
    this.projectId = this.route.snapshot.params['id'];
    if (this.projectId) {
      this.store.dispatch(ProjectActions.loadProjectDetails({ projectId: +this.projectId }));
      this.store.dispatch(StaffingActions.loadProjectTeam({ projectId: +this.projectId }));
      this.store.dispatch(StaffingActions.loadAllocationRequests({ projectId: +this.projectId }));
    }
  }
}
