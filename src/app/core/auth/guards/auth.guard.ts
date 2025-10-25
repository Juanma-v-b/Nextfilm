import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { map, Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {

  constructor(
    private router: Router,
  ) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {
    const isLoggin = localStorage.getItem('isLogged');

    // console.log(isLoggin);

  //  const isLoggin = true;


    if (!isLoggin) {
      this.router.navigate(['login']);
      return of(false);
    }
    // this.router.navigate(['reservas']);
    return of(true);
  }


  }

