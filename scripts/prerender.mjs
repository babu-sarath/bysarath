import {readFile,writeFile} from 'node:fs/promises';
import {views,pathFor,seo,siteUrl,structuredData,render} from '../.prerender/entry-server.js';
const template=await readFile('dist/index.html','utf8');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
for(const view of views){
 const {title,description}=seo[view],url=siteUrl+pathFor(view);
 const html=template.replace(/<title>[^<]*<\/title>/,'<title>'+esc(title)+'</title>').replace('<!-- SEO_META -->',[
 '<meta name="description" content="'+esc(description)+'">',
 '<link rel="canonical" href="'+esc(url)+'">',
 '<meta property="og:type" content="website">',
 '<meta property="og:site_name" content="By Sarath">',
 '<meta property="og:title" content="'+esc(title)+'">',
 '<meta property="og:description" content="'+esc(description)+'">',
 '<meta property="og:url" content="'+esc(url)+'">',
 '<meta name="twitter:card" content="summary">',
 '<meta name="twitter:title" content="'+esc(title)+'">',
 '<meta name="twitter:description" content="'+esc(description)+'">',
 '<script type="application/ld+json">'+JSON.stringify(structuredData(view)).replace(/</g,'\\u003c')+'</script>'
 ].join('\n')).replace('<div id="root"></div>','<div id="root" data-view="'+view+'">'+render(view)+'</div>');
 if(!html.includes('data-view="'+view+'"')||!html.includes('rel="canonical"'))throw new Error('Prerender template mismatch: '+view);
 await writeFile('dist/'+(view==='studio'?'index':view)+'.html',html);
 console.log('Pre-rendered '+pathFor(view));
}
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+siteUrl+'/sitemap.xml\n');
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+views.map(v=>'<url><loc>'+esc(siteUrl+pathFor(v))+'</loc></url>').join('')+'</urlset>\n');
