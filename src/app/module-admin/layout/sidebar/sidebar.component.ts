import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthentificationService } from '../../../module-auth/services/authentification/authentification.service';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  constructor(private authService: AuthentificationService, private router: Router) { }


  logout() {
    this.authService.logout();
    this.router.navigate(['auth/login']);
  }

}
