import { createReducer, on } from '@ngrx/store';
import { initialEmployeeManagementState } from './employee-management.state';
import { EmployeeManagementActions } from './employee-management.actions';

export const EmployeeManagementReducer = createReducer(
  initialEmployeeManagementState,
  on(EmployeeManagementActions.loadEmployees, (state, { search, role, page, size }) => ({ 
    ...state, 
    loading: true, 
    error: null,
    searchQuery: search ?? state.searchQuery,
    activeRole: role ?? state.activeRole,
    currentPage: page ?? state.currentPage,
    pageSize: size ?? state.pageSize
  })),
  on(EmployeeManagementActions.loadEmployeesSuccess, (state, { employees, totalElements, totalPages, page, size, search, role }) => ({ 
    ...state, 
    loading: false, 
    employees, 
    totalElements,
    totalPages,
    currentPage: page,
    pageSize: size,
    searchQuery: search,
    activeRole: role ?? ''
  })),
  on(EmployeeManagementActions.loadEmployeesFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(EmployeeManagementActions.loadEmployeeDetails, state => ({ ...state, loading: true, error: null })),
  on(EmployeeManagementActions.loadEmployeeDetailsSuccess, (state, { employee }) => ({ ...state, loading: false, selectedEmployee: employee })),
  on(EmployeeManagementActions.loadEmployeeDetailsFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(EmployeeManagementActions.createEmployee, state => ({ ...state, loading: true, error: null })),
  on(EmployeeManagementActions.createEmployeeSuccess, (state, { employee }) => ({ ...state, loading: false, employees: [...state.employees, employee] })),
  on(EmployeeManagementActions.createEmployeeFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(EmployeeManagementActions.updateEmployee, state => ({ ...state, loading: true, error: null })),
  on(EmployeeManagementActions.updateEmployeeSuccess, (state, { employee }) => ({
    ...state,
    loading: false,
    employees: state.employees.map(e => e.id === employee.id ? employee : e),
    selectedEmployee: state.selectedEmployee?.id === employee.id ? employee : state.selectedEmployee
  })),
  on(EmployeeManagementActions.updateEmployeeFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(EmployeeManagementActions.loadEmployeeSkillsSuccess, (state, { skills }) => ({ ...state, employeeSkills: skills })),

  on(EmployeeManagementActions.addSkillsToEmployee, state => ({ ...state, loading: true, error: null })),
  on(EmployeeManagementActions.addSkillsToEmployeeSuccess, (state, { skills }) => ({ 
    ...state, 
    loading: false, 
    employeeSkills: skills 
  })),
  on(EmployeeManagementActions.addSkillsToEmployeeFailure, (state, { error }) => ({ ...state, loading: false, error })),
  on(EmployeeManagementActions.updateEmployeeSkillLevelSuccess, (state, { skill }) => ({
    ...state,
    employeeSkills: state.employeeSkills.map(s => s.id === skill.id ? skill : s)
  })),
  on(EmployeeManagementActions.removeSkillFromEmployeeSuccess, (state, { employeeSkillId }) => ({
    ...state,
    employeeSkills: state.employeeSkills.filter(s => s.id !== employeeSkillId)
  })),
  on(EmployeeManagementActions.removeEmployeeSuccess, (state, { id }) => ({
    ...state,
    employees: state.employees.filter(e => e.id !== id),
    selectedEmployee: state.selectedEmployee?.id === id ? null : state.selectedEmployee
  }))
);

