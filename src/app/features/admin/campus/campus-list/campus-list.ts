import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { Campus } from '../../../../shared/models/campus.model';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { CampusActions, selectAllCampuses, selectCampusLoading } from '../../../../store';

@Component({
  selector: 'app-campus-list',
  standalone: true,
  imports: [CommonModule, RouterModule, BadgeComponent, ButtonComponent],
  templateUrl: './campus-list.html',
})
export class CampusListComponent implements OnInit {
  private readonly store = inject(Store);
  
  campuses$ = this.store.select(selectAllCampuses);
  loading$ = this.store.select(selectCampusLoading);

  ngOnInit() {
    this.store.dispatch(CampusActions.loadCampuses());
  }

  toggleStatus(campus: Campus) {
    if (campus.id) {
      this.store.dispatch(CampusActions.toggleCampusStatus({ 
        id: campus.id, 
        active: !campus.active 
      }));
    }
  }

}


