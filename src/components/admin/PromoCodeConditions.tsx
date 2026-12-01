import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { supabase } from '@/integrations/supabase/client';
import type { PromoRules } from '../../../supabase/functions/_shared/promoCodeRules';

export const promoDefaults: PromoRules = { code: '', is_active: true, discount_percentage: 10,
  discount_amount: null, max_discount: null, min_order: 0, restaurant_ids: [], applicable_days: [],
  start_time: null, end_time: null, start_date: null, end_date: null, order_types: [],
  usage_limit: null, per_email_limit: 1, first_order_only: false, verification_note: '' };

export function PromoCodeConditions({ rules, update }: { rules: PromoRules; update: (patch: Partial<PromoRules>) => void }) {
  const [restaurants, setRestaurants] = useState<{ id: string; name: string }[]>([]);
  const [restaurantError, setRestaurantError] = useState(false);
  useEffect(() => {
    let active = true;
    supabase.from('restaurants').select('id,name').order('name').then(({ data, error }) => {
      if (active) { setRestaurants(data ?? []); setRestaurantError(!!error); }
    });
    return () => { active = false; };
  }, []);
  const toggle = <T,>(values: T[], value: T) => values.includes(value) ? values.filter(v => v !== value) : [...values, value];
  const numeric = (key: 'min_order' | 'max_discount' | 'per_email_limit', label: string, minimum: number) => (
    <div className="space-y-1"><Label htmlFor={`promo-${key}`}>{label}</Label><Input id={`promo-${key}`} type="number" min={minimum}
      step={key === 'per_email_limit' ? 1 : '0.01'} value={rules[key] ?? ''} placeholder={key === 'min_order' ? '0' : 'Illimité'}
      onChange={e => update({ [key]: e.target.value === '' ? (key === 'min_order' ? 0 : null) : Number(e.target.value) })} /></div>
  );
  return <div className="space-y-5 border-t pt-4">
    <div className="grid gap-4 sm:grid-cols-2">
      {numeric('min_order', 'Minimum d’articles (€) — hors livraison', 0)}
      {numeric('max_discount', 'Plafond de réduction (€)', 0.01)}
    </div>
    <fieldset className="space-y-2"><legend className="font-medium">Restaurants — aucun coché = tous</legend>
      {restaurantError && <p className="text-sm text-destructive">Impossible de charger les restaurants. Rouvrez le formulaire.</p>}
      <div className="flex flex-wrap gap-4">{restaurants.map(r => <Label key={r.id} className="flex items-center gap-2">
        <Checkbox checked={rules.restaurant_ids?.includes(r.id)} onCheckedChange={() => update({ restaurant_ids: toggle(rules.restaurant_ids ?? [], r.id) })} />{r.name}
      </Label>)}</div>
    </fieldset>
    <fieldset className="space-y-2"><legend className="font-medium">Modes de commande — aucun coché = tous</legend>
      <div className="flex flex-wrap gap-4">{[['pickup', 'À emporter'], ['delivery', 'Livraison'], ['dine_in', 'Sur place']].map(([value, label]) =>
        <Label key={value} className="flex items-center gap-2"><Checkbox checked={rules.order_types?.includes(value)} onCheckedChange={() => update({ order_types: toggle(rules.order_types ?? [], value) })} />{label}</Label>)}</div>
    </fieldset>
    <fieldset className="space-y-3"><legend className="font-medium">Jours et horaires de livraison / retrait réservés</legend>
      <div className="flex flex-wrap gap-x-4 gap-y-3">{['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'].map((day, index) =>
        <Label key={day} className="flex items-center gap-2"><Checkbox checked={rules.applicable_days?.includes(index)} onCheckedChange={() => update({ applicable_days: toggle(rules.applicable_days ?? [], index) })} />{day}</Label>)}</div>
      <p className="text-sm text-muted-foreground">Aucun jour coché = tous les jours.</p>
      <div className="grid grid-cols-2 gap-4">{(['start_time', 'end_time'] as const).map((key, i) => <div key={key} className="space-y-1">
        <Label htmlFor={`promo-${key}`}>{i === 0 ? 'À partir de' : 'Jusqu’à (inclus)'}</Label><Input id={`promo-${key}`} type="time" value={rules[key]?.slice(0, 5) ?? ''} onChange={e => update({ [key]: e.target.value || null })} />
      </div>)}</div>
    </fieldset>
    <div className="grid grid-cols-2 gap-4">{(['start_date', 'end_date'] as const).map((key, i) => <div key={key} className="space-y-1">
      <Label htmlFor={`promo-${key}`}>{i === 0 ? 'Première date réservée' : 'Dernière date réservée'}</Label><Input id={`promo-${key}`} type="date" value={rules[key] ?? ''} onChange={e => update({ [key]: e.target.value || null })} />
    </div>)}</div>
    {numeric('per_email_limit', 'Utilisations par adresse e-mail (vide = illimité)', 1)}
    <Label className="flex items-center gap-3"><Switch disabled={rules.code === 'BIENVENUE'} checked={rules.first_order_only || rules.code === 'BIENVENUE'} onCheckedChange={value => update({ first_order_only: value })} />Réservé à la première commande</Label>
    <div className="space-y-1"><Label htmlFor="promo-verification">Justificatif à présenter (facultatif)</Label><Input id="promo-verification" maxLength={300} placeholder="Ex. Présentez votre badge AXEAU au retrait." value={rules.verification_note ?? ''} onChange={e => update({ verification_note: e.target.value })} /></div>
  </div>;
}