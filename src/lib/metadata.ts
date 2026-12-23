import type { Metadata } from "next";

import { site } from "@/data/site";

export function pageMetadata(page: { title: string; description: string; path: string }): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: `${page.title} | ${site.name}`,
      description: page.description,
      url: page.path,
      images: ["/opengraph-image"],
    },
  };
}
