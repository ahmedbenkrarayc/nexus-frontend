import { ProjectStatus } from './project.model';
import { AllocationRequestTrackingStatus } from './staffing.model';

export type EngagementStatus = 'PLANNED' | 'ONGOING' | 'ENDED' | 'CANCELLED';

export interface EmployeeEngagementResponse {
  engagementId: number;
  projectId: number;
  projectName: string;
  projectCampus: string;
  roleOnProject: string;
  engagementLevel: string;
  startDate: string;
  endDate: string | null;
  status: EngagementStatus;
}

export interface EmployeeProjectDetailsResponse {
  id: number;
  name: string;
  description: string;
  ownerCampus: string;
  startDate: string;
  endDate: string | null;
  status: ProjectStatus;
  myEngagement: EmployeeEngagementResponse;
}

export interface EmployeeAllocationRequestResponse {
  requestId: number;
  projectId: number;
  projectName: string;
  projectCampus: string;
  requestedRole: string;
  requestedEngagementLevel: string;
  requestedStartDate: string;
  requestedEndDate: string | null;
  status: AllocationRequestTrackingStatus;
  requesterName: string;
  comment: string;
}

export interface EmployeeSkillResponse {
  id: number;
  skillId: number;
  skillName: string;
  skillCategory: string;
  level: string;
  lastUpdatedAt: string;
}

export interface AbsenseResponse {
  id: number;
  employeeId: number;
  employeeName: string;
  type: string;
  start: string;
  end: string;
  approved: boolean;
  comment: string;
  createdAt: string;
  updatedAt: string;
}
