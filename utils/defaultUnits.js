// utils/defaultUnits.js
// Starter units common in Kenyan kitchens and markets. Seeded once per business;
// the client can delete any of them and add their own via POST /api/inventory/units.
import InventoryUnit from "../models/InventoryUnit.js";

export const DEFAULT_UNITS = [
  { name: "Kilogram", abbreviation: "kg" },
  { name: "Gram", abbreviation: "g" },
  { name: "Litre", abbreviation: "L" },
  { name: "Millilitre", abbreviation: "ml" },
  { name: "Piece", abbreviation: "pc" },
  { name: "Dozen", abbreviation: "doz" },
  { name: "Packet", abbreviation: "pkt" },
  { name: "Bunch", abbreviation: "bunch" },
  { name: "Bottle", abbreviation: "btl" },
  { name: "Can", abbreviation: "can" },
  { name: "Carton", abbreviation: "ctn" },
  { name: "Crate", abbreviation: "crate" },
  { name: "Tray", abbreviation: "tray" },
  { name: "Sack", abbreviation: "sack" },
  { name: "Bag", abbreviation: "bag" },
  { name: "Tin", abbreviation: "tin" },
  { name: "Debe", abbreviation: "debe" },
  { name: "Gorogoro", abbreviation: "gorogoro" },
  { name: "Sachet", abbreviation: "sachet" },
  { name: "Portion", abbreviation: "portion" },
];

// Idempotent: skips any default whose name OR abbreviation the business already
// has (case-insensitive), so it never duplicates a unit the client made themselves.
// Returns how many units were created.
export const seedDefaultInventoryUnits = async (businessId) => {
  if (!businessId) throw new Error("seedDefaultInventoryUnits requires a businessId");

  const existing = await InventoryUnit.find({ businessId }).select("name abbreviation");
  const taken = new Set(
    existing.flatMap((u) => [u.name.trim().toLowerCase(), u.abbreviation.trim().toLowerCase()])
  );

  const toCreate = DEFAULT_UNITS.filter(
    (u) => !taken.has(u.name.toLowerCase()) && !taken.has(u.abbreviation.toLowerCase())
  ).map((u) => ({ ...u, businessId, isDefault: true }));

  if (toCreate.length) await InventoryUnit.insertMany(toCreate);
  return toCreate.length;
};
