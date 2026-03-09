import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Responsibility, EmployeeUnderRM, AssignRMRequest, ChangeRMRequest } from '../../shared/models/responsibility.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ResponsibilityService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.coreApiUrl}/employees`;

  assignResourceManager(employeeId: number, request: AssignRMRequest): Observable<Responsibility> {
    return this.http.post<Responsibility>(`${this.apiUrl}/${employeeId}/resource-manager`, request);
  }

  changeResourceManager(employeeId: number, request: ChangeRMRequest): Observable<Responsibility> {
    return this.http.put<Responsibility>(`${this.apiUrl}/${employeeId}/resource-manager`, request);
  }

  getCurrentResourceManagerResponsibility(employeeId: number): Observable<Responsibility> {
    return this.http.get<Responsibility>(`${this.apiUrl}/${employeeId}/resource-manager`);
  }

  listEmployeesUnderResourceManager(resourceManagerId: number): Observable<EmployeeUnderRM[]> {
    return this.http.get<EmployeeUnderRM[]>(`${this.apiUrl}/resource-managers/${resourceManagerId}/employees`);
  }
}
