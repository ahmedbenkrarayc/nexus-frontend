import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { EmployeeService } from '../../core/services/employee.service';
import { EmployeeSkillService } from '../../core/services/employee-skill.service';
import { EmployeeManagementActions } from './employee-management.actions';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { Router } from '@angular/router';
import { extractErrorMessage } from '../../core/utils/error-handler.util';


@Injectable()
export class EmployeeManagementEffects {
  private readonly actions$ = inject(Actions);
  private readonly employeeService = inject(EmployeeService);
  private readonly employeeSkillService = inject(EmployeeSkillService);
  private readonly router = inject(Router);

  loadEmployees$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeManagementActions.loadEmployees),
      switchMap(({ search, role, page, size }) =>
        this.employeeService.listEmployeesPage(search, role, page, size).pipe(
          map(response => EmployeeManagementActions.loadEmployeesSuccess({ 
            employees: response.content || [], 
            totalElements: response.totalElements || 0,
            totalPages: response.totalPages || 0,
            page: response.page ?? page ?? 0,
            size: response.size ?? size ?? 20,
            search: search || '',
            role
          })),
          catchError(err => of(EmployeeManagementActions.loadEmployeesFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  loadEmployeeDetails$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeManagementActions.loadEmployeeDetails),
      switchMap(({ id }) =>
        this.employeeService.getEmployeeDetails(id).pipe(
          map(employee => EmployeeManagementActions.loadEmployeeDetailsSuccess({ employee })),
          catchError(err => of(EmployeeManagementActions.loadEmployeeDetailsFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  createEmployee$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeManagementActions.createEmployee),
      switchMap(({ employee, returnUrl }) =>
        this.employeeService.createEmployee(employee).pipe(
          map(created => EmployeeManagementActions.createEmployeeSuccess({ employee: created, returnUrl })),
          catchError(err => of(EmployeeManagementActions.createEmployeeFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  createEmployeeSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeManagementActions.createEmployeeSuccess),
      tap(({ returnUrl }) => this.router.navigate([returnUrl || '/admin/employees']))
    ),
    { dispatch: false }
  );

  updateEmployee$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeManagementActions.updateEmployee),
      switchMap(({ id, employee, returnUrl }) =>
        this.employeeService.updateEmployeeInfo(id, employee).pipe(
          map(updated => EmployeeManagementActions.updateEmployeeSuccess({ employee: updated, returnUrl })),
          catchError(err => of(EmployeeManagementActions.updateEmployeeFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  updateEmployeeSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeManagementActions.updateEmployeeSuccess),
      tap(({ returnUrl, employee }) => this.router.navigate([returnUrl || '/admin/employees']))
    ),
    { dispatch: false }
  );

  loadEmployeeSkills$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeManagementActions.loadEmployeeSkills),
      switchMap(({ employeeId }) =>
        this.employeeSkillService.getEmployeeSkills(employeeId).pipe(
          map(skills => EmployeeManagementActions.loadEmployeeSkillsSuccess({ skills })),
          catchError(err => of(EmployeeManagementActions.loadEmployeeSkillsFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  addSkills$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeManagementActions.addSkillsToEmployee),
      switchMap(({ employeeId, request }) =>
        this.employeeSkillService.addSkillsToEmployee(employeeId, request).pipe(
          map(skills => EmployeeManagementActions.addSkillsToEmployeeSuccess({ employeeId, skills })),
          catchError(err => of(EmployeeManagementActions.addSkillsToEmployeeFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  addSkillsSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeManagementActions.addSkillsToEmployeeSuccess),
      tap(({ employeeId }) => this.router.navigate(['/human-resource/employees', employeeId, 'details']))
    ),
    { dispatch: false }
  );

  updateSkillLevel$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeManagementActions.updateEmployeeSkillLevel),
      switchMap(({ employeeId, employeeSkillId, level }) =>
        this.employeeSkillService.updateSkillLevel(employeeId, employeeSkillId, level).pipe(
          map(skill => EmployeeManagementActions.updateEmployeeSkillLevelSuccess({ skill })),
          catchError(err => of(EmployeeManagementActions.updateEmployeeSkillLevelFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  removeSkill$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeManagementActions.removeSkillFromEmployee),
      switchMap(({ employeeId, employeeSkillId }) =>
        this.employeeSkillService.removeSkillFromEmployee(employeeId, employeeSkillId).pipe(
          map(() => EmployeeManagementActions.removeSkillFromEmployeeSuccess({ employeeSkillId })),
          catchError(err => of(EmployeeManagementActions.removeSkillFromEmployeeFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  removeEmployee$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeManagementActions.removeEmployee),
      switchMap(({ id }) =>
        this.employeeService.removeEmployee(id).pipe(
          map(() => EmployeeManagementActions.removeEmployeeSuccess({ id })),
          catchError(err => of(EmployeeManagementActions.removeEmployeeFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );
}

