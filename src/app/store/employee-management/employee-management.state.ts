import { Employee } from '../../shared/models/employee/employee.model';
import { EmployeeSkillResponse } from '../../core/services/employee-skill.service';

export interface EmployeeManagementState {
  employees: Employee[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  searchQuery: string;
  activeRole: string;
  selectedEmployee: Employee | null;
  employeeSkills: EmployeeSkillResponse[];
  loading: boolean;
  error: string | null;
}

export const initialEmployeeManagementState: EmployeeManagementState = {
  employees: [],
  totalElements: 0,
  totalPages: 0,
  currentPage: 0,
  pageSize: 20,
  searchQuery: '',
  activeRole: '',
  selectedEmployee: null,
  employeeSkills: [],
  loading: false,
  error: null
};
