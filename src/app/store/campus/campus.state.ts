import { Campus } from '../../shared/models/campus.model';

export interface CampusState {
  campuses: Campus[];
  selectedCampus: Campus | null;
  loading: boolean;
  error: string | null;
}

export const initialCampusState: CampusState = {
  campuses: [],
  selectedCampus: null,
  loading: false,
  error: null
};
