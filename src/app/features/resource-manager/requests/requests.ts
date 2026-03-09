import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BadgeComponent } from '../../../shared/components/ui/badge/badge';
import { Store } from '@ngrx/store';
import { ResourceManagerActions, selectPendingRequests, selectResourceManagerLoading, selectResourceManagerError } from '../../../store';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-requests',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, BadgeComponent],
  templateUrl: './requests.html',
})
export class Requests implements OnInit {
  private readonly store = inject(Store);

  requests$ = this.store.select(selectPendingRequests);
  loading$ = this.store.select(selectResourceManagerLoading);
  error$ = this.store.select(selectResourceManagerError);

  ngOnInit() {
    this.store.dispatch(ResourceManagerActions.loadPendingRequests());
  }
}
