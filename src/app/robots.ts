import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Keep preview/branch deployments out of search results.
  // Netlify sets CONTEXT ("production", "deploy-preview", "branch-deploy");
  // Vercel sets VERCEL_ENV. Anywhere else, treat the build as production.
  const env = process.env.CONTEXT ?? process.env.VERCEL_ENV;
  const isProduction = env ? env === "production" : true;
  return {
    rules: isProduction ? [{ userAgent: "*", allow: "/", disallow: "/api/" }] : [{ userAgent: "*", disallow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
