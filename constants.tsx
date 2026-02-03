
import React from 'react';
import { VipPlan } from './types';

export const VIP_PLANS: VipPlan[] = [
  { level: 0, name: 'Standard', price: 0, dailyEarnings: 250, tasksPerDay: 4 },
  { level: 1, name: 'VIP 1', price: 20000, dailyEarnings: 698, tasksPerDay: 8 },
  { level: 2, name: 'VIP 2', price: 50000, dailyEarnings: 1700, tasksPerDay: 8 },
  { level: 3, name: 'VIP 3', price: 100000, dailyEarnings: 3367, tasksPerDay: 8 },
  { level: 4, name: 'VIP 4', price: 200000, dailyEarnings: 6700, tasksPerDay: 8 },
  { level: 5, name: 'VIP 5', price: 400000, dailyEarnings: 13380, tasksPerDay: 10 },
  { level: 6, name: 'VIP 6', price: 600000, dailyEarnings: 20060, tasksPerDay: 10 },
  { level: 7, name: 'VIP 7', price: 800000, dailyEarnings: 26730, tasksPerDay: 10 },
  { level: 8, name: 'VIP 8', price: 1000000, dailyEarnings: 33633, tasksPerDay: 10 },
];

export const WITHDRAW_FEE = 0.25; // 25%
export const MIN_WITHDRAW = 5000;

export const MARKET_TICKER = [
  "BFA: +2.45% ▲",
  "BAI: -0.12% ▼",
  "SONANGOL BONDS: +1.8% ▲",
  "USD/AOA: 834.50",
  "BTC: +4.2% ▲",
  "ANGOLA OIL: $78.42",
  "ANGO-LUDI INVEST: +142% YTD"
];
