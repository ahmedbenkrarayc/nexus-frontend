import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { SelfServiceActions } from '../../../../store/self-service/self-service.actions';
import { 
  selectProjectDetails, 
  selectProjectDetailsLoading, 
  selectProjectDetailsError 
} from '../../../../store/self-service/self-service.selectors';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';


@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [CommonModule, RouterModule, BadgeComponent],
  templateUrl: './project-details.html',
})
export class ProjectDetailsComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly route = inject(ActivatedRoute);

  project$ = this.store.select(selectProjectDetails);
  loading$ = this.store.select(selectProjectDetailsLoading);
  error$ = this.store.select(selectProjectDetailsError);

  ngOnInit(): void {
    const projectId = this.route.snapshot.params['id'];
    if (projectId) {
      this.store.dispatch(SelfServiceActions.loadProjectDetails({ projectId: +projectId }));
    }
  }

  getEngagementBadgeColor(status: string): 'success' | 'info' | 'warning' | 'error' | 'light' {
    switch (status) {
      case 'ONGOING': return 'success';
      case 'PLANNED': return 'info';
      case 'ENDED': return 'light';
      case 'CANCELLED': return 'error';
      default: return 'light';
    }
  }

  getProjectBadgeColor(status: string): 'success' | 'info' | 'warning' | 'error' | 'light' {
    switch (status) {
      case 'ACTIVE': return 'success';
      case 'PLANNED': return 'info';
      case 'COMPLETED': return 'light';
      case 'CANCELLED': return 'error';
      default: return 'light';
    }
  }
}
