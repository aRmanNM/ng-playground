import { Component, OnInit } from '@angular/core';
import { AuthService } from './providers/auth.service';
import { Router, Routes } from '@angular/router';
import { JsonPipe } from "@angular/common";
import { PasswordGuard } from './password.guard';
import { LoginComponent } from './login.component';

@Component({
  standalone: true,
  imports: [JsonPipe],
  providers: [AuthService],
  selector: 'app-protected',
  template: `
<p>this is a guarded route</p>
<p>{{ authenticatedUser | json }}</p>
<button (click)="logout()">logout</button>
  `
})

export class ProtectedComponent implements OnInit {
  authenticatedUser: any;
  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit() {
    this.authenticatedUser = this.authService.userinfo();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['protected/login'], {
      queryParams: { returnUrl: this.router.url },
    });
  }
}

export const routes: Routes = [
  { path: '', component: ProtectedComponent, canActivate: [PasswordGuard] },
  { path: 'login', component: LoginComponent },
];