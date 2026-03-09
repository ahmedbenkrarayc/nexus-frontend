import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { BehaviorSubject, combineLatest, map, startWith } from 'rxjs';
import { SelfServiceActions } from '../../../../store/self-service/self-service.actions';
import { 
  selectEngagements, 
  selectEngagementsLoading, 
  selectEngagementsError 
} from '../../../../store/self-service/self-service.selectors';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';


@Component({
  selector: 'app-my-projects',
  standalone: true,
  imports: [CommonModule, RouterModule, BadgeComponent, ReactiveFormsModule],
  templateUrl: './my-projects.html',
})
export class MyProjectsComponent implements OnInit {
  private readonly store = inject(Store);
  
  searchControl = new FormControl('', { nonNullable: true });

  engagements$ = this.store.select(selectEngagements);
  loading$ = this.store.select(selectEngagementsLoading);
  error$ = this.store.select(selectEngagementsError);

  filteredEngagements$ = combineLatest([
    this.engagements$,
    this.searchControl.valueChanges.pipe(startWith('')),
  ]).pipe(
    map(([engagements, searchTerm]) => {
      if (!engagements) return [];
      const term = searchTerm.toLowerCase().trim();
      if (!term) return engagements;

      return engagements.filter(
        (e) =>
          e.projectName.toLowerCase().includes(term) ||
          e.projectCampus?.toLowerCase().includes(term) ||
          e.roleOnProject?.toLowerCase().includes(term)
      );
    })
  );

  ngOnInit(): void {
    this.store.dispatch(SelfServiceActions.loadEngagements());
  }

  getBadgeColor(status: string): 'success' | 'info' | 'warning' | 'error' | 'light' {
    switch (status) {
      case 'ONGOING': return 'success';
      case 'PLANNED': return 'info';
      case 'ENDED': return 'light';
      case 'CANCELLED': return 'error';
      default: return 'light';
    }
  }
}
