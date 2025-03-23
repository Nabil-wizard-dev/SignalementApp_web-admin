import { CanActivate, CanActivateFn, Router } from '@angular/router';
import { AuthentificationService } from '../services/authentification/authentification.service';

export class authentificationGuard implements CanActivate {

  constructor(private authService: AuthentificationService, private router: Router) { }

  canActivate(): boolean {
    if (this.authService.isLoggedIn()) {
      return true;
    } else {
      this.router.navigate(['/login']); // Redirige vers la page de connexion
      return false;
    }
  }
};
