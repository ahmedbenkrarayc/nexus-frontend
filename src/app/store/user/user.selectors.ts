import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UserState } from './user.state';

export const selectUserState = createFeatureSelector<UserState>('user');

export const selectUser = createSelector(
  selectUserState,
  (state) => state.user
);

export const selectEmployee = createSelector(
  selectUserState,
  (state) => state.employee
);

export const selectAuthLoading = createSelector(
  selectUserState,
  (state) => state.loading
);

export const selectAuthError = createSelector(
  selectUserState,
  (state) => state.error
);

export const selectLoginError = createSelector(
  selectUserState,
  (state) => state.loginError
);

export const selectIsAuthenticated = createSelector(
  selectUserState,
  (state) => !!state.user
);

export const selectIsInitialized = createSelector(
  selectUserState,
  (state) => state.isInitialized
);
