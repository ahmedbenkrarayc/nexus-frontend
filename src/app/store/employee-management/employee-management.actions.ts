import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Employee } from '../../shared/models/employee/employee.model';
import { EmployeeSkillResponse } from '../../core/services/employee-skill.service';

export const EmployeeManagementActions = createActionGroup({
  source: 'Employee Management',
  events: {
    'Load Employees': props<{ search?: string; role?: string; page?: number; size?: number }>(),
    'Load Employees Success': props<{ 
      employees: Employee[]; 
      totalElements: number;
      totalPages: number;
      page: number;
      size: number;
      search: string;
      role?: string;
    }>(),
    'Load Employees Failure': props<{ error: string }>(),

    'Load Employee Details': props<{ id: number }>(),
    'Load Employee Details Success': props<{ employee: Employee }>(),
    'Load Employee Details Failure': props<{ error: string }>(),

    'Create Employee': props<{ employee: any; returnUrl?: string }>(),
    'Create Employee Success': props<{ employee: Employee; returnUrl?: string }>(),
    'Create Employee Failure': props<{ error: string }>(),

    'Update Employee': props<{ id: number; employee: Partial<Employee>; returnUrl?: string }>(),
    'Update Employee Success': props<{ employee: Employee; returnUrl?: string }>(),
    'Update Employee Failure': props<{ error: string }>(),

    'Load Employee Skills': props<{ employeeId: number }>(),
    'Load Employee Skills Success': props<{ skills: EmployeeSkillResponse[] }>(),
    'Load Employee Skills Failure': props<{ error: string }>(),

    'Add Skills To Employee': props<{ employeeId: number; request: { skills: { skillId: number; level: string }[] } }>(),
    'Add Skills To Employee Success': props<{ employeeId: number; skills: EmployeeSkillResponse[] }>(),
    'Add Skills To Employee Failure': props<{ error: string }>(),

    'Update Employee Skill Level': props<{ employeeId: number; employeeSkillId: number; level: string }>(),
    'Update Employee Skill Level Success': props<{ skill: EmployeeSkillResponse }>(),
    'Update Employee Skill Level Failure': props<{ error: string }>(),

    'Remove Skill From Employee': props<{ employeeId: number; employeeSkillId: number }>(),
    'Remove Skill From Employee Success': props<{ employeeSkillId: number }>(),
    'Remove Skill From Employee Failure': props<{ error: string }>(),

    'Remove Employee': props<{ id: number }>(),
    'Remove Employee Success': props<{ id: number }>(),
    'Remove Employee Failure': props<{ error: string }>(),
  }
});

