import { Routes } from "@angular/router";
import { ProtectedComponent } from "./protected.component";
import { PasswordGuard } from "./password.guard";
import { LoginComponent } from "./login.component";

export const routes: Routes = [
    { path: '', component: ProtectedComponent, canActivate: [PasswordGuard] },
    { path: 'login', component: LoginComponent },
];