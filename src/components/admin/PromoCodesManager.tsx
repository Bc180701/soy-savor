import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Trash2, Plus, Edit } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";
import { PromoCodeConditions, promoDefaults } from './PromoCodeConditions';
import type { PromoRules } from '../../../supabase/functions/_shared/promoCodeRules';

interface PromoCode extends PromoRules {
  id: string;
  code: string;
  discount_percentage: number;
  is_active: boolean;
  usage_limit: number | null;
  used_count: number;
  created_at: string;
}

const PromoCodesManager = () => {
  const [promoCodes, setPromoCodes] = useState<PromoCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCode, setEditingCode] = useState<PromoCode | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState<PromoRules>({ ...promoDefaults });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadPromoCodes();
  }, []);

  const loadPromoCodes = async () => {
    try {
      setLoading(true);
      const [codes, usage] = await Promise.all([
        supabase.from('promotion_codes').select('*').order('created_at', { ascending: false }),
        supabase.rpc('get_promo_code_usage_counts'),
      ]);
      if (codes.error) throw codes.error;
      if (usage.error) throw usage.error;
      const counts = new Map((usage.data ?? []).map(row => [row.code, Number(row.uses)]));
      setPromoCodes((codes.data ?? []).map(row => ({ ...row, used_count: counts.get(row.code) ?? 0 })));
    } catch (error) {
      console.error('Erreur lors du chargement des codes promo:', error);
      toast({
        title: "Erreur",
        description: "Impossible de charger les codes promo",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ ...promoDefaults });
    setEditingCode(null);
  };

  const handleEdit = (promoCode: PromoCode) => {
    setEditingCode(promoCode);
    setFormData({ ...promoDefaults, ...promoCode });
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.code.trim()) {
      toast({
        title: "Erreur",
        description: "Veuillez entrer un code promo",
        variant: "destructive"
      });
      return;
    }

    if ((!!formData.start_time !== !!formData.end_time) ||
      (formData.start_time && formData.end_time && formData.start_time > formData.end_time) ||
      (formData.start_date && formData.end_date && formData.start_date > formData.end_date)) {
      toast({ title: 'Période invalide', description: 'Vérifiez les dates et renseignez les deux horaires dans l’ordre.', variant: 'destructive' });
      return;
    }
    const payload: PromoRules = {
      code: formData.code, is_active: formData.is_active, discount_percentage: formData.discount_percentage,
      discount_amount: formData.discount_amount, max_discount: formData.max_discount, min_order: formData.min_order,
      restaurant_ids: formData.restaurant_ids, applicable_days: formData.applicable_days,
      start_time: formData.start_time, end_time: formData.end_time, start_date: formData.start_date,
      end_date: formData.end_date, order_types: formData.order_types, usage_limit: formData.usage_limit,
      per_email_limit: formData.per_email_limit, first_order_only: formData.first_order_only,
      verification_note: formData.verification_note,
    };
    payload.code = formData.code.trim().toUpperCase();
    if (payload.code === 'BIENVENUE') { payload.first_order_only = true; payload.per_email_limit = 1; }
    setSaving(true);
    try {
      if (editingCode) {
        const { error } = await supabase
          .from('promotion_codes')
          .update(payload)
          .eq('id', editingCode.id);

        if (error) throw error;

        toast({
          title: "Succès",
          description: "Code promo mis à jour"
        });
      } else {
        const { error } = await supabase
          .from('promotion_codes')
          .insert(payload);

        if (error) throw error;

        toast({
          title: "Succès",
          description: "Code promo créé"
        });
      }

      setIsDialogOpen(false);
      resetForm();
      loadPromoCodes();
    } catch (error: any) {
      console.error('Erreur:', error);
      toast({
        title: "Erreur",
        description: error.message?.includes('duplicate') 
          ? "Ce code existe déjà" 
          : "Impossible de sauvegarder le code promo",
        variant: "destructive"
      });
    } finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce code promo ?')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('promotion_codes')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Succès",
        description: "Code promo supprimé"
      });
      loadPromoCodes();
    } catch (error) {
      console.error('Erreur:', error);
      toast({
        title: "Erreur",
        description: "Impossible de supprimer le code promo",
        variant: "destructive"
      });
    }
  };

  const toggleActive = async (promoCode: PromoCode) => {
    try {
      const { error } = await supabase
        .from('promotion_codes')
        .update({ is_active: !promoCode.is_active })
        .eq('id', promoCode.id);

      if (error) throw error;
      loadPromoCodes();
    } catch (error) {
      console.error('Erreur:', error);
      toast({
        title: "Erreur",
        description: "Impossible de modifier le statut",
        variant: "destructive"
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="h-8 w-8 rounded-full border-2 border-t-transparent border-gold-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Codes promotionnels</h3>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nouveau code
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-2xl max-h-[90dvh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingCode ? 'Modifier le code promo' : 'Créer un code promo'}
              </DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="code">Code *</Label>
                <Input
                  id="code"
                  value={formData.code}
                  onChange={(e) => setFormData(prev => ({ ...prev, code: e.target.value.toUpperCase() }))}
                  placeholder="Ex: BIENVENUE10"
                  className="uppercase"
                  required
                />
              </div>

              <div>
                <Label className="flex items-center gap-3 mb-3"><Switch checked={formData.discount_amount != null} onCheckedChange={checked => setFormData(prev => ({ ...prev, discount_amount: checked ? 5 : null }))} />Réduction en euros</Label>
                <Label htmlFor="discount">{formData.discount_amount == null ? 'Réduction (%)' : 'Réduction (€)'}</Label>
                <Input
                  id="discount"
                  type="number"
                  min={formData.discount_amount == null ? 1 : 0.01}
                  max={formData.discount_amount == null ? 100 : undefined}
                  step={formData.discount_amount == null ? 1 : 0.01}
                  value={formData.discount_amount ?? formData.discount_percentage}
                  onChange={(e) => setFormData(prev => ({ ...prev, [prev.discount_amount == null ? 'discount_percentage' : 'discount_amount']: Number(e.target.value) }))}
                  required
                />
              </div>

              <div>
                <Label htmlFor="limit">Limite d'utilisation (vide = illimité)</Label>
                <Input
                  id="limit"
                  type="number"
                  min="1"
                  value={formData.usage_limit || ''}
                  onChange={(e) => setFormData(prev => ({ 
                    ...prev, 
                    usage_limit: e.target.value ? parseInt(e.target.value) : null 
                  }))}
                  placeholder="Illimité"
                />
              </div>

              <PromoCodeConditions rules={formData} update={patch => setFormData(prev => ({ ...prev, ...patch }))} />

              <div className="flex items-center space-x-2">
                <Switch
                  checked={formData.is_active}
                  onCheckedChange={(checked) => setFormData(prev => ({ ...prev, is_active: checked }))}
                />
                <Label>Code actif</Label>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Annuler
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving ? 'Enregistrement…' : editingCode ? 'Mettre à jour' : 'Créer'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent className="pt-6">
          {promoCodes.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">Aucun code promo créé</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Réduction</TableHead>
                  <TableHead>Utilisation</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {promoCodes.map((promo) => (
                  <TableRow key={promo.id}>
                    <TableCell>
                      <code className="bg-muted px-2 py-1 rounded font-mono">
                        {promo.code}
                      </code>
                      <p className="text-xs text-muted-foreground mt-2">
                        {promo.applicable_days?.length ? promo.applicable_days.map(d => ['Dim.', 'Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.'][d]).join(' · ') : 'Tous les jours'}
                        {promo.start_time && ` · ${promo.start_time.slice(0, 5)}–${promo.end_time?.slice(0, 5)}`}
                        {promo.min_order ? ` · dès ${promo.min_order} €` : ' · sans minimum'}
                        {` · ${promo.per_email_limit ?? '∞'} / e-mail`}
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">
                        -{promo.discount_amount ?? promo.discount_percentage}{promo.discount_amount == null ? '%' : ' €'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">
                        {promo.used_count} / {promo.usage_limit || '∞'}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Switch
                        checked={promo.is_active}
                        onCheckedChange={() => toggleActive(promo)}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(promo)}
                          aria-label={`Modifier ${promo.code}`}
                          title={`Modifier ${promo.code}`}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(promo.id)}
                          className="text-destructive hover:text-destructive"
                          aria-label={`Supprimer ${promo.code}`}
                          title={`Supprimer ${promo.code}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PromoCodesManager;
