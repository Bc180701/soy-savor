import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.43.0';
import { validatePromo } from '../_shared/validatePromo.ts';
const headers = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Content-Type': 'application/json' };
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers });
  try {
    const body = await req.json();
    if (typeof body.code !== 'string' || typeof body.email !== 'string' || typeof body.scheduledFor !== 'string' || typeof body.restaurantId !== 'string' || typeof body.orderType !== 'string') {
      return new Response(JSON.stringify({ valid: false, message: "Informations de commande manquantes." }), { headers, status: 400 });
    }
    const url = Deno.env.get('SUPABASE_URL');
    const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!url || !key) throw new Error('Missing server configuration');
    const result = await validatePromo(createClient(url, key), body.code, body.email, body);
    return new Response(JSON.stringify(result), { headers });
  } catch {
    return new Response(JSON.stringify({ valid: false, message: "Impossible de vérifier le code pour le moment. Réessayez." }), { headers, status: 503 });
  }
});