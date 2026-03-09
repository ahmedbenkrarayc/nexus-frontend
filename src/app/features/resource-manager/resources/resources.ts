import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ResourceManagerEmployeeListItem } from '../../../shared/models/resource-manager.model';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';
import { ResourceManagerActions, selectManagedEmployees, selectResourceManagerLoading, selectResourceManagerError } from '../../../store';

@Component({
  selector: 'app-resources',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './resources.html',
})
export class Resources implements OnInit {
  private readonly store = inject(Store);
  
  employees$ = this.store.select(selectManagedEmployees);
  loading$ = this.store.select(selectResourceManagerLoading);
  error$ = this.store.select(selectResourceManagerError);

  ngOnInit() {
    this.store.dispatch(ResourceManagerActions.loadManagedEmployees());
  }
}
