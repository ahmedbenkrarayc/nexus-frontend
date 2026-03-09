import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { combineLatest, map, startWith } from 'rxjs';
import { SelfServiceActions } from '../../../../store/self-service/self-service.actions';
import { 
  selectRequests, 
  selectRequestsLoading, 
  selectRequestsError 
} from '../../../../store/self-service/self-service.selectors';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';


@Component({
  selector: 'app-my-requests',
  standalone: true,
  imports: [CommonModule, RouterModule, BadgeComponent, ReactiveFormsModule],
  templateUrl: './my-requests.html',
})
export class MyRequestsComponent implements OnInit {
  private readonly store = inject(Store);

  searchControl = new FormControl('', { nonNullable: true });

  requests$ = this.store.select(selectRequests);
  loading$ = this.store.select(selectRequestsLoading);
  error$ = this.store.select(selectRequestsError);

  filteredRequests$ = combineLatest([
    this.requests$,
    this.searchControl.valueChanges.pipe(startWith('')),
  ]).pipe(
    map(([requests, searchTerm]) => {
      if (!requests) return [];
      const term = searchTerm.toLowerCase().trim();
      if (!term) return requests;

      return requests.filter(
        (r) =>
          r.projectName.toLowerCase().includes(term) ||
          r.requestedRole?.toLowerCase().includes(term) ||
          r.requesterName?.toLowerCase().includes(term)
      );
    })
  );

  ngOnInit(): void {
    this.store.dispatch(SelfServiceActions.loadRequests());
  }

  getBadgeColor(status: string): 'success' | 'info' | 'warning' | 'error' | 'light' {
    switch (status) {
      case 'APPROVED': return 'success';
      case 'PENDING': return 'warning';
      case 'REJECTED': return 'error';
      default: return 'light';
    }
  }
}
