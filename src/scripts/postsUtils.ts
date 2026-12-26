import { getCollection } from 'astro:content';
import { getPostSlug } from '@/scripts/urlUtils';

const postsPromise = getCollection('posts');

const sortedPostsPromise = postsPromise.then(posts => 
  posts.toSorted((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())
);

export async function getPosts() {
  return await postsPromise;
}

export async function getSortedPosts() {
  return await sortedPostsPromise;
}

export async function getSortedPostsData(
    { includeFirstParagraph = true } = {}
) {
    const sortedPosts = await sortedPostsPromise;

    if (sortedPosts.length === 0) return [];

    return sortedPosts.map((post, index) => {
        const title = index === 0 && !post.data.title.startsWith('Nuevo: ')
            ? `Nuevo: ${post.data.title}`
            : post.data.title;

        return {
            frontmatter: {
                title,
                description: post.data.description,
                author: post.data.author,
                pubDate: post.data.pubDate,
                coverImage: post.data.coverImage,
            },
            href: getPostSlug(post),
            ...(includeFirstParagraph && {
                firstParagraph: post.body
                    ? formatExcerpt(post.body.split('\n\n')[0])
                    : '',
            }),
        };
    });
}

export async function getNewPost() {
  const sortedPosts = await getSortedPostsData();

  return sortedPosts[0] ?? null;
}

function formatExcerpt(text: string) {
  const codes: string[] = [];

  return text
    // 1. Aparta el código y deja un marcador
    .replace(/`+([^`]+)`+/g, (_, code) => `%%${codes.push(code) - 1}%%`)
    // 2. Formato del resto del texto
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/(?<![\p{L}\p{N}_])_(.+?)_(?![\p{L}\p{N}_])/gu, '<em>$1</em>')
    // 3. Devuelve el código a su sitio
    .replace(/%%(\d+)%%/g, (_, i) =>
      `<code>${codes[i]
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')}</code>`);
}