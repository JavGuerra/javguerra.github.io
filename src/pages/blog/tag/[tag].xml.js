import siteConfig from '@/siteConfig.json';
import rss from '@astrojs/rss';
import { getPosts, getSortedPosts } from '@/scripts/postsUtils';
import { getRssItems } from '@/scripts/rssUtils';

export async function getStaticPaths() {
  const allPosts = await getPosts();

  const uniqueTags = [
    ...new Set(allPosts.flatMap((post) => post.data.tags || []))
  ];

  return uniqueTags.map((tag) => ({
    params: { tag },
  }));
}

export async function GET(context) {
  const { tag } = context.params;

  const allPosts = await getSortedPosts();
  const posts = allPosts.filter(
    (post) => post.data.tags && post.data.tags.includes(tag)
  );

  const items = await getRssItems(posts.slice(0, siteConfig.RSSPosts), context.site);

  const feedUrl = new URL(context.url.pathname, context.site).href;

  return rss({
    title: `${siteConfig.title} | Entradas sobre «${tag}»`,
    description: `Feed RSS de publicaciones etiquetadas con ${tag}`,
    site: context.site,
    items,
    customData: `<atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />`,
    xmlns: {
      content: 'http://purl.org/rss/1.0/modules/content/',
      atom: 'http://www.w3.org/2005/Atom',
    },
  });
}