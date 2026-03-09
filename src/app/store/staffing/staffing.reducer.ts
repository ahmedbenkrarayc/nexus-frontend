import { createReducer, on } from '@ngrx/store';
import { initialStaffingState } from './staffing.state';
import { StaffingActions } from './staffing.actions';

export const StaffingReducer = createReducer(
  initialStaffingState,
  
  on(StaffingActions.loadProjectTeam, state => ({ ...state, loading: true, error: null })),
  on(StaffingActions.loadProjectTeamSuccess, (state, { team }) => ({ ...state, loading: false, projectTeam: team })),
  on(StaffingActions.loadProjectTeamFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(StaffingActions.loadAllocationRequests, state => ({ ...state, loading: true, error: null })),
  on(StaffingActions.loadAllocationRequestsSuccess, (state, { requests }) => ({ ...state, loading: false, allocationRequests: requests })),
  on(StaffingActions.loadAllocationRequestsFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(StaffingActions.createAllocationRequest, state => ({ ...state, loading: true, error: null })),
  on(StaffingActions.createAllocationRequestSuccess, (state, { allocationRequest }) => ({ 
    ...state, 
    loading: false, 
    allocationRequests: [...state.allocationRequests, allocationRequest] 
  })),
  on(StaffingActions.createAllocationRequestFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(StaffingActions.searchCandidates, state => ({ ...state, loading: true, error: null })),
  on(StaffingActions.searchCandidatesSuccess, (state, { matches }) => ({ ...state, loading: false, candidateMatches: matches })),
  on(StaffingActions.searchCandidatesFailure, (state, { error }) => ({ ...state, loading: false, error }))
);
