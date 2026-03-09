import { createFeatureSelector, createSelector } from '@ngrx/store';
import { SelfServiceState } from './self-service.state';

export const selectSelfServiceState = createFeatureSelector<SelfServiceState>('selfService');

// Engagements
export const selectEngagements = createSelector(
  selectSelfServiceState,
  (state) => state.engagements.data
);
export const selectEngagementsLoading = createSelector(
  selectSelfServiceState,
  (state) => state.engagements.loading
);
export const selectEngagementsError = createSelector(
  selectSelfServiceState,
  (state) => state.engagements.error
);

// Project Details
export const selectProjectDetails = createSelector(
  selectSelfServiceState,
  (state) => state.projectDetails.data
);
export const selectProjectDetailsLoading = createSelector(
  selectSelfServiceState,
  (state) => state.projectDetails.loading
);
export const selectProjectDetailsError = createSelector(
  selectSelfServiceState,
  (state) => state.projectDetails.error
);

// Requests
export const selectRequests = createSelector(
  selectSelfServiceState,
  (state) => state.requests.data
);
export const selectRequestsLoading = createSelector(
  selectSelfServiceState,
  (state) => state.requests.loading
);
export const selectRequestsError = createSelector(
  selectSelfServiceState,
  (state) => state.requests.error
);

// Request Details
export const selectRequestDetails = createSelector(
  selectSelfServiceState,
  (state) => state.requestDetails.data
);
export const selectRequestDetailsLoading = createSelector(
  selectSelfServiceState,
  (state) => state.requestDetails.loading
);
export const selectRequestDetailsError = createSelector(
  selectSelfServiceState,
  (state) => state.requestDetails.error
);

// Skills
export const selectSkills = createSelector(
  selectSelfServiceState,
  (state) => state.skills.data
);
export const selectSkillsLoading = createSelector(
  selectSelfServiceState,
  (state) => state.skills.loading
);
export const selectSkillsError = createSelector(
  selectSelfServiceState,
  (state) => state.skills.error
);

// Absences
export const selectAbsences = createSelector(
  selectSelfServiceState,
  (state) => state.absences.data
);
export const selectAbsencesLoading = createSelector(
  selectSelfServiceState,
  (state) => state.absences.loading
);
export const selectAbsencesError = createSelector(
  selectSelfServiceState,
  (state) => state.absences.error
);
