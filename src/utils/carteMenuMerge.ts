import type { MenuCategory } from "@/types";

const key = (s: string) =>
  (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim().toLowerCase();

/**
 * Notre carte : un produit apparaît s'il est actif dans au moins un restaurant.
 * L'ordre des rubriques suit le premier menu (Châteaurenard) ; les rubriques
 * propres aux autres restaurants sont insérées après leur rubrique précédente.
 * Un produit présent dans plusieurs restaurants n'apparaît qu'une fois (version du premier menu actif).
 */
export function mergeCarteMenus(menus: MenuCategory[][]): MenuCategory[] {
  const order: string[] = [];
  const byKey = new Map<string, MenuCategory>();

  for (const menu of menus) {
    let previous: string | null = null;
    for (const category of menu) {
      const k = key(category.name);
      const activeItems = category.items.filter(item => item.isNew !== false);
      let target = byKey.get(k);
      if (!target) {
        target = { ...category, items: [] };
        byKey.set(k, target);
        order.splice(previous ? order.indexOf(previous) + 1 : 0, 0, k);
      }
      const seen = new Set(target.items.map(i => key(i.name)));
      for (const item of activeItems) {
        if (!seen.has(key(item.name))) {
          target.items.push(item);
          seen.add(key(item.name));
        }
      }
      previous = k;
    }
  }

  return order
    .map(k => byKey.get(k)!)
    .map(c => ({ ...c, name: c.name.replace(/\s+Rolls$/i, "").trim() }))
    .filter(c => c.items.length > 0);
}
