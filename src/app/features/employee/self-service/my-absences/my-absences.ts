import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { SelfServiceActions } from '../../../../store/self-service/self-service.actions';
import { 
  selectAbsences, 
  selectAbsencesLoading, 
  selectAbsencesError 
} from '../../../../store/self-service/self-service.selectors';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';

@Component({
  selector: 'app-my-absences',
  standalone: true,
  imports: [CommonModule, BadgeComponent],
  templateUrl: './my-absences.html',
})
export class MyAbsencesComponent implements OnInit {
  private readonly store = inject(Store);

  absences$ = this.store.select(selectAbsences);
  loading$ = this.store.select(selectAbsencesLoading);
  error$ = this.store.select(selectAbsencesError);

  ngOnInit(): void {
    this.store.dispatch(SelfServiceActions.loadAbsences());
  }

  getBadgeColor(approved: boolean): 'success' | 'warning' {
    return approved ? 'success' : 'warning';
  }
}
