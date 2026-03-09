import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { 
  EmployeeManagementActions, 
  selectEmployeeSkills, 
  selectSelectedEmployee,
  SkillActions,
  selectAllSkills
} from '../../../../store';


import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth.service';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [CommonModule, RouterModule, BadgeComponent, ButtonComponent, FormsModule],
  templateUrl: './employee-details.html',
})

export class EmployeeDetailsComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly authService = inject(AuthService);
  private readonly route = inject(ActivatedRoute);

  employee$ = this.store.select(selectSelectedEmployee);
  roles$ = new BehaviorSubject<string[]>([]);

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.store.dispatch(EmployeeManagementActions.loadEmployeeDetails({ id: +id }));
      
      this.employee$.subscribe((employee: any) => {
        if (employee?.authUser) {
          this.authService.getUserRoles(employee.authUser).subscribe({
            next: (res) => this.roles$.next(res.roles),
            error: () => this.roles$.next(['EMPLOYEE']) // Fallback
          });
        }
      });
    }
  }


}


