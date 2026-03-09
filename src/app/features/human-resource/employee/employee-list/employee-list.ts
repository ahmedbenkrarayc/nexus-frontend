import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, combineLatest } from 'rxjs';
import { EmployeeManagementActions } from '../../../../store/employee-management/employee-management.actions';
import { selectAllEmployees, selectEmployeePagination, selectEmployeeLoading } from '../../../../store/employee-management/employee-management.selectors';
import { CampusActions } from '../../../../store/campus/campus.actions';
import { selectAllCampuses } from '../../../../store/campus/campus.selectors';
import { Campus } from '../../../../shared/models/campus.model';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [RouterModule, AsyncPipe],
  templateUrl: './employee-list.html',
})
export class EmployeeList implements OnInit {
  private readonly store = inject(Store);
  protected readonly Math = Math;
  searchQuery = '';

  private campuses$ = this.store.select(selectAllCampuses);

  employees$ = combineLatest([
    this.store.select(selectAllEmployees),
    this.campuses$
  ]).pipe(
    map(([employees, campuses]) =>
      employees.map(emp => ({
        ...emp,
        campusName: campuses.find((c: Campus) => c.id === emp.campusId)?.name ?? `Campus ${emp.campusId}`
      }))
    )
  );

  pagination$ = this.store.select(selectEmployeePagination);
  loading$ = this.store.select(selectEmployeeLoading);

  ngOnInit() {
    this.store.dispatch(CampusActions.loadCampuses());
    this.store.dispatch(EmployeeManagementActions.loadEmployees({ page: 0, size: 10 }));
  }

  onSearch(event: Event) {
    const search = (event.target as HTMLInputElement).value;
    this.store.dispatch(EmployeeManagementActions.loadEmployees({ search, page: 0 }));
  }

  onPageChange(page: number) {
    this.store.dispatch(EmployeeManagementActions.loadEmployees({ page }));
  }

  getPages(totalPages: number): number[] {
    return Array.from({ length: totalPages }, (_, i) => i);
  }
}
