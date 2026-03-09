import { Component, inject } from '@angular/core';
import { DropdownComponent } from '../../ui/dropdown/dropdown';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DropdownItemTwoComponent } from '../../ui/dropdown/dropdown-item/dropdown-item-two';
import { Store } from '@ngrx/store';
import { selectUser, selectEmployee, UserActions } from '../../../../store';

@Component({
  selector: 'app-user-dropdown',
  templateUrl: './user-dropdown.html',
  imports:[CommonModule,RouterModule,DropdownComponent,DropdownItemTwoComponent]
})
export class UserDropdownComponent {
  private readonly store = inject(Store);
  user$ = this.store.select(selectUser);
  employee$ = this.store.select(selectEmployee);

  isOpen = false;

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  closeDropdown() {
    this.isOpen = false;
  }

  logout() {
    this.store.dispatch(UserActions.logoutUser());
  }

  getInitials(fname: string, lname?: string): string {
    const first = fname ? fname.charAt(0).toUpperCase() : '';
    const last = lname ? lname.charAt(0).toUpperCase() : '';
    return first + last || '?';
  }
}

