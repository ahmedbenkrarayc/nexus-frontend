import { createReducer, on } from '@ngrx/store';
import { initialResponsibilityState } from './responsibility.state';
import { ResponsibilityActions } from './responsibility.actions';

export const ResponsibilityReducer = createReducer(
  initialResponsibilityState,
  on(ResponsibilityActions.assignResourceManager, state => ({ ...state, loading: true, error: null })),
  on(ResponsibilityActions.assignResourceManagerSuccess, (state, { responsibility }) => ({ 
    ...state, 
    loading: false, 
    currentResponsibility: responsibility 
  })),
  on(ResponsibilityActions.assignResourceManagerFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(ResponsibilityActions.changeResourceManager, state => ({ ...state, loading: true, error: null })),
  on(ResponsibilityActions.changeResourceManagerSuccess, (state, { responsibility }) => ({ 
    ...state, 
    loading: false, 
    currentResponsibility: responsibility 
  })),
  on(ResponsibilityActions.changeResourceManagerFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(ResponsibilityActions.loadCurrentRMResponsibility, state => ({ ...state, loading: true, error: null })),
  on(ResponsibilityActions.loadCurrentRMResponsibilitySuccess, (state, { responsibility }) => ({ 
    ...state, 
    loading: false, 
    currentResponsibility: responsibility 
  })),
  on(ResponsibilityActions.loadCurrentRMResponsibilityFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(ResponsibilityActions.loadEmployeesUnderRM, state => ({ ...state, loading: true, error: null })),
  on(ResponsibilityActions.loadEmployeesUnderRMSuccess, (state, { employees }) => ({ 
    ...state, 
    loading: false, 
    employeesUnderRM: employees 
  })),
  on(ResponsibilityActions.loadEmployeesUnderRMFailure, (state, { error }) => ({ ...state, loading: false, error })),
);
