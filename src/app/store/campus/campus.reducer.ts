import { createReducer, on } from '@ngrx/store';
import { initialCampusState } from './campus.state';
import { CampusActions } from './campus.actions';

export const CampusReducer = createReducer(
  initialCampusState,
  on(CampusActions.loadCampuses, state => ({ ...state, loading: true, error: null })),
  on(CampusActions.loadCampusesSuccess, (state, { campuses }) => ({ ...state, loading: false, campuses })),
  on(CampusActions.loadCampusesFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(CampusActions.loadCampus, state => ({ ...state, loading: true, error: null })),
  on(CampusActions.loadCampusSuccess, (state, { campus }) => ({ ...state, loading: false, selectedCampus: campus })),
  on(CampusActions.loadCampusFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(CampusActions.createCampusSuccess, (state, { campus }) => ({ ...state, campuses: [...state.campuses, campus] })),
  on(CampusActions.updateCampusSuccess, (state, { campus }) => ({
    ...state,
    campuses: state.campuses.map(c => c.id === campus.id ? campus : c),
    selectedCampus: state.selectedCampus?.id === campus.id ? campus : state.selectedCampus
  })),
  on(CampusActions.toggleCampusStatusSuccess, (state, { campus }) => ({
    ...state,
    campuses: state.campuses.map(c => c.id === campus.id ? campus : c),
    selectedCampus: state.selectedCampus?.id === campus.id ? campus : state.selectedCampus
  })),
  on(CampusActions.removeCampusSuccess, (state, { id }) => ({
    ...state,
    campuses: state.campuses.filter(c => c.id !== id),
    selectedCampus: state.selectedCampus?.id === id ? null : state.selectedCampus
  }))
);

