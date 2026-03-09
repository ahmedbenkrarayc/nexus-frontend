import { User } from '../../shared/models/user/user.model';
import { Employee } from '../../shared/models/employee/employee.model';

export interface UserState {
  user: User | null;
  employee: Employee | null;
  isInitialized: boolean;
  loading: boolean;
  error: string | null;
  loginError: string | null;
}

export const initialUserState: UserState = {
  user: null,
  employee: null,
  isInitialized: false,
  loading: false,
  error: null,
  loginError: null
};
