import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { StaffingActions, selectAllocationRequests, selectStaffingLoading } from '../../../../store';
import { map } from 'rxjs';

@Component({
  selector: 'app-allocation-request-details',
  standalone: true,
  imports: [CommonModule, RouterModule, BadgeComponent, ButtonComponent],
  templateUrl: './allocation-request-details.html',
})
export class AllocationRequestDetailsComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly route = inject(ActivatedRoute);

  requestId?: number;
  
  loading$ = this.store.select(selectStaffingLoading);
  
  // Directly derive the request from the list of all requests
  request$ = this.store.select(selectAllocationRequests).pipe(
    map(requests => requests.find(r => r.id === this.requestId) || null)
  );

  ngOnInit() {
    this.requestId = +this.route.snapshot.params['id'];
    
    // Dispatch load all if we don't have it (e.g. direct page navigation)
    this.store.dispatch(StaffingActions.loadAllocationRequests({}));
  }
}
