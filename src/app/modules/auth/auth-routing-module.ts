import { NgModule } from '@angular/core';
import { RouterModule, Routes, CanActivate } from '@angular/router';
import { Login } from './features/login/login';
import { Register } from './features/register/register';
import { LoginGuard } from '../../common/guards/LoginGuard';
const routes: Routes = [
  { path: 'login', component: Login, canActivate: [LoginGuard] },
  { path: 'register', component: Register },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
