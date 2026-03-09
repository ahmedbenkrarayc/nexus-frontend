import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../../shared/models/employee/employee.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.coreApiUrl}/employees`;

  getEmployeeByAuthUserId(authUserId: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiUrl}/auth-user/${authUserId}`);
  }

  getEmployeeDetails(employeeId: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiUrl}/${employeeId}`);
  }

  listEmployeesPage(search: string = '', role: string = '', page: number = 0, size: number = 20): Observable<any> {
    const params: any = { page: page.toString(), size: size.toString() };
    if (search) params.search = search;
    if (role) params.role = role;
    return this.http.get<any>(this.apiUrl, { params });
  }

  createEmployee(employee: any): Observable<Employee> {
    return this.http.post<Employee>(this.apiUrl, employee);
  }

  updateEmployeeInfo(employeeId: number, employee: Partial<Employee>): Observable<Employee> {
    return this.http.put<Employee>(`${this.apiUrl}/${employeeId}`, employee);
  }

  removeEmployee(employeeId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${employeeId}`);
  }
}


