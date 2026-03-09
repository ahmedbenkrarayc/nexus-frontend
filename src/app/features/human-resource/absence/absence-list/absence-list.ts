import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, AsyncPipe, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { AbsenceActions } from '../../../../store/absence/absence.actions';
import { selectAllAbsences, selectAbsencePagination, selectAbsenceLoading } from '../../../../store/absence/absence.selectors';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';

@Component({
  selector: 'app-absence-list',
  standalone: true,
  imports: [RouterModule, BadgeComponent, ButtonComponent, AsyncPipe, DatePipe],
  templateUrl: './absence-list.html',
})
export class AbsenceList implements OnInit {
  private readonly store = inject(Store);
  protected readonly Math = Math;
  searchQuery = '';

  absences$ = this.store.select(selectAllAbsences);
  pagination$ = this.store.select(selectAbsencePagination);
  loading$ = this.store.select(selectAbsenceLoading);

  ngOnInit() {
    this.store.dispatch(AbsenceActions.loadAllAbsences({ page: 0, size: 10 }));
  }

  onSearch(event: Event) {
    const search = (event.target as HTMLInputElement).value;
    this.store.dispatch(AbsenceActions.loadAllAbsences({ search, page: 0 }));
  }

  onPageChange(page: number) {
    this.store.dispatch(AbsenceActions.loadAllAbsences({ page }));
  }

  onDelete(id: number) {
    if (confirm('Are you sure you want to delete this absence record?')) {
      this.store.dispatch(AbsenceActions.deleteAbsence({ id }));
    }
  }

  getPages(totalPages: number): number[] {
    return Array.from({ length: totalPages }, (_, i) => i);
  }
}
