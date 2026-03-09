export interface ResourceManagerEmployeeListItem {
  employeeId: number;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  campusId: number;
}

export interface ResourceManagerEmployeeSkill {
  skillId: number;
  skillName: string;
  skillCategory: string;
  level: string;
  lastUpdatedAt: string;
}

export interface ResourceManagerEmployeeAbsence {
  absenceId: number;
  type: string;
  start: string;
  end: string;
  approved: boolean;
  comment: string;
}

export interface ResourceManagerEmployeeEngagement {
  engagementId: number;
  allocationRequestId: number;
  projectId: number;
  projectName: string;
  roleOnProject: string;
  engagementLevel: string;
  startDate: string;
  endDate: string;
  status: string;
}

export interface ResourceManagerEmployeeDetails {
  employeeId: number;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  campusId: number;
  skills: ResourceManagerEmployeeSkill[];
  absences: ResourceManagerEmployeeAbsence[];
  engagements: ResourceManagerEmployeeEngagement[];
}

export interface ResourceManagerAllocationRequestListItem {
  requestId: number;
  projectId: number;
  projectName: string;
  projectManagerEmployeeId: number;
  projectManagerFirstName: string;
  projectManagerLastName: string;
  employeeId: number;
  employeeFirstName: string;
  employeeLastName: string;
  requiredRole: string;
  engagementLevel: string;
  requestedStartDate: string;
  requestedEndDate: string;
  createdAt: string;
  status: string;
}

export interface ResourceManagerRequestConflict {
  hasAbsenceConflict: boolean;
  overlappingEngagementCount: number;
  hasEngagementLevelConflict: boolean;
  overlappingEngagementLoad: number;
  requestedEngagementLoad: number;
  availableForRequestedPeriod: boolean;
  explanations: string[];
}

export interface ResourceManagerAllocationRequestDetails {
  requestId: number;
  projectId: number;
  projectName: string;
  projectDescription: string;
  /** Campus (owner) of the project requesting this allocation */
  projectCampusName: string | null;
  projectManagerEmployeeId: number;
  projectManagerFirstName: string;
  projectManagerLastName: string;
  employeeId: number;
  employeeCode: string;
  employeeFirstName: string;
  employeeLastName: string;
  employeeEmail: string;
  employeeCampusId: number;
  requiredRole: string;
  requiredSkill: string;
  engagementLevel: string;
  requestedStartDate: string;
  requestedEndDate: string;
  comment: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  overlappingEngagements: ResourceManagerEmployeeEngagement[];
  overlappingAbsences: ResourceManagerEmployeeAbsence[];
  conflict: ResourceManagerRequestConflict;
}

export interface ReviewAllocationRequestDecision {
  comment?: string;
}
