export const stripeSecretName = (restaurantId: string): string | undefined => {
  if (restaurantId === '11111111-1111-1111-1111-111111111111') return 'STRIPE_SECRET_KEY_CHATEAURENARD';
  if (restaurantId === '22222222-2222-2222-2222-222222222222') return 'STRIPE_SECRET_KEY_ST_MARTIN';
  return undefined;
};

// Server-only. Never include the result in a browser response or log.
export async function resolveStripeKey(client: any, restaurantId: string): Promise<string | undefined> {
  const name = stripeSecretName(restaurantId);
  if (!name) return undefined;
  const configured = Deno.env.get(name);
  if (configured) return configured;
  // Keep existing payments working while the exposed provider keys are rotated.
  const { data, error } = await client.from('restaurants_private').select('settings').eq('id', restaurantId).single();
  if (!error && typeof data?.settings?.stripe_secret_key === 'string' && data.settings.stripe_secret_key) {
    return data.settings.stripe_secret_key;
  }
  // Deployment transition only: the migration replaces this with a sanitized view.
  const { data: legacy } = await client.from('restaurants').select('settings').eq('id', restaurantId).single();
  return legacy?.settings?.stripe_secret_key || Deno.env.get('STRIPE_SECRET_KEY');
}