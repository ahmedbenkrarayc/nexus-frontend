import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { SelfServiceActions } from '../../../../store/self-service/self-service.actions';
import { 
  selectRequestDetails, 
  selectRequestDetailsLoading, 
  selectRequestDetailsError 
} from '../../../../store/self-service/self-service.selectors';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';


@Component({
  selector: 'app-request-details',
  standalone: true,
  imports: [CommonModule, RouterModule, BadgeComponent],
  templateUrl: './request-details.html',
})
export class RequestDetailsComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly route = inject(ActivatedRoute);

  request$ = this.store.select(selectRequestDetails);
  loading$ = this.store.select(selectRequestDetailsLoading);
  error$ = this.store.select(selectRequestDetailsError);

  ngOnInit(): void {
    const requestId = this.route.snapshot.params['id'];
    if (requestId) {
      this.store.dispatch(SelfServiceActions.loadRequestDetails({ requestId: +requestId }));
    }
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
