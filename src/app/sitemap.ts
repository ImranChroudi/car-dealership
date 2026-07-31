import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { vehicles } from "@/data/vehicles";
import { posts as blogPosts } from "@/data/blog";

const base = siteConfig.url;

const staticRoutes: MetadataRoute.Sitemap = [
  { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
  { url: `${base}/inventory`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
  { url: `${base}/luxury-collection`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${base}/electric`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
  { url: `${base}/compare`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  { url: `${base}/finance`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
  { url: `${base}/trade-in`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
  { url: `${base}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  { url: `${base}/testimonials`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  { url: `${base}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
  { url: `${base}/contact`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.5 },
  { url: `${base}/book-test-drive`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const vehicleRoutes: MetadataRoute.Sitemap = vehicles.map((v) => ({
    url: `${base}/inventory/${v.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...vehicleRoutes, ...blogRoutes];
}
