import { Injectable, inject } from '@angular/core';
import * as api from './api.mock';
import { UserStore } from './user.store';
import { tap } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private store = inject(UserStore);
  private router = inject(Router);

  login(email: string) {
    return api.login(email).pipe(
      tap(user => {
        localStorage.setItem('wagg_user', JSON.stringify(user));
        this.store.setUser(user);
        this.store.tickLoginStreak();
        this.store.init();
        this.router.navigateByUrl('/');
      })
    );
  }

  logout() {
    localStorage.removeItem('wagg_user');
    this.store.setUser(null);
    this.router.navigateByUrl('/login');
  }

  loadUser() {
    const raw = localStorage.getItem('wagg_user');
    if (raw) {
      this.store.setUser(JSON.parse(raw));
    }
  }
}
