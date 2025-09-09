export type User = { id: string; email: string; handle: string; createdAt: string };
export type Quest = { id: string; title: string; reward: number; completedToday: boolean };
export type Boss = { id: string; title: string; reward: number; defeatedToday: boolean };
export type Perk = { id: string; label: string; cost: number };
export type Voucher = { id: string; label: string; value: number; redeemedAt: string };
export type ReferralStats = { code: string; signups: number; actives: number };
