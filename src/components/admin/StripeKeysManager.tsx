import { Shield, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const StripeKeysManager = () => (
  <section className="space-y-4">
    <h2 className="flex items-center gap-2 text-xl font-semibold"><Shield className="h-5 w-5" />Clés Stripe</h2>
    <p className="text-muted-foreground">Les clés privées ne sont plus consultables ni modifiables depuis le site.</p>
    <p className="text-muted-foreground">Les nouvelles clés se renseignent dans les secrets Supabase, séparément pour chaque restaurant.</p>
    <Button asChild><a href="https://supabase.com/dashboard/project/tdykegnmomyyucbhslok/settings/functions" target="_blank" rel="noopener noreferrer"><ExternalLink className="mr-2 h-4 w-4" />Ouvrir les secrets Supabase</a></Button>
  </section>
);

export default StripeKeysManager;
