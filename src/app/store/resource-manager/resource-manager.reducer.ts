import { createReducer, on } from '@ngrx/store';
import { initialState } from './resource-manager.state';
import { ResourceManagerActions } from './resource-manager.actions';

export const resourceManagerReducer = createReducer(
  initialState,
  on(ResourceManagerActions.loadManagedEmployees, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ResourceManagerActions.loadManagedEmployeesSuccess, (state, { employees }) => ({
    ...state,
    employees,
    loading: false
  })),
  on(ResourceManagerActions.loadManagedEmployeesFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(ResourceManagerActions.loadEmployeeDetails, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ResourceManagerActions.loadEmployeeDetailsSuccess, (state, { details }) => ({
    ...state,
    selectedEmployee: details,
    loading: false
  })),
  on(ResourceManagerActions.loadEmployeeDetailsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(ResourceManagerActions.loadPendingRequests, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ResourceManagerActions.loadPendingRequestsSuccess, (state, { requests }) => ({
    ...state,
    pendingRequests: requests,
    loading: false
  })),
  on(ResourceManagerActions.loadPendingRequestsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(ResourceManagerActions.loadRequestDetails, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ResourceManagerActions.loadRequestDetailsSuccess, (state, { details }) => ({
    ...state,
    selectedRequest: details,
    loading: false
  })),
  on(ResourceManagerActions.loadRequestDetailsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(ResourceManagerActions.approveRequest, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ResourceManagerActions.approveRequestSuccess, (state, { id }) => ({
    ...state,
    pendingRequests: state.pendingRequests.filter(r => r.requestId !== id),
    loading: false
  })),
  on(ResourceManagerActions.approveRequestFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(ResourceManagerActions.rejectRequest, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(ResourceManagerActions.rejectRequestSuccess, (state, { id }) => ({
    ...state,
    pendingRequests: state.pendingRequests.filter(r => r.requestId !== id),
    loading: false
  })),
  on(ResourceManagerActions.rejectRequestFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(ResourceManagerActions.clearError, (state) => ({
    ...state,
    error: null
  }))
);
