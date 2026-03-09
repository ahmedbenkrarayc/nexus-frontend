import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CampusState } from './campus.state';

export const selectCampusState = createFeatureSelector<CampusState>('campus');

export const selectAllCampuses = createSelector(
  selectCampusState,
  state => state.campuses
);

export const selectSelectedCampus = createSelector(
  selectCampusState,
  state => state.selectedCampus
);

export const selectCampusLoading = createSelector(
  selectCampusState,
  state => state.loading
);

export const selectCampusError = createSelector(
  selectCampusState,
  state => state.error
);
