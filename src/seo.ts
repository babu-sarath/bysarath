export type View='studio'|'work'|'services'|'contact';
export const views:View[]=['studio','work','services','contact'];
export const siteUrl=(import.meta.env.VITE_SITE_URL||'https://by-sarath-portfolio.vercel.app').replace(/\/$/,'');
export const pathFor=(view:View)=>view==='studio'?'/':'/'+view;
export function viewFromLocation(path:string,hash=''):View{const old=hash.slice(1) as View;if(views.includes(old))return old;const value=path.replace(/^\/+|\/+$/g,'') as View;return views.includes(value)?value:'studio';}
export const seo:Record<View,{title:string;description:string}>={
 studio:{title:'By Sarath | Freelance Web Designer & Developer in Bengaluru',description:'Custom web design and React development for businesses, creative studios and professionals. Based in Bengaluru, India, working with clients anywhere.'},
 work:{title:'Website Design Portfolio & Selected Work | By Sarath',description:'Explore website projects and design concepts for fitness, architecture, dance and personal branding by independent web designer and developer Sarath.'},
 services:{title:'Custom Website Design & Development Services | By Sarath',description:'Custom business websites, redesigns, landing pages, portfolios, responsive React development, hosting and domain setup from an independent web developer.'},
 contact:{title:'Start a Website Project | Contact By Sarath',description:'Discuss your new business website, redesign, landing page or personal portfolio with Sarath, an independent web designer and developer in Bengaluru.'}
};
export function structuredData(view:View){const person={'@type':'Person','@id':siteUrl+'/#sarath',name:'Sarath',alternateName:'By Sarath',jobTitle:'Independent Web Designer and Developer',url:siteUrl+'/',sameAs:['https://github.com/babu-sarath']};const web={'@type':'WebSite','@id':siteUrl+'/#website',name:'By Sarath',url:siteUrl+'/',publisher:{'@id':person['@id']}};const page={'@type':'WebPage','@id':siteUrl+pathFor(view)+'#page',url:siteUrl+pathFor(view),name:seo[view].title,description:seo[view].description,isPartOf:{'@id':web['@id']},about:{'@id':person['@id']}};return {'@context':'https://schema.org','@graph':[person,web,page]};}
