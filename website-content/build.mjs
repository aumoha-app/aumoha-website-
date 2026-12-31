import fs from 'node:fs'
import articles from './articles.mjs'
import {journey} from './journey.mjs'
const header=fs.readFileSync('website-content/header.html','utf8').replaceAll('href="#','href="/#').replace('href="/#main"','href="#main"').replace('src="aumoha.svg"','src="/aumoha.svg"')
const footer=fs.readFileSync('website-content/footer.html','utf8').replace('src="aumoha.svg"','src="/aumoha.svg"')
const navigation=header.replace(/<nav[^]*?<\/header>/,`<nav id="navigation"><a href="/#pillars">Services</a><a href="/#circle">Community</a><a href="/#partners">Partners</a><a href="/guides/">Journal</a><a href="/#about">About</a></nav>
<a class="urgent" href="https://aumoha.com/sos" aria-label="Rescue SOS">SOS</a><a class="launch" href="https://aumoha.com/">Open app ↗</a><button class="menu" aria-expanded="false" aria-controls="navigation" aria-label="Menu">☰</button></header>`)
const directory=footer.replace('Care guides','Journal').replace('<strong>Explore</strong>','<strong>Explore</strong><a href="/#how">SOS guide</a>')
function page(path,title,desc,body,css='',type='WebPage'){
 const dir='apps/website/public/'+path
 fs.mkdirSync(dir,{recursive:true})
 const partner=path.split('/')[0]==='partners'
 const back=path.startsWith('guides/')?'':`<a class="back-home" href="/">← Home</a>`
 const schema={'@context':'https://schema.org','@type':type,headline:title,description:desc,publisher:{'@type':'Organization',name:'AuMoha'}}
 fs.writeFileSync(dir+'/index.html',`<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | AuMoha</title><meta name="description" content="${desc}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><script type="application/ld+json">${JSON.stringify(schema)}</script><link rel="icon" href="/aumoha.svg"><link rel="stylesheet" href="/core.css"><link rel="stylesheet" href="/pages.css">${partner?'':'<link rel="stylesheet" href="/community.css">'}<script defer src="/pages.js"></script></head><body>${partner?header:navigation}<main id="main" class="page ${css}">${partner?'':back}${body}</main>${partner?footer:directory}</body></html>`)
}
const link=(href,text)=>`<a class="btn" href="${href}">${text} →</a>`
const image=src=>`<img src="/${src}" alt="" loading="lazy">`
const minutes=id=>Math.max(1,Math.ceil(articles.find(a=>a[0]===id).slice(4,-1).join(' ').split(/\s+/).length/200))
const card=([id,title,topic,pic,desc],homepage=false)=>{
 const heading=homepage?'h3':'h2'
 return `<a href="/guides/${id}/" data-guide="${topic}" data-search="${desc}">${image(pic)}<div><span class="eyebrow">${topic} · ${minutes(id)} min read</span><${heading}>${title}</${heading}></div></a>`
}
const home=fs.readFileSync('website-content/home.html','utf8')
fs.writeFileSync('apps/website/public/index.html',home.replace('<!--navigation-->',navigation)
 .replace('<!--footer-->',directory).replace('<!--stories-->',[0,2,4].map(i=>card(articles[i],true)).join('')))
page('guides','The AuMoha Journal','Practical advice for pet families, rescuers and neighbours.',`<div class="collection-head"><h1>The AuMoha Journal</h1>
<div class="tools"><label><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" id="search" aria-label="Search guides" placeholder="Search guides"></label>
<select id="topic" aria-label="Filter by topic"><option value="">All topics</option>${[...new Set(articles.map(a=>a[2]))].map(t=>'<option>'+t+'</option>').join('')}</select></div></div>
<div class="feedback"><span id="results" role="status"></span><button id="reset" hidden>Clear filters</button></div>
<div class="reads">${articles.map(article=>card(article)).join('')}</div>`,'library','CollectionPage')
const next={'/rescue':['/#how','Read the SOS guide'],'/explore#journey':['/journey/','Follow the rescue journey'],'/explore#vets':['https://aumoha.com/vet-consult','Open vet consultations'],'/services':['/#pillars','Explore pet care'],'/community':['/#circle','Explore Mohalla Circle'],'/rourkela':['/rourkela/','Explore Rourkela'],'/install':['/install/','View install instructions']}
for(const [id,title,topic,pic,desc,...parts] of articles){
 const related=articles.filter(a=>a[0]!==id).sort((a,b)=>Number(b[2]===topic)-Number(a[2]===topic)).slice(0,2)
 const destination=next[parts.pop()]
 page('guides/'+id,title,desc,`<div class="crumb"><a href="/guides/">← Journal</a> / ${topic} · ${minutes(id)} min read</div><h1>${title}</h1><p>${desc}</p>${image(pic)}${parts.map(part=>{const [h,p]=part.split('|');return '<h2>'+h+'</h2><p>'+p+'</p>'}).join('')}${link(...destination)}<aside class="more"><h2>Related reading</h2>${related.map(([slug,name])=>`<a href="/guides/${slug}/">${name} →</a>`).join('')}</aside>`,'essay reading','Article')
}
page('journey','From rescue to recovery','Explore nine steps in an animal rescue, from the first report to continued care.',`<div class="eyebrow">Community rescue</div><h1>From rescue to recovery</h1><p>Who helps at each step? Follow one possible path. Local support varies and opening SOS does not guarantee a response. For urgent help, contact a nearby vet or rescue group directly.</p>${link('/#how','How SOS works')}<div class="steps">${journey.map(([t,p],i)=>'<details name="stage" '+(i===0?'open':'')+'><summary><b>'+(i+1)+'</b>'+t+'</summary><p>'+p+'</p></details>').join('')}</div>${link('/guides/rescue-handover/','Read the handover checklist')}`,'essay')
page('rourkela','Animal care in Rourkela','Join local animal care efforts in Rourkela, Odisha.',`<div><div class="eyebrow">Rourkela · Odisha</div><h1>Start with your street.</h1><p>Rourkela is AuMoha’s proposed first city. Talk to the people who already care for animals in your lane, then check Mohalla Circle for local updates. Coverage varies by area.</p>${link('https://aumoha.com/circle','Open Mohalla Circle')}<h2>Offer a helping hand</h2><p>Agree on a water bowl rota, volunteer for transport or help coordinate a clinic visit.</p><a href="/guides/rourkela-community-animal-care/"><u>Start a neighbourhood care circle →</u></a><p><a href="/partners/">Explore partner roles →</a></p></div>${image('circle.jpg')}`,'local')
page('install','Install AuMoha','Add the AuMoha web app to your home screen on iPhone, Android or desktop.',`<div><div class="eyebrow">Keep AuMoha close</div><h1>Install AuMoha</h1><p>Open the web app at aumoha.com first. Follow the instructions there to save the app to your device.</p><div class="chips">${['iPhone','Android','Desktop'].map(d=>'<button data-device>'+d+'</button>').join('')}</div><div aria-live="polite">${['In Safari, tap Share, then Add to Home Screen. Review the name and tap Add.','In Chrome, open the three-dot menu. Choose Install app or Add to Home screen and follow the prompts.','In Chrome or Edge, look for the install icon in the address bar or the Apps option in the browser menu.'].map(p=>'<p data-instructions>'+p+'</p>').join('')}</div>${link('https://aumoha.com/','Open AuMoha')}<p>If the option is missing, open the link in your usual browser. You can use AuMoha without installing it.</p></div><img class="phone" src="/app.webp" alt="AuMoha app sign-in screen with Install in the top right">`,'local')

