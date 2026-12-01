
import { supabase } from "@/integrations/supabase/client";

export const checkPostalCodeDelivery = async (postalCode: string, restaurantId?: string): Promise<boolean> => {
  try {
    console.log("🚚 Vérification code postal:", postalCode, "pour restaurant:", restaurantId);
    
    if (!restaurantId) {
      console.log("⚠️ Aucun restaurant spécifié pour la vérification du code postal");
      return false;
    }
    
    const { data, error } = await supabase
      .from('delivery_locations')
      .select('*')
      .eq('postal_code', postalCode)
      .eq('restaurant_id', restaurantId)
      .eq('is_active', true)
      .limit(1); // Limiter à 1 résultat pour éviter les doublons
    
    console.log("🚚 Résultat vérification pour restaurant", restaurantId, ":", { data, error, count: data?.length });
    
    if (error) {
      console.error("❌ Erreur lors de la vérification du code postal:", error);
      return false;
    }
    
    const isValid = data && data.length > 0;
    console.log("✅ Code postal", postalCode, isValid ? "accepté" : "refusé", "pour restaurant", restaurantId);
    return isValid;
    
  } catch (error) {
    console.error("❌ Erreur inattendue lors de la vérification du code postal:", error);
    return false;
  }
};

export const getCitiesForPostalCode = async (postalCode: string, restaurantId: string): Promise<string[]> => {
  try {
    const { data, error } = await supabase
      .from('delivery_locations')
      .select('city')
      .eq('postal_code', postalCode)
      .eq('restaurant_id', restaurantId)
      .eq('is_active', true);

    if (error || !data) return [];

    const uniqueCities = [...new Set(data.map(d => d.city))];
    return uniqueCities.sort();
  } catch {
    return [];
  }
};

export const getDeliveryLocations = async (restaurantId?: string): Promise<{city: string, postalCode: string}[]> => {
  try {
    console.log("📍 Récupération zones de livraison pour restaurant ID:", restaurantId);
    
    if (!restaurantId) {
      console.log("⚠️ Aucun restaurant spécifié - retour tableau vide");
      return [];
    }
    
    // Requête avec DISTINCT pour éviter les doublons
    const { data, error } = await supabase
      .from('delivery_locations')
      .select('city, postal_code, restaurant_id')
      .eq('restaurant_id', restaurantId)
      .eq('is_active', true)
      .order('city', { ascending: true });
    
    console.log("📍 Requête zones pour restaurant", restaurantId);
    console.log("📍 Résultat brut:", { data, error });
    
    if (error) {
      console.error("❌ Erreur Supabase lors de la récupération des zones:", error);
      return [];
    }
    
    if (!data || data.length === 0) {
      console.log("⚠️ Aucune zone de livraison trouvée pour le restaurant", restaurantId);
      
      // Vérifier si le restaurant existe
      const { data: restaurantCheck } = await supabase
        .from('restaurants')
        .select('id, name')
        .eq('id', restaurantId);
      
      console.log("🏪 Vérification existence restaurant:", restaurantCheck);
      return [];
    }
    
    // Créer un Map pour éviter les doublons côté client aussi
    const uniqueZones = new Map();
    data.forEach(location => {
      const key = `${location.city}-${location.postal_code}`;
      if (!uniqueZones.has(key)) {
        uniqueZones.set(key, {
          city: location.city,
          postalCode: location.postal_code
        });
      }
    });
    
    const zones = Array.from(uniqueZones.values());
    
    console.log("🌍 Zones formatées (sans doublons) pour restaurant", restaurantId, ":", zones);
    return zones;
    
  } catch (error) {
    console.error("❌ Erreur inattendue lors de la récupération des zones:", error);
    return [];
  }
};

export const calculateDeliveryFee = (subtotal: number): number => {
  // Free delivery for orders >= 35€, otherwise 5€ delivery fee
  return subtotal >= 35 ? 0 : 5;
};

// Enhanced promo code validation with single-use per email check
export const validatePromoCode = async (code: string, email: string | undefined, context: import('../../supabase/functions/_shared/promoCodeRules').PromoContext): Promise<import('../../supabase/functions/_shared/promoCodeRules').PromoResult> => {
  try {
    const { data, error } = await supabase.functions.invoke('validate-promo-code', {
      body: { ...context, code: code.trim().toUpperCase(), email: email?.trim() || '' },
    });
    if (error || !data) return { valid: false, message: "Impossible de vérifier le code promo. Réessayez." };
    return data;
  } catch {
    return { valid: false, message: "Impossible de vérifier le code promo. Réessayez." };
  }
};

// Track the usage of a promo code by a specific email
export const recordPromoCodeUsage = async (code: string, email: string): Promise<boolean> => {
  try {
    // Insert record of promo code usage
    const { error } = await supabase
      .from('promo_code_usage')
      .insert({ 
        promo_code: code.toUpperCase(),
        user_email: email
      });
    
    if (error) {
      console.error("Error recording promo code usage:", error);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error("Error recording promo code usage:", error);
    return false;
  }
};
