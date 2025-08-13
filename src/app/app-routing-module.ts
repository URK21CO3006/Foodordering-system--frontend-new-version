import { User } from './common/services/user';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './common/guards/auth-guard';
import { LoginGuard } from './common/guards/LoginGuard';

const routes: Routes = [
  {
    path: 'auth',
    canActivate: [LoginGuard],
    loadChildren: () =>
      import('./modules/auth/auth-module').then(m => m.AuthModule)
  },
  {
    path: 'user',
    loadChildren: () =>
      import('./modules/user/user-module').then(m => m.UserModule)
  },
  { path: '', redirectTo: '/user/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/user/home' }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
