import type { Metadata } from "next";
import { Model1Home } from "@/components/Model1Home";
import { DROPSHIP_LAUNCH_CATALOG } from "@/lib/dropship_catalog";

export const metadata: Metadata = {
  title: "ACOM — Everyday Utility. Engineered to Last.",
  description:
    "Curated everyday smart gadgets for homes, cars, and travel — delivered across India.",
};

export default function HomePage() {
  return <Model1Home products={DROPSHIP_LAUNCH_CATALOG} />;
}
