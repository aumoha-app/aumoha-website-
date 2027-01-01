import fs from 'node:fs'
import articles from './articles.mjs'
// Run from the repository root. Only the Journal and legal pages are generated.
const navigation=`<a class="skip" href="#main">Skip to content</a><header><a class="brand" href="/"><img src="/aumoha.svg" alt="">AuMoha</a>
<nav id="navigation"><a href="/#pillars">Services</a><a href="/#how">SOS guide</a><a href="/#circle">Mohalla Circle</a><a href="/#partners">Partners</a><a href="/#about">About</a><a href="/guides/">Care guides</a></nav>
<a class="urgent" href="https://aumoha.com/sos">SOS</a><button class="menu" aria-expanded="false" aria-controls="navigation" aria-label="Menu">☰</button></header>`
const directory=`<footer><a href="/">AuMoha</a><a href="/guides/">Care guides</a><a href="mailto:aumohaapp@gmail.com">aumohaapp@gmail.com</a><section class="legal-links" aria-label="Legal"><a href="/privacy/">Privacy Policy</a><a href="/terms/">Terms &amp; Conditions</a></section></footer>`
function page(path,title,desc,body,css='',type='WebPage'){
 const dir='apps/website/public/'+path
 fs.mkdirSync(dir,{recursive:true})
 const back=path.startsWith('guides/')?'':`<a class="back-home" href="/">← Home</a>`
 const schema={'@context':'https://schema.org','@type':type,headline:title,description:desc,publisher:{'@type':'Organization',name:'AuMoha'}}
 fs.writeFileSync(dir+'/index.html',`<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | AuMoha</title><meta name="description" content="${desc}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><script type="application/ld+json">${JSON.stringify(schema)}</script><link rel="icon" href="/aumoha.svg"><link rel="stylesheet" href="/core.css"><link rel="stylesheet" href="/pages.css"><link rel="stylesheet" href="/community.css"><script defer src="/pages.js"></script></head><body>${navigation}<main id="main" class="page ${css}">${back}${body}</main>${directory}</body></html>`)
}
const link=(href,text)=>`<a class="btn" href="${href}">${text} →</a>`
const photos=JSON.parse(fs.readFileSync('website-content/photos.json','utf8'))
const portraits = {
 vet: ['essentials', 'Rabbit beside fresh greens', 'Make a note of any changes in appetite before the appointment.', '0%'],
 foster: ['daily', 'Dog resting by a front door', 'Set aside a quiet place where a foster animal can settle in.', '40%'],
 photography: ['support', 'Ginger cat sitting in sunlight against a plain wall', 'A plain background keeps the animal visible and private details out of frame.', '58%']
}
function articleFigure(pic){
 if (!portraits[pic]) return `<figure>${image(pic,'article')}<figcaption>Photo via <a href="${photos[pic].source}">${photos[pic].provider}</a></figcaption></figure>`
 const [file,alt,caption,focus] = portraits[pic]
 return `<figure><img src="/service-photos/${file}.webp" alt="${alt}" style="object-position:50% ${focus}" fetchpriority="high"><figcaption>${caption}</figcaption></figure>`
}
function image(key,usage){
 const {alt}=photos[key]
 const src='/guide-photos/'+key
 const sizes=usage==='article'?'(max-width: 900px) 90vw, 810px':usage==='lead'?'(max-width: 720px) 90vw, 540px':'(max-width: 720px) 28vw, 180px'
 return `<img src="${src}.jpg" srcset="${src}-small.jpg 540w, ${src}.jpg 1200w" sizes="${sizes}" alt="${usage==='article'?alt:''}" ${usage==='list'?'loading="lazy"':'fetchpriority="high"'} decoding="async">`
}
const minutes=id=>Math.max(1,Math.ceil(articles.find(a=>a[0]===id).slice(4,-1).join(' ').split(/\s+/).length/200))
const card=([id,title,topic,pic,desc],index)=>{
 const lead=index===0
 return `<a href="/guides/${id}/" data-guide="${topic}" data-search="${desc}">
 ${image(pic,lead?'lead':'list')}
 <div><span class="eyebrow">${topic} · ${minutes(id)} min read</span><h2>${title}</h2>${lead?'<p>What to observe, where to stand and which details will help a rescuer find the dog.</p>':''}</div></a>`
}
page('guides','Care guides | The AuMoha Journal','Practical advice for pet families, rescuers and neighbours.',`<div class="collection-head"><div><span class="journal-name">The AuMoha Journal</span><h1>Care guides</h1></div>
<div class="tools"><label><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" id="search" aria-label="Search guides" placeholder="Search guides"></label>
<select id="topic" aria-label="Filter by topic"><option value="">All topics</option>${[...new Set(articles.map(a=>a[2]))].map(t=>'<option>'+t+'</option>').join('')}</select></div></div>
<div class="feedback"><span id="results" role="status"></span><button id="reset" hidden>Clear filters</button></div>
<div class="reads">${articles.map(card).join('')}</div>`,'library','CollectionPage')
const next={'/rescue':['/#how','Read the SOS guide'],'/explore#journey':['/#how','Read the SOS guide'],'/explore#vets':['https://aumoha.com/vet-consult','Open vet consultations'],'/services':['/#pillars','Explore pet care'],'/community':['/#circle','Explore Mohalla Circle'],'/rourkela':['/#circle','Explore Mohalla Circle'],'/install':['https://aumoha.com/','Open AuMoha']}
for(const [id,title,topic,pic,desc,...parts] of articles){
 const related=articles.filter(a=>a[0]!==id).sort((a,b)=>Number(b[2]===topic)-Number(a[2]===topic)).slice(0,2)
 const destination=next[parts.pop()]
 page('guides/'+id,title,desc,`<div class="crumb"><a href="/guides/">← Care guides</a> / ${topic} · ${minutes(id)} min read</div><h1>${title}</h1><p>${desc}</p>${articleFigure(pic)}${parts.map(part=>{const [h,p]=part.split('|');return '<h2>'+h+'</h2><p>'+p+'</p>'}).join('')}${link(...destination)}<aside class="more"><h2>Related reading</h2>${related.map(([slug,name])=>`<a href="/guides/${slug}/">${name} →</a>`).join('')}</aside>`,'essay reading','Article')
}
const escapeText=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
for(const [key,title,summary,other,label] of [
 ['privacy','Privacy Policy','How AuMoha handles personal information across its website, app and related services.','terms','Terms &amp; Conditions'],
 ['terms','Terms &amp; Conditions','Terms governing access to the AuMoha website, app and related services.','privacy','Privacy Policy']
]){
 const {intro,sections}=JSON.parse(fs.readFileSync('website-content/'+key+'.json','utf8'))
 const toc=sections.map(([n,t])=>`<a href="#section-${n}">${n}. ${escapeText(t)}</a>`).join('')
 const body=sections.map(([n,t,p])=>`<section id="section-${n}"><h2>${n}. ${escapeText(t)}</h2><p>${escapeText(p)}</p></section>`).join('')
 page(key,title,summary,`<div class="eyebrow">AuMoha · Legal</div><h1>${title}</h1>
 <p>Version 1.0 · Effective 24 August 2026</p>
 <div class="legal-actions"><a href="/${other}/">${label} →</a><button type="button" id="print">Print or save PDF</button></div>
 <details id="contents"><summary>Contents · ${sections.length} sections</summary>${toc}</details>
 ${intro.map(p=>'<p>'+escapeText(p)+'</p>').join('')}${body}
 <p>Arvista Nova Private Limited<br>Registered Office: Rourkela, Odisha, India<br><a href="mailto:support.aumoha@gmail.com">support.aumoha@gmail.com</a></p>
 <a href="#main">Back to top ↑</a>`,'essay policy')
}
