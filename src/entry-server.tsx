import React from 'react';
import {renderToString} from 'react-dom/server';
import {App} from './main';
import {type View} from './seo';
export {views,pathFor,seo,siteUrl,structuredData} from './seo';
export function render(view:View){return renderToString(<App initialView={view}/>);}
