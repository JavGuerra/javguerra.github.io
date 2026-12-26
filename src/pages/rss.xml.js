import siteConfig from '@/siteConfig.json';
import rss from '@astrojs/rss';
import { getSortedPosts } from '@/scripts/postsUtils';
import { getRssItems } from '@/scripts/rssUtils';

export async function GET(context) {
  const allPosts = await getSortedPosts();

  const items = await getRssItems(allPosts.slice(0, siteConfig.RSSPosts), context.site);

  const feedUrl = new URL(context.url.pathname, context.site).href;

  return rss({
    title: `${siteConfig.title} | Blog`,
    description: siteConfig.description,
    site: context.site,
    items,
    customData: `<atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />`,
    xmlns: {
      content: 'http://purl.org/rss/1.0/modules/content/',
      atom: 'http://www.w3.org/2005/Atom',
    },
  });
}