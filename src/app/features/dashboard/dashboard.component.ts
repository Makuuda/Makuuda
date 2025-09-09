import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserStore } from '../../core/user.store';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
  <div class="space-y-4">
    <div class="rounded-2xl shadow p-6 bg-white/5 border border-white/10 backdrop-blur">Spore: {{store.currency()}}</div>
    <div class="rounded-2xl shadow p-6 bg-white/5 border border-white/10 backdrop-blur">Streak: {{store.streak()}}</div>
    <div class="grid grid-cols-2 gap-4">
      <a routerLink="/game/quests" class="bg-blue-500 text-white px-4 py-2 rounded text-center">Quests</a>
      <a routerLink="/game/boss" class="bg-blue-500 text-white px-4 py-2 rounded text-center">Boss</a>
      <a routerLink="/referral" class="bg-blue-500 text-white px-4 py-2 rounded text-center">Referral</a>
      <a routerLink="/perks" class="bg-blue-500 text-white px-4 py-2 rounded text-center">Perks</a>
    </div>
  </div>
  `
})
export class DashboardComponent {
  constructor(public store: UserStore) {}
}
