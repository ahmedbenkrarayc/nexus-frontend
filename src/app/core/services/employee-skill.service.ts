import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface EmployeeSkillResponse {
  id: number;
  skillId: number;
  skillName: string;
  category: string;
  level: string;
  lastUpdatedAt: string;
}

export interface AddEmployeeSkillsRequest {
  skills: { skillId: number; level: string }[];
}

@Injectable({
  providedIn: 'root'
})
export class EmployeeSkillService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = (employeeId: number) => `${environment.coreApiUrl}/employees/${employeeId}/skills`;

  getEmployeeSkills(employeeId: number): Observable<EmployeeSkillResponse[]> {
    return this.http.get<EmployeeSkillResponse[]>(this.baseUrl(employeeId));
  }

  addSkillsToEmployee(employeeId: number, req: AddEmployeeSkillsRequest): Observable<EmployeeSkillResponse[]> {
    return this.http.post<EmployeeSkillResponse[]>(this.baseUrl(employeeId), req);
  }

  updateSkillLevel(employeeId: number, employeeSkillId: number, level: string): Observable<EmployeeSkillResponse> {
    return this.http.put<EmployeeSkillResponse>(`${this.baseUrl(employeeId)}/${employeeSkillId}`, { level });
  }

  removeSkillFromEmployee(employeeId: number, employeeSkillId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl(employeeId)}/${employeeSkillId}`);
  }
}
