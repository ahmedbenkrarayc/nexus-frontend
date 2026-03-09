export interface Responsibility {
  responsibilityId: number;
  employeeId: number;
  employeeCode: string;
  employeeFirstName: string;
  employeeLastName: string;
  resourceManagerId: number;
  resourceManagerCode: string;
  resourceManagerFirstName: string;
  resourceManagerLastName: string;
  type: string;
  startDate: string;
  endDate?: string;
  active: boolean;
}

export interface EmployeeUnderRM {
  responsibilityId: number;
  employeeId: number;
  employeeCode: string;
  employeeFirstName: string;
  employeeLastName: string;
  employeeEmail: string;
  campusId: number;
  assignedAt: string;
}

export interface AssignRMRequest {
  resourceManagerId: number;
}

export interface ChangeRMRequest {
  newResourceManagerId: number;
}
