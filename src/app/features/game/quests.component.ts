import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { UserStore } from '../../core/user.store';

@Component({
  selector: 'app-quests',
  standalone: true,
  imports: [NgFor],
  template: `
  <div class="space-y-4">
    <div *ngFor="let q of store.quests()" class="rounded-2xl shadow p-4 bg-white/5 border border-white/10 backdrop-blur flex justify-between items-center">
      <div>{{q.title}} ({{q.reward}})</div>
      <button class="bg-green-500 text-white px-3 py-1 rounded" [disabled]="q.completedToday" (click)="store.completeQuest(q.id)">
        {{q.completedToday ? 'Done' : 'Complete'}}
      </button>
    </div>
  </div>
  `
})
export class QuestsComponent {
  constructor(public store: UserStore) {}
}
