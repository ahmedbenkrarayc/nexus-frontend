import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, AsyncPipe, DatePipe } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { combineLatest, map } from 'rxjs';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { EmployeeManagementActions } from '../../../../store/employee-management/employee-management.actions';
import { selectSelectedEmployee, selectEmployeeSkills } from '../../../../store/employee-management/employee-management.selectors';
import { AbsenceActions } from '../../../../store/absence/absence.actions';
import { selectAllAbsences } from '../../../../store/absence/absence.selectors';
import { ResponsibilityActions } from '../../../../store/responsibility/responsibility.actions';
import { selectCurrentResponsibility } from '../../../../store/responsibility/responsibility.selectors';
import { CampusActions } from '../../../../store/campus/campus.actions';
import { selectAllCampuses } from '../../../../store/campus/campus.selectors';

@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [RouterModule, BadgeComponent, ButtonComponent, AsyncPipe, DatePipe],
  templateUrl: './employee-details.html',
})
export class EmployeeDetails implements OnInit {
  private readonly store = inject(Store);
  private readonly route = inject(ActivatedRoute);

  editingSkillId: number | null = null;
  
  levelOptions = [
    { value: 'BEGINNER', label: 'Beginner' },
    { value: 'INTERMEDIATE', label: 'Intermediate' },
    { value: 'ADVANCED', label: 'Advanced' },
    { value: 'EXPERT', label: 'Expert' }
  ];

  employee$ = combineLatest([
    this.store.select(selectSelectedEmployee),
    this.store.select(selectAllCampuses)
  ]).pipe(
    map(([employee, campuses]) => {
      if (!employee) return null;
      const campusName = campuses.find(c => c.id === employee.campusId)?.name ?? `Campus ${employee.campusId}`;
      return { ...employee, campusName };
    })
  );

  absences$ = this.store.select(selectAllAbsences);
  currentResponsibility$ = this.store.select(selectCurrentResponsibility);
  employeeSkills$ = this.store.select(selectEmployeeSkills);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const employeeId = +id;
      this.store.dispatch(CampusActions.loadCampuses());
      this.store.dispatch(EmployeeManagementActions.loadEmployeeDetails({ id: employeeId }));
      this.store.dispatch(EmployeeManagementActions.loadEmployeeSkills({ employeeId }));
      this.store.dispatch(AbsenceActions.loadEmployeeAbsences({ employeeId }));
      this.store.dispatch(ResponsibilityActions.loadCurrentRMResponsibility({ employeeId }));
    }
  }

  onUpdateSkillLevel(employeeId: number, employeeSkillId: number, level: string) {
    this.store.dispatch(EmployeeManagementActions.updateEmployeeSkillLevel({ employeeId, employeeSkillId, level }));
    this.editingSkillId = null;
  }

  onRemoveSkill(employeeId: number, employeeSkillId: number) {
    if (confirm('Are you sure you want to remove this skill from the employee?')) {
      this.store.dispatch(EmployeeManagementActions.removeSkillFromEmployee({ employeeId, employeeSkillId }));
    }
  }

  toggleEdit(skillId: number | null) {
    this.editingSkillId = skillId;
  }
}
