import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ResponsibilityState } from './responsibility.state';

export const selectResponsibilityState = createFeatureSelector<ResponsibilityState>('responsibility');

export const selectCurrentResponsibility = createSelector(
  selectResponsibilityState,
  (state: ResponsibilityState) => state.currentResponsibility
);

export const selectEmployeesUnderRM = createSelector(
  selectResponsibilityState,
  (state: ResponsibilityState) => state.employeesUnderRM
);

export const selectResponsibilityLoading = createSelector(
  selectResponsibilityState,
  (state: ResponsibilityState) => state.loading
);

export const selectResponsibilityError = createSelector(
  selectResponsibilityState,
  (state: ResponsibilityState) => state.error
);
