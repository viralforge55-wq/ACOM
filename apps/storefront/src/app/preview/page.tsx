import type { Metadata } from "next";
import { Model1Home } from "@/components/Model1Home";
import { DROPSHIP_LAUNCH_CATALOG } from "@/lib/dropship_catalog";

export const metadata: Metadata = {
  title: "ACOM — Everyday Utility. Engineered to Last.",
  description:
    "5 verified smart gadgets with zero-advance Cash on Delivery across India via Shadowfax.",
};

export default function PreviewPage() {
  return <Model1Home products={DROPSHIP_LAUNCH_CATALOG} />;
}
