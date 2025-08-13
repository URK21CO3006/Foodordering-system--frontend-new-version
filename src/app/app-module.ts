import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { App } from './app';
import { AppRoutingModule } from './app-routing-module';
import { PageLoader } from './common/components/page-loader/page-loader';
import { Dashboard } from './modules/user/features/dashboard/dashboard';
import { HttpClientModule } from '@angular/common/http';
import { ScrollReveal } from './shared/scroll-reveal';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { JwtInterceptor } from './common/interceptors/jwt.interceptor';
import { JWT_OPTIONS,JwtHelperService} from '@auth0/angular-jwt';



@NgModule({
  declarations: [
    App,
    PageLoader,
    Dashboard,
    ScrollReveal,

  ],
  imports: [
    BrowserModule,
    FormsModule,
    RouterModule,
    AppRoutingModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    HttpClientModule,
  ],
   providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptor,
      multi: true
    },
    { provide: JWT_OPTIONS, useValue: JWT_OPTIONS },  
    JwtHelperService,
  ],
  bootstrap: [App]
})
export class AppModule { }
