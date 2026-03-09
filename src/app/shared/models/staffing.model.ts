export enum AllocationRequestTrackingStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum LocationPriorityCategory {
  SAME_CAMPUS = 'SAME_CAMPUS',
  SAME_COUNTRY = 'SAME_COUNTRY',
  CROSS_BORDER = 'CROSS_BORDER'
}

export interface CreateAllocationRequest {
  projectId: number;
  requiredRole: string;
  requiredSkill: string;
  engagementLevel: string;
  startDate: string;
  endDate?: string;
  comment?: string;
  specificEmployeeId?: number;
}

export interface AllocationRequestResponse {
  id: number;
  projectId: number;
  createdByEmployeeId: number;
  requiredRole: string;
  requiredSkill: string;
  engagementLevel: string;
  startDate: string;
  endDate: string;
  comment: string;
  specificEmployeeId: number;
  status: AllocationRequestTrackingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface SearchCandidatesRequest {
  projectId: number;
  requiredSkills: string[];
  niceToHaveSkills?: string[];
  minimumSkillLevels?: { [key: string]: string };
  engagementLevel: string;
  requestedStartDate: string;
  requestedEndDate: string;
  maxResults?: number;
}

export interface CandidateMatchResponse {
  employeeId: number;
  firstName: string;
  lastName: string;
  campusName: string;
  country: string;
  available: boolean;
  availableForRequestedPeriod: boolean;
  matchPercentage: number;
  locationPriorityCategory: LocationPriorityCategory;
  matchedRequiredSkills: string[];
  missingRequiredSkills: string[];
  matchedNiceToHaveSkills: string[];
  overlappingEngagementCount: number;
  hasAbsenceConflict: boolean;
  explanation: string[];
  scoreBreakdown: { [key: string]: number };
}

export interface ProjectTeamMemberResponse {
  employeeId: number;
  firstName: string;
  lastName: string;
  campusId: number;
  roleOnProject: string;
  engagementLevel: string;
  startDate: string;
  endDate: string;
}
