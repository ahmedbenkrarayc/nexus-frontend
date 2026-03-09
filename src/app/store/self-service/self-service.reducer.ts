import { createReducer, on } from '@ngrx/store';
import { initialSelfServiceState, SelfServiceState } from './self-service.state';
import { SelfServiceActions } from './self-service.actions';

export const selfServiceReducer = createReducer(
  initialSelfServiceState,

  // Engagements
  on(SelfServiceActions.loadEngagements, (state) => ({
    ...state,
    engagements: { ...state.engagements, loading: true, error: null }
  })),
  on(SelfServiceActions.loadEngagementsSuccess, (state, { engagements }) => ({
    ...state,
    engagements: { data: engagements, loading: false, error: null }
  })),
  on(SelfServiceActions.loadEngagementsFailure, (state, { error }) => ({
    ...state,
    engagements: { ...state.engagements, loading: false, error }
  })),

  // Project Details
  on(SelfServiceActions.loadProjectDetails, (state) => ({
    ...state,
    projectDetails: { ...state.projectDetails, loading: true, error: null }
  })),
  on(SelfServiceActions.loadProjectDetailsSuccess, (state, { project }) => ({
    ...state,
    projectDetails: { data: project, loading: false, error: null }
  })),
  on(SelfServiceActions.loadProjectDetailsFailure, (state, { error }) => ({
    ...state,
    projectDetails: { ...state.projectDetails, loading: false, error }
  })),

  // Requests
  on(SelfServiceActions.loadRequests, (state) => ({
    ...state,
    requests: { ...state.requests, loading: true, error: null }
  })),
  on(SelfServiceActions.loadRequestsSuccess, (state, { requests }) => ({
    ...state,
    requests: { data: requests, loading: false, error: null }
  })),
  on(SelfServiceActions.loadRequestsFailure, (state, { error }) => ({
    ...state,
    requests: { ...state.requests, loading: false, error }
  })),

  // Request Details
  on(SelfServiceActions.loadRequestDetails, (state) => ({
    ...state,
    requestDetails: { ...state.requestDetails, loading: true, error: null }
  })),
  on(SelfServiceActions.loadRequestDetailsSuccess, (state, { request }) => ({
    ...state,
    requestDetails: { data: request, loading: false, error: null }
  })),
  on(SelfServiceActions.loadRequestDetailsFailure, (state, { error }) => ({
    ...state,
    requestDetails: { ...state.requestDetails, loading: false, error }
  })),

  // Skills
  on(SelfServiceActions.loadSkills, (state) => ({
    ...state,
    skills: { ...state.skills, loading: true, error: null }
  })),
  on(SelfServiceActions.loadSkillsSuccess, (state, { skills }) => ({
    ...state,
    skills: { data: skills, loading: false, error: null }
  })),
  on(SelfServiceActions.loadSkillsFailure, (state, { error }) => ({
    ...state,
    skills: { ...state.skills, loading: false, error }
  })),

  // Absences
  on(SelfServiceActions.loadAbsences, (state) => ({
    ...state,
    absences: { ...state.absences, loading: true, error: null }
  })),
  on(SelfServiceActions.loadAbsencesSuccess, (state, { absences }) => ({
    ...state,
    absences: { data: absences, loading: false, error: null }
  })),
  on(SelfServiceActions.loadAbsencesFailure, (state, { error }) => ({
    ...state,
    absences: { ...state.absences, loading: false, error }
  }))
);
