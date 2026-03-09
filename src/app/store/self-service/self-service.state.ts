import {
  EmployeeEngagementResponse,
  EmployeeProjectDetailsResponse,
  EmployeeAllocationRequestResponse,
  EmployeeSkillResponse,
  AbsenseResponse
} from '../../shared/models/employee-self-service.model';

export interface SelfServiceState {
  engagements: {
    data: EmployeeEngagementResponse[];
    loading: boolean;
    error: string | null;
  };
  projectDetails: {
    data: EmployeeProjectDetailsResponse | null;
    loading: boolean;
    error: string | null;
  };
  requests: {
    data: EmployeeAllocationRequestResponse[];
    loading: boolean;
    error: string | null;
  };
  requestDetails: {
    data: EmployeeAllocationRequestResponse | null;
    loading: boolean;
    error: string | null;
  };
  skills: {
    data: EmployeeSkillResponse[];
    loading: boolean;
    error: string | null;
  };
  absences: {
    data: AbsenseResponse[];
    loading: boolean;
    error: string | null;
  };
}

export const initialSelfServiceState: SelfServiceState = {
  engagements: { data: [], loading: false, error: null },
  projectDetails: { data: null, loading: false, error: null },
  requests: { data: [], loading: false, error: null },
  requestDetails: { data: null, loading: false, error: null },
  skills: { data: [], loading: false, error: null },
  absences: { data: [], loading: false, error: null }
};