// Preserve the original gold emblem and frame the artwork without its wide margins.
fs.writeFileSync('apps/website/public/aumoha.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="211 221 580 580"><image width="1024" height="1024" href="data:image/jpeg;base64,'+fs.readFileSync('apps/website/public/aumoha-logo.jpg').toString('base64')+'"/></svg>')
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

const applications=[
 ['rescuers','Rescuers & volunteers','heart-handshake'],
 ['experts','Vets & animal experts','stethoscope'],
 ['caregivers','Pet care providers','paw-print'],
 ['ngo','NGOs & shelters','house-heart'],
 ['marketplace','Marketplace sellers','store']
]
const icon=name=>fs.readFileSync('website-content/icons/'+name+'.svg','utf8').replace('<svg','<svg aria-hidden="true"')
const details={
 rescuers:['circle.jpg','Help animals in your neighbourhood by arranging transport, accompanying them to a vet or checking on them after treatment. Tell us where and when you can help.'],
 experts:['care.jpg','Help families and rescuers understand what care an animal needs. Share your qualifications, areas of expertise and where you practise.'],
 caregivers:['sunset.webp','Offer everyday care for pets, from walks and grooming to boarding and pet sitting. Tell us which services you provide and the areas you cover.'],
 ngo:['community.webp','Connect your shelter or rescue group with local volunteers and families. Share where you work and how you support rescue, fostering or adoption.'],
 marketplace:['friends.webp','Introduce your pet care range to the AuMoha community. Tell us about your business, the products you sell and where you deliver.']
}
for(const [slug,name,symbol] of applications){
 const [photo,description]=details[slug]
 page('partners/'+slug,name,description,`
 <a class="role-back" href="/partners/"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 5 3 12l7 7M3 12h18"/></svg>Back to roles</a>
 <div class="partner-photo"><img src="/${photo}" alt=""></div>
 <div class="role-info">
 <span class="role-icon ${slug}">${icon(symbol)}</span>
 <h1>${name}</h1><p>${description}</p>
 <a class="btn" href="https://onboarding.aumoha.com/${slug}/index.html">Open application form ${icon('arrow-up-right')}</a>
 </div>`,'partner-page role-page')
}
const choices=applications.map(([slug,name,symbol])=>
 `<a href="/partners/${slug}/">
 <span class="role-icon">${icon(symbol)}</span>${name}${icon('arrow-up-right')}</a>`).join('')
page('partners','Partner with AuMoha','Find the official application for rescuers, volunteers, veterinary professionals, caregivers, NGOs and sellers.',
 `<div class="partner-photo"><img src="/friends.webp" alt="A caregiver with a dog and a cat"></div>
 <div class="role-picker"><div class="partner-heading"><div class="eyebrow">Partner with AuMoha</div><h1>How would you<br>like to help?</h1></div>
 <div class="applications" role="group" aria-label="Choose your application">${choices}</div>
 <a class="partner-help" href="/#how">Looking for rescue help? <u>See SOS guide</u></a></div>`,'partner-page')

const paths=fs.readdirSync('apps/website/public',{recursive:true})
 .filter(file=>file==='index.html'||file.endsWith('/index.html'))
 .map(file=>'/'+file.slice(0,-'index.html'.length)).sort()
fs.writeFileSync('apps/website/src/routes.json',JSON.stringify(paths,null,2)+'\n')
