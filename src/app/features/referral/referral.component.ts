import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { UserStore } from '../../core/user.store';

@Component({
  selector: 'app-referral',
  standalone: true,
  imports: [NgIf],
  template: `
  <div *ngIf="store.user() as user" class="space-y-4">
    <div class="rounded-2xl shadow p-6 bg-white/5 border border-white/10 backdrop-blur">Your code: {{user.handle}}</div>
    <div>Link: {{link(user.handle)}}</div>
    <div *ngIf="store.referral() as r">Signups: {{r.signups}} Actives: {{r.actives}}</div>
    <button class="bg-blue-500 text-white px-4 py-2 rounded" (click)="store.simulateReferral()">Simula iscrizione referral</button>
  </div>
  `
})
export class ReferralComponent {
  constructor(public store: UserStore) {}
  link(code: string) {
    return `${window.location.origin}/?ref=${code}`;
  }
}
