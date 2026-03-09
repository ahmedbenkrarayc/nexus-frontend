import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ResourceManagerState } from './resource-manager.state';

export const selectResourceManagerState = createFeatureSelector<ResourceManagerState>('resourceManager');

export const selectManagedEmployees = createSelector(
  selectResourceManagerState,
  (state) => state.employees
);

export const selectResourceManagerSelectedEmployee = createSelector(
  selectResourceManagerState,
  (state) => state.selectedEmployee
);

export const selectPendingRequests = createSelector(
  selectResourceManagerState,
  (state) => state.pendingRequests
);

export const selectSelectedRequest = createSelector(
  selectResourceManagerState,
  (state) => state.selectedRequest
);

export const selectResourceManagerLoading = createSelector(
  selectResourceManagerState,
  (state) => state.loading
);

export const selectResourceManagerError = createSelector(
  selectResourceManagerState,
  (state) => state.error
);
