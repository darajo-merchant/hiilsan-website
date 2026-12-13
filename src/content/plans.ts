// The paid plans, as the Hiilsan app last reported them (scripts/sync-plans.mjs
// writes plans.json before each production build). Prices are in cents.

import data from "./plans.json";

export type Cycle = "monthly" | "yearly";

export type Plan = { key: string; name: string; seats: number; monthly: number; yearly: number };

export type PlanData = {
  currency: string;
  default_cycle: Cycle;
  yearly_saving: number;
  popular: string;
  plans: Plan[];
};

export const plans = data as PlanData;

/** $25 or $20.50: whole dollars without cents. */
export function usd(cents: number) {
  return `$${cents % 100 ? (cents / 100).toFixed(2) : cents / 100}`;
}
