import { test, expect } from "bun:test";
import { mergeCarteMenus } from "../src/utils/carteMenuMerge";

const item = (name: string, active = true) => ({ id: name, name, price: 1, isNew: active }) as any;
const cat = (name: string, items: any[]) => ({ id: name, name, description: "", items }) as any;

test("un produit actif dans un seul des deux restaurants apparaît sur la carte", () => {
  const chato = [cat("DUO MONTAGNARD", [item("DUO MONTAGNARD", false)]), cat("Boissons", [item("Coca-Cola")])];
  const smdc = [cat("DUO MONTAGNARD ", [item("DUO MONTAGNARD")]), cat("Boissons", [item("Coca-Cola")])];
  const merged = mergeCarteMenus([chato, smdc]);
  expect(merged.map(c => c.name.trim())).toEqual(["DUO MONTAGNARD", "Boissons"]);
  expect(merged[0].items.map(i => i.name)).toEqual(["DUO MONTAGNARD"]);
  expect(merged[1].items).toHaveLength(1);
});

test("un produit désactivé dans les deux restaurants n'apparaît pas", () => {
  const merged = mergeCarteMenus([[cat("Boissons", [item("Orangina", false)])], [cat("Boissons", [item("Orangina", false)])]]);
  expect(merged).toEqual([]);
});
