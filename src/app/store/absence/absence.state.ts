import { Absence } from '../../shared/models/absence.model';

export interface AbsenceState {
  absences: Absence[];
  selectedAbsence: Absence | null;
  loading: boolean;
  error: string | null;
  totalElements: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  searchQuery?: string;
}

export const initialAbsenceState: AbsenceState = {
  absences: [],
  selectedAbsence: null,
  loading: false,
  error: null,
  totalElements: 0,
  totalPages: 0,
  currentPage: 0,
  pageSize: 20,
};
