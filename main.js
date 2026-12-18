const select = s => document.querySelector(s);
select('#tools').innerHTML = [['react','React'],['typescript','TypeScript'],['nodedotjs','Node.js'],['python','Python'],['docker','Docker'],['kubernetes','Kubernetes']].map(([icon,name])=>`<div><img src="icons/${icon}.svg" alt="">${name}</div>`).join('');
const services=[
 ['Business websites','I build responsive landing pages, company sites and personal portfolios with mobile navigation, clear calls to action and search-friendly page titles.',4,'What pages do you need, and do you already have a design or brand guide?'],
 ['Full-stack web apps','I connect a custom interface to a backend with user accounts, data storage and workflows tailored to your team. I can also add features to an existing app.',0,'Who will use the app and what should they be able to do?'],
 ['E-commerce storefronts','I build product catalogs, comparison views, shopping carts and enquiry forms for stores that handle retail or bulk orders.',2,'How many products do you sell and how do you take orders?'],
 ['Backend APIs & databases','I build REST endpoints with Django, Flask or Node.js, model relational data and add validation and tests for common failure cases.',1,'What data do you need to store and which apps will use the API?'],
 ['Media & file automation','I automate document conversion, video clipping, captions and watermarking. Long tasks can run in the background while users continue working.',3,'What input files do you have and what output do you need?'],
 ['Docker & CI setup','I can package a web service with Docker and set up GitHub Actions to check code and run tests on each push. I also work on basic Kubernetes configurations.',1,'How do you currently build, test and deploy the project?'],
 ['Testing & maintenance','I troubleshoot broken flows, fix mobile layouts and write regression tests. For Python services I can add unit tests and acceptance scenarios.',1,'Which steps reproduce the issue and what did you expect to happen?']
];
const cases=[
 ['Editing a long recording into short clips usually means repeating the same crop, caption and export steps.', 'The Django app stores the source video and clip settings. FFmpeg processes the export in a background task so another clip can be configured while the first renders.','A creator can produce multiple vertical clips from one upload and apply consistent captions and branding.'],
 ['A Flask account service needs a repeatable way to check changes and package the app.', 'The GitHub Actions workflow starts PostgreSQL, installs dependencies, runs flake8 and executes unit tests. A Dockerfile packages the service, while Kubernetes manifests describe how to run and expose it.', 'The repository includes automated checks and deployment configuration that can be reviewed alongside the API code.'],
 ['A shopper choosing a gift box needs a different path from a buyer placing a bulk order.', 'React components separate the catalog, product comparisons and seasonal guides. Shared cart state keeps product selections accessible across the store.', 'Retail customers can build a cart while wholesale customers can go straight to a dedicated enquiry form.'],
 ['When several documents are submitted together, a single loading indicator gives little feedback about individual files.', 'The interface tracks files separately. A Node.js endpoint accepts an upload, invokes LibreOffice and removes temporary input and output files after conversion.', 'Users can follow each file through the conversion process and download the resulting document.']
];
cases.push(['A maintenance company needed a mobile-friendly way to explain its services and receive enquiries.', 'I grouped electrical, air conditioning, plumbing, flooring and renovation work into a four-page site and checked its layout across browsers.', 'I deployed the finished site to the client’s specifications within the agreed deadline.']);
// Concept illustrations for each project, rendered with HTML and CSS.
const waveform = Array.from({length:46},(_,i)=>'<u style="height:'+(20+Math.abs(Math.sin(i*1.75)*Math.cos(i*.17))*80)+'%"></u>').join('');
const graphics=[
 `<div class="editor mock"><div class="topline">◉ &nbsp;Toolyt <b>Export ↗</b></div><div class="studio"><div class="poster">▶</div><div class="controls">Clip settings<hr>9 : 16 &nbsp; / &nbsp; Vertical<hr>Captions &nbsp; ✓<hr>Watermark &nbsp; ✓</div></div><div class="film"><div>${waveform}</div></div></div>`,
 `<div class="pipeline mock"><div class="topline"><img src="icons/github.svg" alt=""> Accounts API<b>main</b></div><div class="steps">${['Build','Test','Package','Deploy'].map((name,i)=>'<div><img src="icons/'+['githubactions','stack-pytest','docker','kubernetes'][i]+'.svg" alt="">'+name+'</div>').join('<i></i>')}</div><div class="log">$ &nbsp;git push origin main<span>CI / CD</span></div></div>`,
 `<div class="store mock"><div class="topline">MangoMart <b>Cart &nbsp; (1)</b></div><div class="shopping"><div>Sweet by<br>nature.<b>Shop mangoes ↗</b></div><div class="fruit"><i></i><i></i><i></i></div></div></div>`,
 `<div class="convert mock"><div class="topline">⇄ &nbsp;Convertify <b>File tools</b></div><div class="upload">↑<br>Drop files here</div><div class="queue">proposal.docx <b>→ &nbsp;PDF</b></div><div class="load"></div></div>`,
 `<div class="building">AHMADOV<small>Maintenance Company</small></div>`
];

