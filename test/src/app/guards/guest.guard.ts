import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const guestGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const rawData = localStorage.getItem('ulogovan');

  if (!rawData) {
    return true;
  }

  try {
    const loggedUser = JSON.parse(rawData);

    const userType = loggedUser.type

    if (userType === 'client_p' || userType === 'client_f') {
      router.navigate(['/client']);
      return false;
    } else if (userType === 'printer') {
      router.navigate(['/printer']);
      return false;
    } else if (userType === 'admin') {
      router.navigate(['/admin']);
      return false;
    }
  } catch (e) {
    localStorage.removeItem('ulogovan');
  }
  return true;
};