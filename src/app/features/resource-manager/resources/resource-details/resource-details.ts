import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';
import { Store } from '@ngrx/store';
import { ResourceManagerActions, selectResourceManagerSelectedEmployee, selectResourceManagerLoading, selectResourceManagerError } from '../../../../store';

@Component({
  selector: 'app-resource-details',
  standalone: true,
  imports: [CommonModule, RouterModule, BadgeComponent],
  templateUrl: './resource-details.html',
})
export class ResourceDetails implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);
  
  employee$ = this.store.select(selectResourceManagerSelectedEmployee);
  loading$ = this.store.select(selectResourceManagerLoading);
  error$ = this.store.select(selectResourceManagerError);
  activeTab: 'skills' | 'engagements' | 'absences' = 'skills';

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.store.dispatch(ResourceManagerActions.loadEmployeeDetails({ id: +id }));
      }
    });
  }

  setActiveTab(tab: 'skills' | 'engagements' | 'absences') {
    this.activeTab = tab;
  }
}
