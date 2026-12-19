import { BASE_URL as CONFIG_BASE_URL } from "@/lib/config";
import { client } from "@/lib/sanity/client";
import { MARKETS } from "@/lib/seo/keyword-matrix";
import { paths } from "@/lib/seo/metadata";
import type { MetadataRoute } from "next";

const BASE_URL = CONFIG_BASE_URL.replace(/\/$/, "");

// Regenerate the sitemap hourly (ISR) so new blog posts appear quickly.
export const revalidate = 3600;

// Bump this date when you ship real content/template changes.
const CONTENT_UPDATED = new Date("2026-10-15");

interface SanityBlogPost {
  slug: string;
  lastModified: string;
}

const entry = (
  path: string,
  lastModified: Date = CONTENT_UPDATED,
): MetadataRoute.Sitemap[number] => ({
  url: `${BASE_URL}${path}`,
  lastModified,
});

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // 1. Blog posts from Sanity (real last-modified dates)
  let blogPosts: SanityBlogPost[] = [];
  try {
    blogPosts = await client.fetch<SanityBlogPost[]>(
      `*[_type == "post" && defined(slug.current)] {
        "slug": slug.current,
        "lastModified": coalesce(_updatedAt, _createdAt)
      }`,
    );
  } catch (error) {
    console.error("Failed to fetch blog posts for sitemap:", error);
  }

  // 2. Static pages
  const staticPages = [
    "",
    "/about",
    "/privacy",
    "/terms",
    "/cookies",
    "/earn",
    "/blog",
  ].map((p) => entry(p));

  // 3. Live track pages (5 live tracks only — coming-soon slugs excluded)
  const LIVE_TRACK_SLUGS = [
    "chatting",
    "chat-moderation",
    "data-labelling",
    "surveys",
    "hotel-reviews",
  ];
  const trackPages = LIVE_TRACK_SLUGS.map((slug) => entry(`/earn/${slug}`));

  // 4. Programmatic country pages
  const countryPages = MARKETS.map((m) => entry(paths.country(m)));

  // 5. Blog
  const blogPages = blogPosts.map((post) =>
    entry(paths.blog(post.slug), new Date(post.lastModified)),
  );

  // 6. De-duplicate by URL
  const all = [...staticPages, ...trackPages, ...countryPages, ...blogPages];
  return Array.from(new Map(all.map((e) => [e.url, e])).values());
}
