// Adds /blog and every /blog/<slug> from blog.data.ts to prerender-routes.txt and src/sitemap.xml (idempotent).
// Run: npm run blog:sync
const fs = require('fs');
const data = fs.readFileSync('src/app/pages/blog/blog.data.ts', 'utf8').replace(/^\s*\/\/.*$/gm, '');
const posts = [...data.matchAll(/slug:\s*'([^']+)'[\s\S]*?datePublished:\s*'([^']+)'(?:[\s\S]*?dateModified:\s*'([^']+)')?/g)]
  .map(m => ({ slug: m[1], date: m[3] || m[2] }));
const paths = posts.length ? ['/blog', ...posts.map(p => '/blog/' + p.slug)] : [];

const routes = fs.readFileSync('prerender-routes.txt', 'utf8').replace(/\s+$/, '').split(/\r?\n/);
const at = routes.indexOf('/404') >= 0 ? routes.indexOf('/404') : routes.length;
routes.splice(at, 0, ...paths.filter(p => !routes.includes(p)));
fs.writeFileSync('prerender-routes.txt', routes.join('\n') + '\n');

let sm = fs.readFileSync('src/sitemap.xml', 'utf8');
const latest = posts.map(p => p.date).sort().pop();
const add = paths.filter(p => !sm.includes(`<loc>https://www.oneinsure.com${p}</loc>`)).map(p => {
  const d = p === '/blog' ? latest : posts.find(x => '/blog/' + x.slug === p).date;
  return `  <url>\n       <loc>https://www.oneinsure.com${p}</loc>\n       <lastmod>${d}</lastmod>\n       <priority>${p === '/blog' ? '0.7000' : '0.6000'}</priority>\n  </url>\n`;
}).join('');
sm = sm.replace('</urlset>', add + '</urlset>');
fs.writeFileSync('src/sitemap.xml', sm);
console.log('Synced:', paths.length ? paths.join(', ') : '(no posts yet, nothing added)');
