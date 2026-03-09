import { Responsibility, EmployeeUnderRM } from '../../shared/models/responsibility.model';

export interface ResponsibilityState {
  currentResponsibility: Responsibility | null;
  employeesUnderRM: EmployeeUnderRM[];
  loading: boolean;
  error: string | null;
}

export const initialResponsibilityState: ResponsibilityState = {
  currentResponsibility: null,
  employeesUnderRM: [],
  loading: false,
  error: null,
};
