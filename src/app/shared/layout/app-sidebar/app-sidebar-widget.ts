import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { UserActions } from '../../../store/user/user.actions';

@Component({
  selector: 'app-sidebar-widget',
  template: `
    <div
      class="mx-auto mb-10 w-full max-w-60 rounded-2xl bg-gray-50 px-4 py-5 text-center dark:bg-white/[0.03] border border-gray-100 dark:border-white/[0.05]"
    >
      <div class="flex flex-col items-center gap-4">
        <div class="flex items-center justify-center w-12 h-12 rounded-full bg-error-100 dark:bg-error-500/10 text-error-600 dark:text-error-400">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
        </div>
        <div>
          <h3 class="font-semibold text-gray-900 dark:text-white">
            Ready to leave?
          </h3>
          <p class="mt-1 text-gray-500 text-theme-xs dark:text-gray-400 px-2 leading-relaxed">
            Securely end your session and logout of Nexus
          </p>
        </div>
        <button
          (click)="logout()"
          class="w-full flex items-center justify-center gap-2 p-3 font-medium text-white rounded-lg bg-error-500 text-theme-sm hover:bg-error-600 transition-colors shadow-sm"
        >
          Logout
        </button>
      </div>
    </div>
  `
})
export class SidebarWidgetComponent {
  private readonly store = inject(Store);

  logout() {
    this.store.dispatch(UserActions.logoutUser());
  }
} 
