import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from './providers/auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule],
  providers: [AuthService],
  selector: 'app-login',
  template: `
  <p style="color: red;">{{ error }}</p>
<form [formGroup]="loginForm" (submit)="login()">
  <div>
    <label for="username">username: </label>
    <input (change)="clearError()" autocomplete="off" formControlName="username" maxlength="40" />
  </div>

  <div>
    <label for="password">password: </label>
    <input (change)="clearError()" type="password" formControlName="password" maxlength="40" />
  </div>

  <button [disabled]="!loginForm.valid" type="submit">login</button>
</form>

<br />
<p><b>user: </b>guest</p>
<p><b>pass: </b> guest</p>
  `
})

export class LoginComponent implements OnInit {
  error: any;
  loginForm = new FormGroup({
    username: new FormControl(),
    password: new FormControl(),
  });

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit() { }

  login(): any {
    this.error = '';
    this.authService
      .login(this.loginForm.value.username, this.loginForm.value.password)
      .subscribe(
        (res) => {
          this.router.navigate(['./protected']);
        },
        (error) => {
          this.loginForm.reset();
          this.error = 'login failed';
        }
      );
  }

  clearError() {
    this.error = "";
  }
}