import { BlogPost } from "@/data/blog-types";
import { BLOG_POSTS_PART1 } from "@/data/blog-part1";
import { BLOG_POSTS_PART2 } from "@/data/blog-part2";

export type { BlogPost, BlogSection } from "@/data/blog-types";

export const ALL_BLOG_POSTS: BlogPost[] = [...BLOG_POSTS_PART1, ...BLOG_POSTS_PART2];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return ALL_BLOG_POSTS.find((p) => p.slug === slug);
}

/**
 * Returns all sub-topic blog articles supporting a specific Cornerstone Service Page.
 */
export function getBlogPostsByService(serviceSlug: string): BlogPost[] {
  return ALL_BLOG_POSTS.filter((p) => p.cornerstoneServiceSlug === serviceSlug);
}

/**
 * Returns sibling sub-topic articles in the same Cornerstone cluster (lateral interlinking).
 */
export function getSiblingBlogPosts(currentSlug: string, serviceSlug: string): BlogPost[] {
  return ALL_BLOG_POSTS.filter(
    (p) => p.cornerstoneServiceSlug === serviceSlug && p.slug !== currentSlug,
  );
}
