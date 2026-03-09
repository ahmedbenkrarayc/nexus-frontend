import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { CampusActions, selectSelectedCampus } from '../../../../store';

@Component({
  selector: 'app-campus-details',
  standalone: true,
  imports: [CommonModule, RouterModule, BadgeComponent, ButtonComponent],
  templateUrl: './campus-details.html',
})
export class CampusDetailsComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly route = inject(ActivatedRoute);

  campus$ = this.store.select(selectSelectedCampus);

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.store.dispatch(CampusActions.loadCampus({ id: +id }));
    }
  }
}

