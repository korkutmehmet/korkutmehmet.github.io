import rss from "@astrojs/rss"

import { getPosts } from "@utils/getContent"
import { config } from "@parseConfig"

export async function GET(context) {
  const posts = await getPosts()

  return rss({
    title: config.site.title,
    description: config.site.description,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      link: `/blog/${post.id}/`,
      pubDate: post.data.date,
    })),
    customData: `<language>${config.site.locale}</language>`,
  })
}