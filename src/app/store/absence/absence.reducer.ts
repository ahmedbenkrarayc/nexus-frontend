import { createReducer, on } from '@ngrx/store';
import { initialAbsenceState } from './absence.state';
import { AbsenceActions } from './absence.actions';

export const AbsenceReducer = createReducer(
  initialAbsenceState,
  on(AbsenceActions.loadAllAbsences, (state, { search, page, size }) => ({
    ...state,
    loading: true,
    error: null,
    searchQuery: search ?? state.searchQuery,
    currentPage: page ?? state.currentPage,
    pageSize: size ?? state.pageSize
  })),
  on(AbsenceActions.loadAllAbsencesSuccess, (state, { absences, totalElements, totalPages, page, size, search }) => ({
    ...state,
    loading: false,
    absences,
    totalElements,
    totalPages,
    currentPage: page,
    pageSize: size,
    searchQuery: search
  })),
  on(AbsenceActions.loadAllAbsencesFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(AbsenceActions.loadEmployeeAbsences, (state, { page, size }) => ({
    ...state,
    loading: true,
    error: null,
    currentPage: page ?? state.currentPage,
    pageSize: size ?? state.pageSize
  })),
  on(AbsenceActions.loadEmployeeAbsencesSuccess, (state, { absences, totalElements, totalPages, page, size }) => ({
    ...state,
    loading: false,
    absences,
    totalElements,
    totalPages,
    currentPage: page,
    pageSize: size
  })),
  on(AbsenceActions.loadEmployeeAbsencesFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(AbsenceActions.loadAbsenceDetails, state => ({ ...state, loading: true, error: null })),
  on(AbsenceActions.loadAbsenceDetailsSuccess, (state, { absence }) => ({ ...state, loading: false, selectedAbsence: absence })),
  on(AbsenceActions.loadAbsenceDetailsFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(AbsenceActions.createAbsence, state => ({ ...state, loading: true, error: null })),
  on(AbsenceActions.createAbsenceSuccess, (state, { absence }) => ({ ...state, loading: false, absences: [absence, ...state.absences] })),
  on(AbsenceActions.createAbsenceFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(AbsenceActions.updateAbsence, state => ({ ...state, loading: true, error: null })),
  on(AbsenceActions.updateAbsenceSuccess, (state, { absence }) => ({
    ...state,
    loading: false,
    absences: state.absences.map(a => a.id === absence.id ? absence : a),
    selectedAbsence: state.selectedAbsence?.id === absence.id ? absence : state.selectedAbsence
  })),
  on(AbsenceActions.updateAbsenceFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(AbsenceActions.deleteAbsence, state => ({ ...state, loading: true, error: null })),
  on(AbsenceActions.deleteAbsenceSuccess, (state, { id }) => ({
    ...state,
    loading: false,
    absences: state.absences.filter(a => a.id !== id),
    selectedAbsence: state.selectedAbsence?.id === id ? null : state.selectedAbsence
  })),
  on(AbsenceActions.deleteAbsenceFailure, (state, { error }) => ({ ...state, loading: false, error }))
);
