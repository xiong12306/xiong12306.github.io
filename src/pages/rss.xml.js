import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

export async function GET(context) {
  const posts = (await getCollection("posts")).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: "熊健的观点",
    description: "对做工具、写代码和用 AI 的看法。",
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
      link: `/posts/${post.id}/`,
    })),
  });
}
