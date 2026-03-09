import { createReducer, on } from '@ngrx/store';
import { initialUserState } from './user.state';
import { UserActions } from './user.actions';

export const UserReducer = createReducer(
  initialUserState,
  on(UserActions.loginUser, state => ({ ...state, loading: true, loginError: null })),
  on(UserActions.loginUserSuccess, (state) => ({ ...state, loading: true, loginError: null })),
  on(UserActions.loginUserFailure, (state, { error }) => ({ ...state, loading: false, loginError: error })),

  on(UserActions.loadCurrentUser, state => ({ ...state, loading: true, error: null })),
  on(UserActions.loadCurrentUserSuccess, (state, { user }) => ({ ...state, loading: (user.roles.length === 1 && user.roles[0] === 'ADMIN'), isInitialized: true, user })),
  on(UserActions.loadCurrentUserFailure, (state, { error }) => ({ ...state, loading: false, isInitialized: true, error })),

  on(UserActions.loadEmployee, state => ({ ...state, loading: true, error: null })),
  on(UserActions.loadEmployeeSuccess, (state, { employee }) => ({ ...state, loading: false, employee })),
  on(UserActions.loadEmployeeFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(UserActions.logoutUser, () => ({ 
    ...initialUserState, 
    isInitialized: true,
    user: null, 
    employee: null 
  })),
)
