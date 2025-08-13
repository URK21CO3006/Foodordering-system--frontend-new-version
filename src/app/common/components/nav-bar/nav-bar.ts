import { Component } from '@angular/core';
import { Auth} from '../../services/auth';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports:[CommonModule,RouterModule],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css'
})
export class NavBar {
   constructor(public auth: Auth, private router: Router) {}
   logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

}
