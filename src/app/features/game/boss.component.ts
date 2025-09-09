import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { UserStore } from '../../core/user.store';

@Component({
  selector: 'app-boss',
  standalone: true,
  imports: [NgIf],
  template: `
  <div *ngIf="store.boss() as boss" class="space-y-4">
    <div class="rounded-2xl shadow p-6 bg-white/5 border border-white/10 backdrop-blur">
      {{boss.title}} - Reward {{boss.reward}}
    </div>
    <button class="bg-red-500 text-white px-4 py-2 rounded" [disabled]="boss.defeatedToday" (click)="fight(boss.id)">
      {{boss.defeatedToday ? 'Defeated' : 'Fight'}}
    </button>
  </div>
  `
})
export class BossComponent {
  constructor(public store: UserStore) {}
  fight(id: string) {
    this.store.defeatBoss(id);
  }
}
