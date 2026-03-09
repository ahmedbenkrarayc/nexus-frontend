import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { SidebarService } from '../../services/sidebar.service';
import { CommonModule, AsyncPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { combineLatest, map } from 'rxjs';

import { UserDropdownComponent } from '../../components/header/user-dropdown/user-dropdown';
import { selectUser, selectEmployee } from '../../../store/user/user.selectors';
import { selectAllCampuses } from '../../../store/campus/campus.selectors';
import { CampusActions } from '../../../store/campus/campus.actions';

@Component({
  selector: 'app-header',
  imports: [
    CommonModule,
    RouterModule,
    AsyncPipe,
    UserDropdownComponent,
  ],
  templateUrl: './app-header.html',
})
export class AppHeaderComponent {
  isApplicationMenuOpen = false;
  readonly isMobileOpen$;

  private readonly store = inject(Store);

  @ViewChild('searchInput') searchInput!: ElementRef<HTMLInputElement>;

  isAdmin$ = this.store.select(selectUser).pipe(
    map(user => user?.roles?.some(r => r.toUpperCase() === 'ADMIN') ?? false)
  );

  campusLabel$ = combineLatest([
    this.store.select(selectUser),
    this.store.select(selectEmployee),
    this.store.select(selectAllCampuses)
  ]).pipe(
    map(([user, employee, campuses]) => {
      const isAdmin = user?.roles?.some(r => r.toUpperCase() === 'ADMIN') ?? false;
      if (isAdmin) return 'Nexus Administration';
      if (employee && campuses.length > 0) {
        return campuses.find(c => c.id === employee.campusId)?.name ?? null;
      }
      return null;
    })
  );

  constructor(public sidebarService: SidebarService) {
    this.isMobileOpen$ = this.sidebarService.isMobileOpen$;
    this.store.dispatch(CampusActions.loadCampuses());
  }

  handleToggle() {
    if (window.innerWidth >= 1280) {
      this.sidebarService.toggleExpanded();
    } else {
      this.sidebarService.toggleMobileOpen();
    }
  }

  toggleApplicationMenu() {
    this.isApplicationMenuOpen = !this.isApplicationMenuOpen;
  }

  ngAfterViewInit() {
    document.addEventListener('keydown', this.handleKeyDown);
  }

  ngOnDestroy() {
    document.removeEventListener('keydown', this.handleKeyDown);
  }

  handleKeyDown = (event: KeyboardEvent) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
      event.preventDefault();
      this.searchInput?.nativeElement.focus();
    }
  };
}
