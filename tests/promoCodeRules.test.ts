import { test, expect } from 'bun:test';
import { evaluatePromoRules, type PromoRules, type PromoContext } from '../supabase/functions/_shared/promoCodeRules';

const rules: PromoRules = { code: 'AXEAU', is_active: true, discount_percentage: 10, min_order: 0,
  restaurant_ids: ['11111111-1111-1111-1111-111111111111'], applicable_days: [2,3,4,5],
  start_time: '11:00:00', end_time: '14:00:00', per_email_limit: null };
const context: PromoContext = { restaurantId: rules.restaurant_ids?.[0] ?? '', scheduledFor: '2026-12-01T12:30:00', orderType: 'pickup', subtotal: 8.5 };

test('AXEAU gives 10% with no minimum purchase', () => {
  expect(evaluatePromoRules(rules, context).discountAmount).toBe(0.85);
  expect(evaluatePromoRules(rules, { ...context, subtotal: 1 }).discountAmount).toBe(0.1);
});
test('AXEAU applies Tuesday to Friday based on reserved day, not click day', () => {
  for (const day of ['01','02','03','04']) expect(evaluatePromoRules(rules, { ...context, scheduledFor: `2026-12-${day}T12:30:00` }).valid).toBe(true);
  for (const day of ['05','06','07']) expect(evaluatePromoRules(rules, { ...context, scheduledFor: `2026-12-${day}T12:30:00` }).valid).toBe(false);
});
test('only configured lunch slots qualify; midnight purchase cannot authorize evening slot', () => {
  for (const time of ['11:00','14:00']) expect(evaluatePromoRules(rules, { ...context, scheduledFor: `2026-12-01T${time}:00` }).valid).toBe(true);
  for (const time of ['10:59','14:01','18:15','20:30']) expect(evaluatePromoRules(rules, { ...context, scheduledFor: `2026-12-01T${time}:00` }).valid).toBe(false);
});
test('AXEAU configured for Chateaurenard rejects Saint Martin de Crau', () => {
  expect(evaluatePromoRules(rules, { ...context, restaurantId: '22222222-2222-2222-2222-222222222222' }).valid).toBe(false);
});
test('reusable codes allow returning users, while existing default 1 blocks second use', () => {
  const counts = { global: 2, email: 2, previousOrders: 2 };
  expect(evaluatePromoRules(rules, context, counts).valid).toBe(true);
  expect(evaluatePromoRules({ ...rules, per_email_limit: 1 }, context, counts).valid).toBe(false);
});
test('BIENVENUE cannot lose its first-order restriction', () => {
  expect(evaluatePromoRules({ ...rules, code: 'BIENVENUE', first_order_only: false, per_email_limit: null }, context, { global: 0, email: 0, previousOrders: 1 }).valid).toBe(false);
});
test('date restrictions are inclusive and based on booked date', () => {
  const dated = { ...rules, start_date: '2026-12-02', end_date: '2026-12-03' };
  expect(evaluatePromoRules(dated, context).valid).toBe(false);
  for (const day of ['02','03']) expect(evaluatePromoRules(dated, { ...context, scheduledFor: `2026-12-${day}T12:30:00` }).valid).toBe(true);
  expect(evaluatePromoRules(dated, { ...context, scheduledFor: '2026-12-04T12:30:00' }).valid).toBe(false);
});
test('minimum is article subtotal only, excluding delivery and tip', () => {
  expect(evaluatePromoRules({ ...rules, min_order: 10 }, context).valid).toBe(false);
  expect(evaluatePromoRules({ ...rules, min_order: 10 }, { ...context, subtotal: 10 }).valid).toBe(true);
});
test('fixed discount and cap cannot discount more than article subtotal', () => {
  expect(evaluatePromoRules({ ...rules, discount_amount: 15 }, context).discountAmount).toBe(8.5);
  expect(evaluatePromoRules({ ...rules, max_discount: 5 }, { ...context, subtotal: 100 }).discountAmount).toBe(5);
});
test('mode restrictions are enforced', () => {
  expect(evaluatePromoRules({ ...rules, order_types: ['pickup'] }, { ...context, orderType: 'delivery' }).valid).toBe(false);
});
test('global paid-use limit rejects an exhausted code', () => {
  expect(evaluatePromoRules({ ...rules, usage_limit: 2 }, context, { global: 2, email: 0, previousOrders: 0 }).valid).toBe(false);
});
test('inactive and malformed contexts fail closed', () => {
  expect(evaluatePromoRules({ ...rules, is_active: false }, context).valid).toBe(false);
  expect(evaluatePromoRules(rules, { ...context, scheduledFor: '' }).valid).toBe(false);
  expect(evaluatePromoRules(rules, { ...context, subtotal: NaN }).valid).toBe(false);
});