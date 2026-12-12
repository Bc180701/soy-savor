import { beforeEach, describe, expect, test } from 'bun:test';
import { resolveStripeKey, stripeSecretName } from '../supabase/functions/_shared/stripeKey';

const chato = '11111111-1111-1111-1111-111111111111';
const stMartin = '22222222-2222-2222-2222-222222222222';
const environment = new Map<string, string>();
const runtime = globalThis as unknown as { Deno: { env: { get: (name: string) => string | undefined } } };
runtime.Deno = { env: { get: name => environment.get(name) } };
beforeEach(() => environment.clear());

function clientFor(privateValue: string | undefined) {
  return { from: (table: string) => ({ select: () => ({ eq: () => ({ single: async () => ({
    data: table === 'restaurants_private' ? { settings: { stripe_secret_key: privateValue } } : { settings: {} },
    error: null,
  }) }) }) }) };
}

describe('server-only restaurant payment configuration', () => {
  test('maps the two restaurants to separate runtime secrets', () => {
    expect(stripeSecretName(chato)).toBe('STRIPE_SECRET_KEY_CHATEAURENARD');
    expect(stripeSecretName(stMartin)).toBe('STRIPE_SECRET_KEY_ST_MARTIN');
  });
  test('prefers the replacement secret over the protected legacy configuration', async () => {
    environment.set('STRIPE_SECRET_KEY_CHATEAURENARD', 'synthetic-replacement');
    expect(await resolveStripeKey(clientFor('synthetic-legacy'), chato)).toBe('synthetic-replacement');
  });
  test('preserves legacy payment configuration until replacement', async () => {
    expect(await resolveStripeKey(clientFor('synthetic-legacy'), stMartin)).toBe('synthetic-legacy');
  });
  test('never uses another restaurant configuration for unknown IDs', async () => {
    environment.set('STRIPE_SECRET_KEY', 'synthetic-default');
    expect(await resolveStripeKey(clientFor('synthetic-legacy'), 'unknown')).toBeUndefined();
  });
  test('does not mix the two restaurant replacements', async () => {
    environment.set('STRIPE_SECRET_KEY_CHATEAURENARD', 'synthetic-chato');
    environment.set('STRIPE_SECRET_KEY_ST_MARTIN', 'synthetic-st-martin');
    expect(await resolveStripeKey(clientFor(undefined), stMartin)).toBe('synthetic-st-martin');
  });
  test('uses a rotated API key saved in the webhook-secret slot before the expired legacy key', async () => {
    environment.set('STRIPE_WEBHOOK_SECRET_CHATEAURENARD', 'sk_live_synthetic');
    expect(await resolveStripeKey(clientFor('synthetic-legacy'), chato)).toBe('sk_live_synthetic');
  });
  test('never treats a real webhook signing secret as an API key', async () => {
    environment.set('STRIPE_WEBHOOK_SECRET_ST_MARTIN', 'whsec_synthetic');
    expect(await resolveStripeKey(clientFor('synthetic-legacy'), stMartin)).toBe('synthetic-legacy');
  });
});