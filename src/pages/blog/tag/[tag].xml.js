import siteConfig from '@/siteConfig.json';
import rss from '@astrojs/rss';
import { getPosts } from '@/scripts/postsUtils';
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

  const allPosts = await getPosts();
  const posts = allPosts.filter(
    (post) => post.data.tags && post.data.tags.includes(tag)
  );

  const items = await getRssItems(posts, context.site);

  return rss({
    title: `${siteConfig.title} | Entradas sobre «${tag}»`,
    description: `Feed RSS de publicaciones etiquetadas con ${tag}`,
    site: context.site,
    items,
    xmlns: {
      content: 'http://purl.org/rss/1.0/modules/content/',
    },
  });
}