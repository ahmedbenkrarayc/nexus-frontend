import { Component, inject, OnInit } from '@angular/core';
import { AuthPageLayoutComponent } from '../../../shared/layout/auth-page-layout/auth-page-layout';
import { LabelComponent } from '../../../shared/components/form/label/label';
import { CheckboxComponent } from '../../../shared/components/form/input/checkbox';
import { ButtonComponent } from '../../../shared/components/ui/button/button';
import { InputFieldComponent } from '../../../shared/components/form/input/input-field';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { UserActions, selectAuthLoading, selectLoginError } from '../../../store';
import { toSignal } from '@angular/core/rxjs-interop';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    AuthPageLayoutComponent,
    LabelComponent,
    CheckboxComponent,
    ButtonComponent,
    InputFieldComponent,
    RouterModule,
    ReactiveFormsModule,
    AsyncPipe
  ],
  templateUrl: './login.html',
  styles: ``
})
export class Login implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(Store);

  showPassword = false;
  
  readonly loading = toSignal(this.store.select(selectAuthLoading));
  readonly error$ = this.store.select(selectLoginError);

  readonly form: FormGroup = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]],
    rememberMe: [false]
  });

  ngOnInit() {
    // Stale errors are avoided by using selectLoginError which is null until a login attempt fails.
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSignIn() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { username, password } = this.form.value;
    this.store.dispatch(UserActions.loginUser({
      loginRequest: { username, password }
    }));
  }
}
