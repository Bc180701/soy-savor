import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';

export function retiredStripeKeyEndpoint(req: Request): Response {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  return new Response(JSON.stringify({ error: 'Les clés Stripe se gèrent uniquement dans les secrets Supabase.' }), {
    status: 410,
    headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}