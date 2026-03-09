import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SafeHtmlPipe } from '../../../../shared/pipe/safe-html.pipe';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';
import { Store } from '@ngrx/store';
import { ResourceManagerActions, selectSelectedRequest, selectResourceManagerLoading, selectResourceManagerError } from '../../../../store';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-request-review',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, BadgeComponent, SafeHtmlPipe],
  templateUrl: './request-review.html',
})
export class RequestReview implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly store = inject(Store);

  request$ = this.store.select(selectSelectedRequest);
  loading$ = this.store.select(selectResourceManagerLoading);
  error$ = this.store.select(selectResourceManagerError);
  actionLoading$ = this.store.select(selectResourceManagerLoading);
  decisionComment: string = '';
  private currentRequestId: number | null = null;

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.currentRequestId = +id;
        this.store.dispatch(ResourceManagerActions.loadRequestDetails({ id: +id }));
      }
    });
  }

  approve() {
    if (this.currentRequestId) {
      this.store.dispatch(ResourceManagerActions.approveRequest({
        id: this.currentRequestId,
        decision: { comment: this.decisionComment }
      }));
    }
  }

  reject() {
    if (this.currentRequestId) {
      this.store.dispatch(ResourceManagerActions.rejectRequest({
        id: this.currentRequestId,
        decision: { comment: this.decisionComment }
      }));
    }
  }
}
