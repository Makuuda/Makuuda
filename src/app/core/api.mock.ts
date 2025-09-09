import { of, delay } from 'rxjs';
import { User, Quest, Boss, Perk, Voucher, ReferralStats } from './models';
import { environment } from '../../environments/environment';

const d = environment.mockDelayMs;

export function login(email: string) {
  const user: User = { id: '1', email, handle: email.split('@')[0], createdAt: new Date().toISOString() };
  return of(user).pipe(delay(d));
}

export function fetchQuests() {
  const quests: Quest[] = [
    { id: 'q1', title: 'Check-in', reward: 5, completedToday: false },
    { id: 'q2', title: 'Answer quiz', reward: 10, completedToday: false },
    { id: 'q3', title: 'Share link', reward: 8, completedToday: false },
  ];
  return of(quests).pipe(delay(d));
}

export function completeQuest(id: string) {
  const delta = 5;
  return of({ delta }).pipe(delay(d));
}

export function fetchBoss() {
  const boss: Boss = { id: 'b1', title: 'Daily Boss', reward: 25, defeatedToday: false };
  return of(boss).pipe(delay(d));
}

export function defeatBoss(id: string) {
  const delta = 25;
  return of({ delta }).pipe(delay(d));
}

export function fetchPerks() {
  const perks: Perk[] = [
    { id: 'p1', label: '5€', cost: 50 },
    { id: 'p2', label: '10€', cost: 100 },
    { id: 'p3', label: '20€', cost: 200 },
    { id: 'p4', label: '50€', cost: 500 }
  ];
  return of(perks).pipe(delay(d));
}

export function redeemPerk(id: string) {
  const voucher: Voucher = { id, label: `Voucher ${id}`, value: 5, redeemedAt: new Date().toISOString() };
  const newBalance = 0;
  return of({ voucher, newBalance }).pipe(delay(d));
}

export function getReferralStats(code: string) {
  const stats: ReferralStats = { code, signups: 0, actives: 0 };
  return of(stats).pipe(delay(d));
}

export function registerReferralHit(code: string) {
  return of({ ok: true }).pipe(delay(d));
}
