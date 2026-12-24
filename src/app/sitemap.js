import { blogs } from "../data/blogs";
import { destinations } from "../data/destinations";
import { packages } from "../data/packages";
import { themes } from "../data/themes";
import { siteUrl } from "../config/seo";

const staticPaths = ["/", "/about", "/contact", "/destinations", "/packages", "/themes", "/blog", "/faqs", "/terms", "/privacy", "/cancellation-policy"];

export default function sitemap() {
  const paths = [
    ...staticPaths,
    ...packages.map(item => `/packages/${item.slug}`),
    ...destinations.map(destination => `/holidays/${destination.slug}-holiday-packages`),
    ...themes.map(theme => `/themes/${theme.slug}`),
    ...blogs.map(article => `/blog/${article.slug}`),
  ];

  return paths.map(path => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: path === "/" || ["/blog", "/packages", "/destinations"].includes(path) ? "weekly" : "monthly",
    priority: path === "/" ? 1 : staticPaths.includes(path) ? 0.7 : 0.6,
  }));
}
