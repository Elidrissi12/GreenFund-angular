import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const token = auth.token;
  const role = auth.role;

  if (token && role === 'ADMIN') {
    return true;
  }

  // Rediriger vers login avec l'URL de retour
  router.navigate(['/login'], { 
    queryParams: { returnUrl: state.url } 
  });
  return false;
};


