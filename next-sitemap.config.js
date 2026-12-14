const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const articlesDir = path.join(__dirname, 'src/content/articles');

// lastmod for each article comes from its front matter, not from the build time.
const articleLastmod = Object.fromEntries(
  fs
    .readdirSync(articlesDir)
    .filter((name) => name.endsWith('.md'))
    .map((name) => {
      const { data } = matter(fs.readFileSync(path.join(articlesDir, name), 'utf8'));
      return [`/blog/${data.slug}`, new Date(data.updatedAt || data.publishedAt).toISOString()];
    })
);
// The blog index changes whenever its newest article does.
articleLastmod['/blog'] = Object.values(articleLastmod).sort().at(-1);

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://noplisu.com',
  output: 'export',
  outDir: 'out',
  generateRobotsTxt: true,
  autoLastmod: false,
  exclude: ['/rss.xml', '/llms.txt'],
  transform: async (config, loc) => ({
    loc,
    changefreq: config.changefreq,
    priority: config.priority,
    lastmod: articleLastmod[loc],
  }),
};
