import siteConfig from '@/siteConfig.json';
import rss from '@astrojs/rss';
import { getSortedPosts } from '@/scripts/postsUtils';
import { getRssItems } from '@/scripts/rssUtils';

export async function GET(context) {
  const allPosts = await getSortedPosts();

  const items = await getRssItems(allPosts, context.site);

  return rss({
    title: `${siteConfig.title} | Blog`,
    description: siteConfig.description,
    site: context.site,
    items,
    xmlns: {
      content: 'http://purl.org/rss/1.0/modules/content/',
    },
  });
}