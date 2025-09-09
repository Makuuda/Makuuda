import { Routes, CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { UserStore } from './core/user.store';
import { LoginComponent } from './features/auth/login.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { QuestsComponent } from './features/game/quests.component';
import { BossComponent } from './features/game/boss.component';
import { ReferralComponent } from './features/referral/referral.component';
import { PerksComponent } from './features/perks/perks.component';

const authGuard: CanActivateFn = () => {
  const store = inject(UserStore);
  const router = inject(Router);
  if (!store.user()) {
    router.navigate(['/login']);
    return false;
  }
  return true;
};

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    canActivate: [authGuard],
    children: [
      { path: '', component: DashboardComponent },
      { path: 'game/quests', component: QuestsComponent },
      { path: 'game/boss', component: BossComponent },
      { path: 'referral', component: ReferralComponent },
      { path: 'perks', component: PerksComponent }
    ]
  }
];
