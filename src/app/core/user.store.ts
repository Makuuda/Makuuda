import { Injectable, signal } from '@angular/core';
import { Quest, Boss, Perk, Voucher, ReferralStats, User } from './models';
import * as api from './api.mock';

@Injectable({ providedIn: 'root' })
export class UserStore {
  user = signal<User | null>(null);
  currency = signal(0);
  streak = signal(0);
  quests = signal<Quest[]>([]);
  boss = signal<Boss | null>(null);
  perks = signal<Perk[]>([]);
  vouchers = signal<Voucher[]>([]);
  referral = signal<ReferralStats | null>(null);

  init() {
    api.fetchQuests().subscribe(q => this.quests.set(q));
    api.fetchBoss().subscribe(b => this.boss.set(b));
    api.fetchPerks().subscribe(p => this.perks.set(p));
    if (this.user()) {
      this.loadReferral(this.user()!.handle);
    }
  }

  setUser(u: User | null) {
    this.user.set(u);
  }

  tickLoginStreak() {
    const today = new Date().toDateString();
    const last = localStorage.getItem('wagg_last_login');
    if (last !== today) {
      this.streak.update(s => s + 1);
      localStorage.setItem('wagg_last_login', today);
    }
  }

  earn(delta: number) {
    this.currency.update(c => c + delta);
  }

  completeQuest(id: string) {
    api.completeQuest(id).subscribe(res => {
      this.quests.update(qs => qs.map(q => q.id === id ? { ...q, completedToday: true } : q));
      this.earn(res.delta);
    });
  }

  defeatBoss(id: string) {
    api.defeatBoss(id).subscribe(res => {
      const b = this.boss();
      if (b && b.id === id) {
        this.boss.set({ ...b, defeatedToday: true });
      }
      this.earn(res.delta);
    });
  }

  redeemPerk(id: string) {
    api.redeemPerk(id).subscribe(res => {
      this.currency.set(res.newBalance);
      this.vouchers.update(vs => [...vs, res.voucher]);
    });
  }

  loadReferral(code: string) {
    api.getReferralStats(code).subscribe(stats => this.referral.set(stats));
  }

  ensureReferral(code: string) {
    if (!this.referral() || this.referral()!.code !== code) {
      this.loadReferral(code);
    }
  }

  simulateReferral() {
    const code = this.referral()?.code;
    if (code) {
      api.registerReferralHit(code).subscribe(() => {
        this.referral.update(r => r ? { ...r, signups: r.signups + 1, actives: r.actives + 1 } : r);
      });
    }
  }
}
