import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { 
  EmployeeManagementActions, 
  selectAllEmployees, 
  selectEmployeeLoading, 
  CampusActions, 
  selectAllCampuses,
  selectEmployeeTotalPages,
  selectEmployeeCurrentPage,
  selectTotalEmployees,
  selectEmployeeSearchQuery
} from '../../../../store';
import { map, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { combineLatest, Subject } from 'rxjs';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent],
  templateUrl: './employee-list.html',
})
export class EmployeeListComponent implements OnInit, OnDestroy {
  private readonly store = inject(Store);
  private readonly destroy$ = new Subject<void>();
  private readonly searchSubject = new Subject<string>();

  employees$ = this.store.select(selectAllEmployees);
  loading$ = this.store.select(selectEmployeeLoading);
  campuses$ = this.store.select(selectAllCampuses);
  totalPages$ = this.store.select(selectEmployeeTotalPages);
  currentPage$ = this.store.select(selectEmployeeCurrentPage);
  totalEmployees$ = this.store.select(selectTotalEmployees);
  searchQuery$ = this.store.select(selectEmployeeSearchQuery);

  paginationMetadata$ = combineLatest([
    this.currentPage$,
    this.totalPages$,
    this.totalEmployees$
  ]).pipe(
    map(([current, totalPages, totalElements]) => {
      const pageSize = 20;
      const currentPage = current || 0;
      const total = totalElements || 0;
      const pages = totalPages || 0;
      
      return {
        currentPage,
        totalPages: pages,
        totalElements: total,
        startIndex: currentPage * pageSize + 1,
        endIndex: Math.min((currentPage + 1) * pageSize, total),
        isFirstPage: currentPage === 0,
        isLastPage: currentPage >= pages - 1,
        pages: this.getPages(pages, currentPage)
      };
    })
  );

  employeesWithCampus$ = combineLatest([this.employees$, this.campuses$]).pipe(
    map(([employees, campuses]) => {
      return employees.map(emp => ({
        ...emp,
        campusName: campuses.find(c => c.id === emp.campusId)?.name || 'Unknown'
      }));
    })
  );

  ngOnInit() {
    this.store.dispatch(EmployeeManagementActions.loadEmployees({ page: 0, size: 20 }));
    this.store.dispatch(CampusActions.loadCampuses());

    this.searchSubject.pipe(
      debounceTime(400),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(query => {
      this.store.dispatch(EmployeeManagementActions.loadEmployees({ search: query, page: 0 }));
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSearch(event: Event) {
    const query = (event.target as HTMLInputElement).value;
    this.searchSubject.next(query);
  }

  onPageChange(page: number) {
    this.store.dispatch(EmployeeManagementActions.loadEmployees({ page }));
  }

  getPages(total: number | null, current: number | null): number[] {
    if (!total) return [];
    const pages: number[] = [];
    for (let i = 0; i < total; i++) {
      if (i < 2 || i > total - 3 || (i >= (current || 0) - 1 && i <= (current || 0) + 1)) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== -1) {
        pages.push(-1); // ellipsis
      }
    }
    return pages;
  }

  deleteEmployee(id: number) {
    if (id && confirm('Are you sure you want to delete this employee?')) {
      this.store.dispatch(EmployeeManagementActions.removeEmployee({ id }));
    }
  }
}