select('#cards').innerHTML=[4,1,0,2,3].map(i=>{const [title,repo,description,stack,icon,tone]=projects[i];return `
<article id="${repo}"><div class="cover" aria-hidden="true" style="--tone:${tone}">${graphics[i]}</div>
<h3>${title}</h3><p>${description}</p><div class="tags">${stack}</div>
<div class="card-actions"><button aria-label="${title} case study" aria-expanded="false" aria-controls="case-${i}">Case study</button><a href="https://github.com/Umairkhan603/${repo}" aria-label="${title} source on GitHub">GitHub <svg><use href="#arrow"/></svg></a></div>
<div hidden id="case-${i}">${cases[i].map((text,j)=>`<h4>${['Challenge','Implementation','Result'][j]}</h4><p>${text}</p>`).join('')}</div></article>`}).join('');
document.querySelectorAll('article button').forEach(button=>button.onclick=()=>{
 const panel=document.getElementById(button.getAttribute('aria-controls'));
 panel.hidden=!panel.hidden;button.setAttribute('aria-expanded',String(!panel.hidden));
});
select('#offerings').innerHTML=services.map(([title,description,index],i)=>`
<details name="services" ${i===0?'open':''}><summary><span>0${i+1}</span>${title}</summary><div><p>${description}</p>
<a href="#${projects[index][1]}">View ${projects[index][0]} <svg><use href="#arrow"/></svg></a></div></details>`).join('');
services.push(['Internship opportunity','',1,'Role, team, location and application details']);
const topic=select('#topic');
services.forEach(([title],i)=>topic.add(new Option(title,i)));
topic.onchange=()=>{
 const [title]=services[topic.value];
 const internship=topic.value==='7';
 const message=internship?'Hi Umair,\n\nI’d like to discuss an internship opportunity with our team.\n\nRole: \nLocation: \nNext steps: ':'Hi Umair,\n\nI’m interested in '+title.toLowerCase()+'.\n\nProject details: \nTimeline: ';
 select('#compose').href=select('.email').href+'?subject='+encodeURIComponent(internship?title:'Project enquiry — '+title)+'&body='+encodeURIComponent(message+'\n\nThanks,\n');
};
topic.onchange();
select('.copy-email').onclick=async function(){
 try{await navigator.clipboard.writeText(select('.email').textContent.trim());this.textContent='Email copied'}
 catch{const range=document.createRange();range.selectNodeContents(select('.email'));getSelection().removeAllRanges();getSelection().addRange(range);this.textContent='Email selected • copy to clipboard'}
 setTimeout(()=>this.textContent='Copy email',2500)
};

select('#links').append(select('.social').cloneNode(true));
select('#tools').innerHTML=select('#tools').innerHTML.repeat(4);
const menu=select('#menu'), nav=select('nav');
function toggle(open) {
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
const sections=[...document.querySelectorAll('section')];
function update(){
 select('.progress').style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/(document.documentElement.scrollHeight-innerHeight)))+')';
 let current='home';
 for(const s of sections) if(s.getBoundingClientRect().top<innerHeight*.42) current=s.id;
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)current='contact';
 for(const a of nav.children)a.classList.toggle('active',a.hash==='#'+current);
}
addEventListener('scroll',update,{passive:true});update();
const observer=new IntersectionObserver(entries=>{
 for(const item of entries)if(item.isIntersecting){
 item.target.classList.add('arrive');observer.unobserve(item.target);
 }
});
sections.forEach(s=>observer.observe(s));
const filters=document.querySelectorAll('.filters button');
filters.forEach((button,index)=>button.addEventListener('click',()=>{
 filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 document.querySelectorAll('.tool-row').forEach((row,i)=>{
   row.hidden=index!==0 && index!==(i<3?1:i===3?2:3);
 });
 update();
}));

const root=document.documentElement;
const theme=select('#theme'),motionToggle=select('#motion');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function restorePreference(key){
 try{return localStorage.getItem('umair-'+key)}catch{return null}
}
function remember(key,value){
 try{localStorage.setItem('umair-'+key,value)}catch{}
}
function darkMode(on){
 root.classList.toggle('dark',on);
 theme.setAttribute('aria-pressed',String(on));
 theme.querySelector('svg').innerHTML=on?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>':'<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>';
}
darkMode(restorePreference('theme')==='dark');
theme.onclick=()=>{
 darkMode(!root.classList.contains('dark'));
 remember('theme',root.classList.contains('dark')?'dark':'light');
};
function setPaused(paused){
 root.classList.toggle('paused',paused);
 motionToggle.hidden=reduce.matches;
 motionToggle.title=paused?'Play animations':'Pause animations';
 motionToggle.setAttribute('aria-label',motionToggle.title);
 motionToggle.querySelector('path').setAttribute('d',paused?'M7 4l12 8-12 8Z':'M8 5v14m8-14v14');
}
setPaused(restorePreference('motion')==='paused');
motionToggle.onclick=()=>{
 setPaused(!root.classList.contains('paused'));
 remember('motion',root.classList.contains('paused')?'paused':'play');
};
reduce.onchange=()=>setPaused(root.classList.contains('paused'));
// Nested contours move as one layer, avoiding per-frame geometry recalculation.
select('#contours').innerHTML=Array.from({length:32},(_,i)=>{
 let d='';
 for(let n=0;n<181;n++){
  const t=n*Math.PI/90;
  const r=70+7*i+22*Math.sin(3*t+i*.035)+14*Math.sin(5*t+i*.07);
  d+=(n?'L':'M')+(250+r*Math.cos(t)).toFixed(1)+' '+(250+r*Math.sin(t)).toFixed(1);
 }
 return '<path d="'+d+'Z"/>';
}).join('');
const art=select('.art');
art.onpointermove=e=>{
 if(reduce.matches||root.classList.contains('paused')||e.pointerType!=='mouse')return;
 const bounds=art.getBoundingClientRect();
 art.style.setProperty('--dx',((e.clientX-bounds.left)/bounds.width-.5)*20+'px');
 art.style.setProperty('--dy',((e.clientY-bounds.top)/bounds.height-.5)*18+'px');
};
art.onpointerleave=()=>{art.style.removeProperty('--dx');art.style.removeProperty('--dy')};
document.querySelectorAll('#offerings details').forEach((el,i)=>{
 el.addEventListener('toggle',()=>{if(el.open){topic.value=String(i);topic.onchange()}});
});
