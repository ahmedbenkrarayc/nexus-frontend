import { createFeatureSelector, createSelector } from '@ngrx/store';
import { StaffingState } from './staffing.state';

export const selectStaffingState = createFeatureSelector<StaffingState>('staffing');

export const selectProjectTeam = createSelector(
  selectStaffingState,
  (state) => state.projectTeam
);

export const selectAllocationRequests = createSelector(
  selectStaffingState,
  (state) => state.allocationRequests
);

export const selectCandidateMatches = createSelector(
  selectStaffingState,
  (state) => state.candidateMatches
);

export const selectStaffingLoading = createSelector(
  selectStaffingState,
  (state) => state.loading
);

export const selectStaffingError = createSelector(
  selectStaffingState,
  (state) => state.error
);
