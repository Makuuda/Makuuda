import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { UserStore } from '../../core/user.store';

@Component({
  selector: 'app-perks',
  standalone: true,
  imports: [NgFor],
  template: `
  <div class="space-y-4">
    <div *ngFor="let p of store.perks()" class="rounded-2xl shadow p-4 bg-white/5 border border-white/10 backdrop-blur flex justify-between">
      <div>{{p.label}} - cost {{p.cost}}</div>
      <button class="bg-purple-500 text-white px-3 py-1 rounded" [disabled]="store.currency() < p.cost" (click)="store.redeemPerk(p.id)">Redeem</button>
    </div>
    <div>
      <h3 class="text-lg">I miei voucher</h3>
      <div *ngFor="let v of store.vouchers()" class="rounded-2xl shadow p-4 bg-white/5 border border-white/10 backdrop-blur">
        {{v.label}} - {{v.value}} - {{v.redeemedAt}}
      </div>
    </div>
  </div>
  `
})
export class PerksComponent {
  constructor(public store: UserStore) {}
}
