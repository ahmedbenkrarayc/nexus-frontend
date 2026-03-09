import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';
import { StaffingActions, selectAllocationRequests, selectStaffingLoading } from '../../../../store';

@Component({
  selector: 'app-allocation-request-list',
  standalone: true,
  imports: [CommonModule, RouterModule, BadgeComponent],
  templateUrl: './allocation-request-list.html',
})
export class AllocationRequestListComponent implements OnInit {
  private readonly store = inject(Store);
  
  requests$ = this.store.select(selectAllocationRequests);
  loading$ = this.store.select(selectStaffingLoading);

  ngOnInit() {
    this.store.dispatch(StaffingActions.loadAllocationRequests({})); // Load all requests for this PM
  }
}
