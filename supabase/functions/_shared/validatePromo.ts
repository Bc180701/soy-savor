import { evaluatePromoRules, type PromoContext, type PromoResult, type PromoRules } from './promoCodeRules.ts';

// Only server-side clients may supply this dependency: counts must bypass client RLS.
export async function validatePromo(db: any, code: string, email: string, context: PromoContext): Promise<PromoResult> {
  const normalizedCode = code.trim().toUpperCase();
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedCode || !normalizedEmail) return { valid: false, message: "Renseignez votre adresse e-mail et votre code promo." };
  const { data, error } = await db.from('promotion_codes').select('*').eq('code', normalizedCode).maybeSingle();
  if (error) throw error;
  let rules: PromoRules | null = data;
  if (!rules) {
    const { data: legacy, error: legacyError } = await db.from('promotions').select('*').eq('code', normalizedCode).maybeSingle();
    if (legacyError) throw legacyError;
    if (!legacy) return { valid: false, message: "Code promo invalide." };
    const now = Date.now();
    if (now < Date.parse(legacy.start_date) || now > Date.parse(legacy.end_date)) return { valid: false, message: "Ce code a expiré ou n’est pas encore actif." };
    rules = { code: normalizedCode, is_active: true, discount_percentage: legacy.is_percentage ? legacy.discount : 0,
      discount_amount: legacy.is_percentage ? null : legacy.discount, min_order: legacy.min_order ?? 0,
      per_email_limit: legacy.is_one_time_use ? 1 : null };
  }
  const preliminary = evaluatePromoRules(rules, context);
  if (!preliminary.valid) return preliminary;
  const paid = () => db.from('orders').select('id', { count: 'exact', head: true }).eq('payment_status', 'paid');
  const [global, personal, previous] = await Promise.all([
    paid().eq('promo_code', normalizedCode),
    paid().eq('promo_code', normalizedCode).ilike('client_email', normalizedEmail.replace(/[\\%_]/g, '\\$&')),
    paid().ilike('client_email', normalizedEmail.replace(/[\\%_]/g, '\\$&')),
  ]);
  for (const result of [global, personal, previous]) if (result.error) throw result.error;
  return evaluatePromoRules(rules, context, { global: global.count ?? 0, email: personal.count ?? 0, previousOrders: previous.count ?? 0 });
}