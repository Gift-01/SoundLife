import type { MetadataRoute } from "next";

import { policies } from "@/data/policies";
import { mainNavigation, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const approvedPolicies = Object.values(policies).filter((policy) => policy.status === "approved");
  const paths = [
    ...mainNavigation.map(({ href }) => href),
    "/booking",
    "/faq",
    ...approvedPolicies.map(({ path }) => path),
  ];

  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
