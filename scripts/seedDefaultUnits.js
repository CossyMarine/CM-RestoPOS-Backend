// scripts/seedDefaultUnits.js — run ONCE for existing businesses:
//   node scripts/seedDefaultUnits.js
// Safe to re-run: it only adds defaults a business doesn't already have.
import "dotenv/config";
import mongoose from "mongoose";
import Business from "../models/Business.js";
import { seedDefaultInventoryUnits } from "../utils/defaultUnits.js";

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const businesses = await Business.find({ _bypassTenantGuard: true }).select("name");

  for (const b of businesses) {
    const added = await seedDefaultInventoryUnits(b._id);
    console.log(`${b.name} (${b._id}): added ${added} default unit(s)`);
  }
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
