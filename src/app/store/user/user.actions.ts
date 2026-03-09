import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { LoginRequest } from '../../shared/models/user/auth-request.model';
import { User } from '../../shared/models/user/user.model';
import { Employee } from '../../shared/models/employee/employee.model';

export const UserActions = createActionGroup({
  source: 'User',
  events: {
    'Login User': props<{ loginRequest: LoginRequest }>(),
    'Login User Success': emptyProps(),
    'Login User Failure': props<{ error: string | null }>(),

    'Load Current User': emptyProps(),
    'Load Current User Success': props<{ user: User }>(),
    'Load Current User Failure': props<{ error: string | null }>(),

    'Load Employee': props<{ userId: number }>(),
    'Load Employee Success': props<{ employee: Employee }>(),
    'Load Employee Failure': props<{ error: string | null }>(),

    'Logout User': emptyProps(),
    'Logout User Success': emptyProps(),
    'Logout User Failure': props<{ error: string | null }>(),
  }
});
