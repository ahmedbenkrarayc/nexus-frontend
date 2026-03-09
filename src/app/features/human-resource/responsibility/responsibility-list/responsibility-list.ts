import { Component, inject, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { Subject, takeUntil, debounceTime, distinctUntilChanged } from 'rxjs';
import { ResponsibilityActions } from '../../../../store/responsibility/responsibility.actions';
import { selectEmployeesUnderRM, selectResponsibilityLoading } from '../../../../store/responsibility/responsibility.selectors';
import { EmployeeService } from '../../../../core/services/employee.service';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { SearchableSelectComponent, SearchOption } from '../../../../shared/components/form/searchable-select/searchable-select';

@Component({
  selector: 'app-responsibility-list',
  standalone: true,
  imports: [AsyncPipe, DatePipe, RouterModule, ButtonComponent, SearchableSelectComponent],
  templateUrl: './responsibility-list.html',
})
export class ResponsibilityList implements OnInit, OnDestroy {
  private readonly store = inject(Store);
  private readonly employeeService = inject(EmployeeService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroy$ = new Subject<void>();

  employeesUnderRM$ = this.store.select(selectEmployeesUnderRM);
  loading$ = this.store.select(selectResponsibilityLoading);
  
  resourceManagerOptions: SearchOption[] = [];
  rmLoading = true;
  selectedRMId: number | null = null;
  private readonly searchRMSubject = new Subject<string>();

  ngOnInit() {
    // Load resource managers directly via service to avoid shared store race conditions
    this.loadResourceManagers();

    this.searchRMSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(query => {
      this.loadResourceManagers(query);
    });
  }

  private loadResourceManagers(search: string = '') {
    this.rmLoading = true;
    this.employeeService.listEmployeesPage(search, 'RESOURCE_MANAGER', 0, 50)
      .pipe(takeUntil(this.destroy$))
      .subscribe(response => {
        this.resourceManagerOptions = (response.content || []).map((emp: any) => ({
          value: emp.id,
          label: `${emp.fname} ${emp.lname} - ${emp.code}`
        }));
        this.rmLoading = false;
        this.cdr.detectChanges();
      }, () => {
        this.rmLoading = false;
        this.cdr.detectChanges();
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onRMChange(resourceManagerId: any) {
    const id = Number(resourceManagerId);
    this.selectedRMId = id;
    if (id) {
      this.store.dispatch(ResponsibilityActions.loadEmployeesUnderRM({ resourceManagerId: id }));
    }
  }

  onSearch(query: string) {
    this.searchRMSubject.next(query);
  }
}

