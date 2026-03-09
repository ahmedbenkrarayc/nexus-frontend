import { 
  ResourceManagerEmployeeListItem, 
  ResourceManagerEmployeeDetails, 
  ResourceManagerAllocationRequestListItem,
  ResourceManagerAllocationRequestDetails
} from '../../shared/models/resource-manager.model';

export interface ResourceManagerState {
  employees: ResourceManagerEmployeeListItem[];
  selectedEmployee: ResourceManagerEmployeeDetails | null;
  pendingRequests: ResourceManagerAllocationRequestListItem[];
  selectedRequest: ResourceManagerAllocationRequestDetails | null;
  loading: boolean;
  error: string | null;
}

export const initialState: ResourceManagerState = {
  employees: [],
  selectedEmployee: null,
  pendingRequests: [],
  selectedRequest: null,
  loading: false,
  error: null,
};
