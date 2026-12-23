import type { MetadataRoute } from "next";
import { DROPSHIP_LAUNCH_CATALOG } from "@/lib/dropship_catalog";

const SITE_URL = "https://acom-pearl.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/order",
    "/about",
    "/contact",
    "/terms",
    "/shipping-policy",
    "/return-policy",
    "/privacy-policy",
    "/affiliate-disclosure",
  ];

  const now = new Date();
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/order" ? 0.8 : 0.5,
  }));

  const productEntries: MetadataRoute.Sitemap = DROPSHIP_LAUNCH_CATALOG.map((product) => ({
    url: `${SITE_URL}/shop/${product.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [...staticEntries, ...productEntries];
}
