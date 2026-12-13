import type { MetadataRoute } from "next";
import { siteUrl } from "~/config/site";
import { getPosts } from "~/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/blog", "/uses", "/books"].map((route) => ({
    url: `${siteUrl}${route}`,
  }));

  // lastModified gives Google a freshness signal for each post.
  const posts = getPosts().map(({ slug, date }) => ({
    url: `${siteUrl}/blog/${slug}`,
    lastModified: date,
  }));

  return [...pages, ...posts];
}
