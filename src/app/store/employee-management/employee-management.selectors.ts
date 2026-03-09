import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EmployeeManagementState } from './employee-management.state';

export const selectEmployeeManagementState = createFeatureSelector<EmployeeManagementState>('employeeManagement');

export const selectAllEmployees = createSelector(
  selectEmployeeManagementState,
  state => state.employees
);

export const selectTotalEmployees = createSelector(
  selectEmployeeManagementState,
  state => state.totalElements
);

export const selectSelectedEmployee = createSelector(
  selectEmployeeManagementState,
  state => state.selectedEmployee
);

export const selectEmployeeSkills = createSelector(
  selectEmployeeManagementState,
  state => state.employeeSkills
);

export const selectEmployeeTotalPages = createSelector(
  selectEmployeeManagementState,
  state => state.totalPages
);

export const selectEmployeeCurrentPage = createSelector(
  selectEmployeeManagementState,
  state => state.currentPage
);

export const selectEmployeePageSize = createSelector(
  selectEmployeeManagementState,
  state => state.pageSize
);

export const selectEmployeeSearchQuery = createSelector(
  selectEmployeeManagementState,
  state => state.searchQuery
);

export const selectActiveRole = createSelector(
  selectEmployeeManagementState,
  state => state.activeRole
);

export const selectEmployeeLoading = createSelector(
  selectEmployeeManagementState,
  state => state.loading
);

export const selectEmployeeError = createSelector(
  selectEmployeeManagementState,
  state => state.error
);

export const selectEmployeePagination = createSelector(
  selectEmployeeManagementState,
  state => ({
    totalElements: state.totalElements,
    totalPages: state.totalPages,
    currentPage: state.currentPage,
    pageSize: state.pageSize,
    searchQuery: state.searchQuery,
    activeRole: state.activeRole
  })
);
