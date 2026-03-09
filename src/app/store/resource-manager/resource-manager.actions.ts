import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { 
  ResourceManagerEmployeeListItem, 
  ResourceManagerEmployeeDetails, 
  ResourceManagerAllocationRequestListItem,
  ResourceManagerAllocationRequestDetails
} from '../../shared/models/resource-manager.model';

export const ResourceManagerActions = createActionGroup({
  source: 'Resource Manager',
  events: {
    'Load Managed Employees': emptyProps(),
    'Load Managed Employees Success': props<{ employees: ResourceManagerEmployeeListItem[] }>(),
    'Load Managed Employees Failure': props<{ error: string }>(),

    'Load Employee Details': props<{ id: number }>(),
    'Load Employee Details Success': props<{ details: ResourceManagerEmployeeDetails }>(),
    'Load Employee Details Failure': props<{ error: string }>(),

    'Load Pending Requests': emptyProps(),
    'Load Pending Requests Success': props<{ requests: ResourceManagerAllocationRequestListItem[] }>(),
    'Load Pending Requests Failure': props<{ error: string }>(),

    'Load Request Details': props<{ id: number }>(),
    'Load Request Details Success': props<{ details: ResourceManagerAllocationRequestDetails }>(),
    'Load Request Details Failure': props<{ error: string }>(),

    'Approve Request': props<{ id: number; decision: any }>(),
    'Approve Request Success': props<{ id: number }>(),
    'Approve Request Failure': props<{ error: string }>(),

    'Reject Request': props<{ id: number; decision: any }>(),
    'Reject Request Success': props<{ id: number }>(),
    'Reject Request Failure': props<{ error: string }>(),

    'Clear Error': emptyProps(),
  }
});
