export interface PromoRules {
  code: string;
  is_active: boolean;
  discount_percentage: number;
  discount_amount?: number | null;
  max_discount?: number | null;
  min_order?: number;
  restaurant_ids?: string[];
  applicable_days?: number[];
  start_time?: string | null;
  end_time?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  order_types?: string[];
  usage_limit?: number | null;
  per_email_limit?: number | null;
  first_order_only?: boolean;
  verification_note?: string;
}

export interface PromoContext {
  restaurantId: string;
  scheduledFor: string;
  orderType: string;
  subtotal: number;
}

export interface PromoResult {
  valid: boolean;
  message: string;
  discount?: number;
  isPercentage?: boolean;
  discountAmount?: number;
  maxDiscount?: number | null;
  verificationNote?: string;
}

export function evaluatePromoRules(rules: PromoRules, context: PromoContext,
  counts = { global: 0, email: 0, previousOrders: 0 }): PromoResult {
  const fail = (message: string): PromoResult => ({ valid: false, message });
  if (!rules.is_active) return fail("Ce code promo est désactivé.");
  if (!Number.isFinite(context.subtotal) || context.subtotal < 0) return fail("Montant du panier invalide.");
  // The booked slot is French local time, not the time the customer clicks.
  const match = /^(\d{4}-\d{2}-\d{2})T((?:[01]\d|2[0-3]):[0-5]\d)(?::[0-5]\d)?$/.exec(context.scheduledFor);
  if (!match) return fail("Choisissez un horaire avant d’appliquer ce code.");
  const date = match[1];
  const time = match[2];
  const [year, month, day] = date.split('-').map(Number);
  const calendar = new Date(year, month - 1, day, 12);
  if (calendar.getFullYear() !== year || calendar.getMonth() !== month - 1 || calendar.getDate() !== day || time > '23:59') return fail("Horaire invalide.");
  if (rules.restaurant_ids?.length && !rules.restaurant_ids.includes(context.restaurantId)) return fail("Ce code n’est pas valable dans ce restaurant.");
  if (rules.order_types?.length && !rules.order_types.includes(context.orderType)) return fail("Ce code n’est pas valable pour ce mode de commande.");
  if (rules.start_date && date < rules.start_date) return fail("Ce code n’est pas encore valable pour cette date.");
  if (rules.end_date && date > rules.end_date) return fail("Ce code a expiré pour cette date.");
  if (rules.applicable_days?.length && !rules.applicable_days.includes(calendar.getDay())) return fail("Ce code n’est pas valable pour le jour réservé.");
  if ((rules.start_time && time < rules.start_time.slice(0, 5)) || (rules.end_time && time > rules.end_time.slice(0, 5))) return fail("Ce code n’est pas valable pour l’horaire réservé.");
  if (context.subtotal < (rules.min_order ?? 0)) return fail(`Ce code nécessite au moins ${rules.min_order} € d’articles, hors livraison et pourboire.`);
  if (rules.usage_limit != null && counts.global >= rules.usage_limit) return fail("Ce code a atteint sa limite totale d’utilisation.");
  const firstOrder = rules.first_order_only || rules.code === 'BIENVENUE';
  const emailLimit = rules.code === 'BIENVENUE' ? 1 : rules.per_email_limit;
  if (firstOrder && counts.previousOrders > 0) return fail("Ce code est réservé à votre première commande.");
  if (emailLimit != null && counts.email >= emailLimit) return fail("Vous avez atteint la limite d’utilisation de ce code.");
  const isPercentage = rules.discount_amount == null;
  const value = rules.discount_amount ?? rules.discount_percentage;
  const amount = Math.min(context.subtotal, rules.max_discount ?? Infinity,
    isPercentage ? context.subtotal * value / 100 : value);
  return { valid: true, message: "Code promo appliqué.", discount: value,
    isPercentage, discountAmount: Math.round(amount * 100) / 100,
    maxDiscount: rules.max_discount, verificationNote: rules.verification_note };
}

export function parisScheduledFor(time?: string, eventDate?: string): string {
  if (!time) return '';
  const date = eventDate || new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date());
  return `${date}T${time.slice(0, 5)}:00`;
}