import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { SelfServiceActions } from '../../../../store/self-service/self-service.actions';
import { 
  selectSkills, 
  selectSkillsLoading, 
  selectSkillsError 
} from '../../../../store/self-service/self-service.selectors';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';

@Component({
  selector: 'app-my-skills',
  standalone: true,
  imports: [CommonModule, BadgeComponent],
  templateUrl: './my-skills.html',
})
export class MySkillsComponent implements OnInit {
  private readonly store = inject(Store);

  skills$ = this.store.select(selectSkills);
  loading$ = this.store.select(selectSkillsLoading);
  error$ = this.store.select(selectSkillsError);

  ngOnInit(): void {
    this.store.dispatch(SelfServiceActions.loadSkills());
  }

  getBadgeColor(level: string): 'success' | 'info' | 'warning' | 'error' | 'light' {
    switch (level?.toUpperCase()) {
      case 'EXPERT': return 'success';
      case 'ADVANCED': return 'info';
      case 'INTERMEDIATE': return 'warning';
      case 'BEGINNER': return 'light';
      default: return 'light';
    }
  }
}
