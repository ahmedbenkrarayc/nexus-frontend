import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProjectState } from './project.state';

export const selectProjectState = createFeatureSelector<ProjectState>('project');

export const selectMyProjects = createSelector(
  selectProjectState,
  (state) => state.myProjects
);

export const selectCurrentProject = createSelector(
  selectProjectState,
  (state) => state.currentProject
);

export const selectProjectLoading = createSelector(
  selectProjectState,
  (state) => state.loading
);

export const selectProjectError = createSelector(
  selectProjectState,
  (state) => state.error
);
