import { CommonModule } from '@angular/common';
import { Component, ElementRef, QueryList, ViewChildren, ChangeDetectorRef } from '@angular/core';
import { SidebarService } from '../../services/sidebar.service';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { SafeHtmlPipe } from '../../pipe/safe-html.pipe';
import { SidebarWidgetComponent } from './app-sidebar-widget';
import { combineLatest, Observable, Subscription } from 'rxjs';
import { map } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { selectUser, selectEmployee } from '../../../store/user/user.selectors';
import { selectAllCampuses } from '../../../store/campus/campus.selectors';
import { CampusActions } from '../../../store/campus/campus.actions';
import { UserActions } from '../../../store/user/user.actions';
import { Input } from '@angular/core';

export type NavItem = {
  name: string;
  icon: string;
  path?: string;
  new?: boolean;
  subItems?: { name: string; path: string; pro?: boolean; new?: boolean }[];
};

@Component({
  selector: 'app-sidebar',
  imports: [
    CommonModule,
    RouterModule,
    SafeHtmlPipe,
    SidebarWidgetComponent
  ],
  templateUrl: './app-sidebar.html',
})
export class AppSidebarComponent {

  @Input() navItems: NavItem[] = [];

  @Input() othersItems: NavItem[] = [];

  openSubmenu: string | null | number = null;
  subMenuHeights: { [key: string]: number } = {};
  @ViewChildren('subMenu') subMenuRefs!: QueryList<ElementRef>;

  readonly isExpanded$;
  readonly isMobileOpen$;
  readonly isHovered$;

  userContext$: Observable<{ campusName: string, roleLabel: string, isAdmin: boolean } | null>;

  private subscription: Subscription = new Subscription();

  constructor(
    public sidebarService: SidebarService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private store: Store
  ) {
    this.isExpanded$ = this.sidebarService.isExpanded$;
    this.isMobileOpen$ = this.sidebarService.isMobileOpen$;
    this.isHovered$ = this.sidebarService.isHovered$;

    const ROLE_PRIORITY: Record<string, number> = {
      'ADMIN': 5,
      'PROJECT_MANAGER': 4,
      'RESOURCE_MANAGER': 3,
      'HR_MANAGER': 2,
      'EMPLOYEE': 1
    };

    const ROLE_LABELS: Record<string, string> = {
      'ADMIN': 'Administrator',
      'PROJECT_MANAGER': 'Project Manager',
      'RESOURCE_MANAGER': 'Resource Manager',
      'HR_MANAGER': 'HR Manager',
      'EMPLOYEE': 'Employee'
    };

    this.userContext$ = combineLatest([
      this.store.select(selectUser),
      this.store.select(selectEmployee),
      this.store.select(selectAllCampuses)
    ]).pipe(
      map(([user, employee, campuses]): { campusName: string, roleLabel: string, isAdmin: boolean } | null => {
        if (!user) return null;
        

        const roles = user.roles || [];
        const highestRole = [...roles].sort((a, b) => (ROLE_PRIORITY[b] || 0) - (ROLE_PRIORITY[a] || 0))[0] || 'EMPLOYEE';
        const roleLabel = ROLE_LABELS[highestRole] || highestRole;
        

        let campusName = '';
        if (highestRole !== 'ADMIN') {

          if (!employee || !campuses || campuses.length === 0) {
            return null;
          }
          const campus = campuses.find((c: any) => c.id === employee?.campusId);
          campusName = campus ? campus.name : 'Unknown Campus';
        }
        
        return { campusName, roleLabel, isAdmin: highestRole === 'ADMIN' };
      })
    );
  }

  ngOnInit() {
    this.store.dispatch(CampusActions.loadCampuses());
    
    this.subscription.add(
      this.router.events.subscribe(event => {
        if (event instanceof NavigationEnd) {
          this.setActiveMenuFromRoute(this.router.url);
        }
      })
    );

    this.subscription.add(
      combineLatest([this.isExpanded$, this.isMobileOpen$, this.isHovered$]).subscribe(
        ([isExpanded, isMobileOpen, isHovered]) => {
          if (!isExpanded && !isMobileOpen && !isHovered) {
            this.cdr.detectChanges();
          }
        }
      )
    );

    this.setActiveMenuFromRoute(this.router.url);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  isActive(path: string): boolean {
    const url = this.router.url.split('?')[0];
    const candidates = this.collectRoutePaths().filter(
      (p) => url === p || url.startsWith(p + '/')
    );
    if (candidates.length === 0) {
      return false;
    }
    const best = candidates.reduce((a, b) => (a.length >= b.length ? a : b));
    return best === path;
  }

  private collectRoutePaths(): string[] {
    const paths: string[] = [];
    const walk = (items: NavItem[]) => {
      for (const n of items) {
        if (n.path) {
          paths.push(n.path);
        }
        n.subItems?.forEach((s) => paths.push(s.path));
      }
    };
    walk(this.navItems);
    walk(this.othersItems);
    return paths;
  }

  toggleSubmenu(section: string, index: number) {
    const key = `${section}-${index}`;

    if (this.openSubmenu === key) {
      this.openSubmenu = null;
      this.subMenuHeights[key] = 0;
    } else {
      this.openSubmenu = key;

      setTimeout(() => {
        const el = document.getElementById(key);
        if (el) {
          this.subMenuHeights[key] = el.scrollHeight;
          this.cdr.detectChanges();
        }
      });
    }
  }

  onSidebarMouseEnter() {
    this.isExpanded$.subscribe(expanded => {
      if (!expanded) {
        this.sidebarService.setHovered(true);
      }
    }).unsubscribe();
  }

  private setActiveMenuFromRoute(currentUrl: string) {
    const menuGroups = [
      { items: this.navItems, prefix: 'main' },
      { items: this.othersItems, prefix: 'others' },
    ];

    menuGroups.forEach(group => {
      group.items.forEach((nav, i) => {
        if (nav.subItems) {
          nav.subItems.forEach((subItem: any) => {
            if (currentUrl === subItem.path) {
              const key = `${group.prefix}-${i}`;
              this.openSubmenu = key;

              setTimeout(() => {
                const el = document.getElementById(key);
                if (el) {
                  this.subMenuHeights[key] = el.scrollHeight;
                  this.cdr.detectChanges(); 
                }
              });
            }
          });
        }
      });
    });
  }

  onSubmenuClick() {
    this.isMobileOpen$.subscribe(isMobile => {
      if (isMobile) {
        this.sidebarService.setMobileOpen(false);
      }
    }).unsubscribe();
  }  
}
