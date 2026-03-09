import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AbsenceState } from './absence.state';

export const selectAbsenceState = createFeatureSelector<AbsenceState>('absence');

export const selectAllAbsences = createSelector(
  selectAbsenceState,
  (state: AbsenceState) => state.absences
);

export const selectAbsenceLoading = createSelector(
  selectAbsenceState,
  (state: AbsenceState) => state.loading
);

export const selectAbsenceError = createSelector(
  selectAbsenceState,
  (state: AbsenceState) => state.error
);

export const selectSelectedAbsence = createSelector(
  selectAbsenceState,
  (state: AbsenceState) => state.selectedAbsence
);

export const selectAbsencePagination = createSelector(
  selectAbsenceState,
  (state: AbsenceState) => ({
    totalElements: state.totalElements,
    totalPages: state.totalPages,
    currentPage: state.currentPage,
    pageSize: state.pageSize,
    searchQuery: state.searchQuery
  })
);
