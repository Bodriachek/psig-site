{
const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
// Англійська сторінка (/en/) підключає en/en.js зі словником EN; tr() перекладає рядок, масив або об'єкт
const dict=typeof EN==='undefined'?null:EN,root=dict?'../':'';
const tr=x=>!dict?x:typeof x==='string'?dict[x]??x:Array.isArray(x)?x.map(tr):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,tr(v)])):x;
const ALL=tr('Усі');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

// Таймлайн
const stages=tr([['Сценарій','Розбираюся в товарі, шукаю, чим він зачепить, і пишу текст. Від вас потрібні товар і кілька слів про покупця.'],['Зйомка','Ставлю світло, стаю в кадр сам або знімаю вашу людину. Крупні плани товару теж на мені.'],['Монтаж','Прибираю все нудне, лишаю історію, додаю звук, титри й графіку.'],['Публікація','Роблю обкладинку, пишу назву, опис і теги. Вам лишається натиснути одну кнопку.']]);
$('tabs').innerHTML=stages.map(([t],i)=>`<button type="button" data-i="${i}">${t}</button>`).join('');
const clips={tv:[9,5,12,7,14,6,11,8,16,12],tg:[14,20,8,26,10,22],ta:[24,31,18,27]};
const parts=[];
for(const k in clips){const sum=clips[k].reduce((a,b)=>a+b);let x=0;$(k).innerHTML=clips[k].map(w=>`<i style="flex:${w}"></i>`).join('');[...$(k).children].forEach((e,i)=>{const w=clips[k][i]/sum;parts.push([e,x,w]);x+=w})}
const sec=document.querySelector('.edit'),stick=sec.querySelector('.stick');let cur=-1,pin=68;
// Блок закріплюється посередині екрана, а його висота лишається за вмістом
const dock=()=>matchMedia('(hover:none),(max-width:860px)').matches?98:92; // місце внизу: плеєр на телефоні, підказка «Гортайте вниз» на комп'ютері
function fit(){const free=innerHeight-68-dock()-stick.offsetHeight;pin=free<0?68+free:68+free/2;stick.style.top=pin+'px'}
function scrub(){
  const r=sec.getBoundingClientRect(),p=Math.min(1,Math.max(0,(pin-r.top)/(r.height-stick.offsetHeight)));
  if(r.bottom<0||r.top>innerHeight)return;
  $('head').style.transform=`translateX(${p*($('tl').clientWidth-3)}px)`;
  for(const[e,x,w]of parts)e.style.setProperty('--f',Math.min(1,Math.max(0,(p-x)/w)));
  const s=Math.min(3,Math.floor(p*4));
  if(s!==cur){cur=s;$('mon').dataset.s=s;$('stage').innerHTML=`<h3>${stages[s][0]}</h3><p>${stages[s][1]}</p>`;[...$('tabs').children].forEach((b,i)=>b.setAttribute('aria-current',i===s))}
}
let tick=0;const ask=()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;scrub()})};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',()=>{fit();ask()});const grow=new ResizeObserver(()=>{fit();ask()});grow.observe(stick);fit();
cur=0;$('stage').innerHTML=`<h3>${stages[0][0]}</h3><p>${stages[0][1]}</p>`;$('tabs').children[0].setAttribute('aria-current',true);scrub();
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)scrollTo({top:sec.offsetTop-pin+(sec.offsetHeight-stick.offsetHeight)*(+b.dataset.i+.5)/4,behavior:calm?'auto':'smooth'})};

// Таймкод у видошукачі
if(!calm){const t0=performance.now(),z=n=>String(n).padStart(2,'0');setInterval(()=>{const f=Math.floor((performance.now()-t0)/40);$('tc').textContent=`00:${z(Math.floor(f/1500)%60)}:${z(Math.floor(f/25)%60)}:${z(f%25)}`},80)}

// Роботи
const url=w=>`https://www.youtube.com/watch?v=${w.id}`;
const chips=(gs,all,on)=>gs.map(g=>`<button type="button" aria-pressed="${g===on}">${esc(g)} <i>${g===ALL?all.length:all.filter(w=>w.brand===g).length}</i></button>`).join('');
const card=(w,i,big)=>`<a class="card${i<big?' xl':''}" href="${url(w)}" data-id="${w.id}" target="_blank" rel="noopener"><span class="pic"><img src="${root}img/${w.id}.jpg" alt="" loading="lazy" width="640" height="360"><i class="fr" data-s="${root}img/s-${w.id}.jpg"></i><i class="ph"></i></span><b>${esc(w.title)}</b><small>${esc(w.brand)}${w.note?', '+esc(w.note):''}</small></a>`;
// Чотири ролі: спершу людина обирає, що їй треба, і бачить лише кілька прикладів
const ROLES=tr([
  {k:'host',t:'Веду',s:'Огляди під ключ, у кадрі я',say:'Сценарій, зйомка, я в кадрі, монтаж і оформлення. Від вас лише товар.',ask:'Хочете такий огляд свого товару?',btn:'Замовити огляд',f:'Огляд товару'},
  {k:'edit',t:'Монтую',s:'Відео з вашого матеріалу',say:'Канал знімає сам, а я складаю з цього готове відео.',ask:'Уже відзняли, а скласти нікому?',btn:'Замовити монтаж',f:'Монтаж'},
  {k:'shoot',t:'Знімаю',s:'Кліпи, репортажі, інтер’єри',say:'Знімаю на місці й сам монтую. У кліпі ще й режисура моя.',ask:'Є що зняти?',btn:'Замовити зйомку',f:'Зйомка й монтаж'},
  {k:'write',t:'Пишу',s:'Статті про техніку',say:'Новини й статті, які я написав для Keddr.com.',ask:'Потрібен текст про ваш товар?',btn:'Замовити статтю',f:'Стаття'}]);
const inRole=k=>k==='write'?POSTS:WORKS.filter(w=>(w.role||'host')===k);
const post=p=>`<a class="post" href="${p.url}" target="_blank" rel="noopener"><small>${esc(p.brand)}</small><b>${esc(p.title)}</b></a>`;
let role=ROLES[0],groups=[],sel=ALL,shownN=0;
$('roles').innerHTML=ROLES.map(r=>`<button type="button"><b>${r.t}</b><span>${r.s}</span><i>${inRole(r.k).length}</i></button>`).join('');
function grid(add){
  const all=inRole(role.k),list=all.filter(w=>sel===ALL||w.brand===sel),n=list.length,txt=role.k==='write',big=txt?0:n<3?n:[0,4,2][n%3];
  // Рахунок такий, щоб останній ряд був без дірок
  const first=txt?6:innerWidth<=860?4:big?big+3:6,from=add?shownN:0;shownN=Math.min(n,add?from+(innerWidth<=860?8:12):first);
  const html=list.slice(from,shownN).map((w,i)=>txt?post(w):card(w,from+i,big)).join('');
  $('grid').classList.toggle('txt',txt);
  if(add){$('grid').insertAdjacentHTML('beforeend',html);$('grid').children[from].focus({preventScroll:true})}else{groups=[ALL,...new Set(all.map(w=>w.brand))];$('flt').innerHTML=chips(groups,all,sel);$('grid').innerHTML=html}
  $('more').hidden=shownN>=n;$('more').textContent=`${tr('Показати ще, лишилося')} ${n-shownN}`;
}
function pickRole(r){role=r;sel=ALL;[...$('roles').children].forEach((b,i)=>b.setAttribute('aria-pressed',ROLES[i]===r));$('rsay').textContent=r.say;$('askT').textContent=r.ask;$('askB').textContent=r.btn;$('askB').dataset.f=r.f;grid();$('flt').scrollLeft=0}
pickRole(ROLES[0]);$('more').onclick=()=>grid(true);
$('roles').onclick=e=>{const b=e.target.closest('button');if(b)pickRole(ROLES[[...$('roles').children].indexOf(b)])};
$('flt').onclick=e=>{const b=e.target.closest('button');if(b){const i=[...$('flt').children].indexOf(b);sel=groups[i];grid();$('flt').children[i].focus()}};

// Рілзи: стрічка гортається, а картки розкладаються віялом навколо центру
function fan(box,all,title,filter){
  const gs=[ALL,...new Set(all.map(r=>r.brand))];let on=ALL;
  box.innerHTML=`<div class="top">${title?`<h3>${title}</h3>`:''}${filter?`<div class="flt" role="group" aria-label="${tr('Фільтр рілзів')}"></div>`:''}<div class="arr"><button type="button" aria-label="${tr('Попередні рілзи')}">←</button><button type="button" aria-label="${tr('Наступні рілзи')}">→</button></div></div><div class="fan" tabindex="-1"></div>`;
  const strip=box.querySelector('.fan'),flt=box.querySelector('.flt'),[prev,next]=box.querySelectorAll('.arr button');let raf=0;
  function lay(){raf=0;const c=strip.scrollLeft+strip.clientWidth/2,k=strip.children,w=k[0].offsetWidth;
    for(const r of k){const d=calm?0:Math.max(-4,Math.min(4,(r.offsetLeft+w/2-c)/w)),a=Math.abs(d);r.style.setProperty('--r',d*3.2+'deg');r.style.setProperty('--y',a*a*5+'px');r.style.setProperty('--s',1.05-a*.045)}
    prev.disabled=strip.scrollLeft<4;next.disabled=strip.scrollLeft+strip.clientWidth>strip.scrollWidth-4}
  const ask=()=>{if(!raf)raf=requestAnimationFrame(lay)},step=()=>strip.children[1]?strip.children[1].offsetLeft-strip.children[0].offsetLeft:200;
  function fill(){const l=all.filter(r=>on===ALL||r.brand===on);if(flt)flt.innerHTML=chips(gs,all,on);
    strip.innerHTML=l.map(r=>`<a class="reel" href="${r.url}" target="_blank" rel="noopener"><span><img src="${r.img}" alt="" loading="lazy" width="480" height="853"></span><b>${esc(r.title)}</b><small>${esc(r.brand)}</small></a>`).join('');
    strip.scrollLeft=step()*Math.min(innerWidth>860?3:0,Math.floor((l.length-1)/2));lay()}
  const go=d=>strip.scrollBy({left:d*step()*(innerWidth>860?3:1),behavior:calm?'auto':'smooth'});
  prev.onclick=()=>go(-1);next.onclick=()=>go(1);strip.addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
  if(flt)flt.onclick=e=>{const b=e.target.closest('button');if(b){const i=[...flt.children].indexOf(b);on=gs[i];fill();flt.children[i].focus()}};fill();
}
fan($('reels'),REELS,'Reels',true);fan($('youReels'),YOU,'',false);
if(HERO){$('heroImg').src=HERO.img;$('heroImg').alt=HERO.alt;$('heroImg').hidden=false;if(HERO.id){$('heroShot').href=url(HERO);$('heroShot').dataset.id=HERO.id;$('heroShot').target='_blank'}}

// Плеєр поверх сторінки; у прев'ю на claude.ai вбудовані сайти заборонені, там лишається посилання
const embeds=!/claude/.test(location.hostname)&&location.protocol!=='file:';
document.addEventListener('click',e=>{const a=e.target.closest('[data-id]');if(!a||!embeds||e.ctrlKey||e.metaKey)return;e.preventDefault();$('frame').innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${a.dataset.id}?autoplay=1" allow="autoplay;fullscreen" allowfullscreen title="${tr('Відео')}"></iframe>`;$('box').showModal()});
$('shut').onclick=()=>$('box').close();$('box').onclose=()=>$('frame').innerHTML='';$('box').onclick=e=>{if(e.target===$('box'))$('box').close()};

// Бриф
const opts=tr({fType:['Огляд товару','YouTube-канал під ключ','Рекламний ролик','Reels або Shorts','Зйомка мене чи команди','Монтаж','Зйомка й монтаж','Стаття'],fWhen:['Поки дізнаюся ціну','Цього місяця','Якнайшвидше']});
for(const k in opts)$(k).insertAdjacentHTML('beforeend',opts[k].map((o,i)=>`<label class="chip"><input type="radio" id="${k}${i}" name="${k}" value="${o}"${i?'':' checked'}>${o}</label>`).join(''));
const say=tr(['Поки хочу дізнатися ціну.','Хочемо зробити цього місяця.','Потрібно якнайшвидше.']); // той самий порядок, що й у fWhen
let text='';
function msg(){const v=k=>document.querySelector(`[name=${k}]:checked`).value,w=$('what').value.trim();
  text=`${tr('Привіт, Богдане! Цікавить')}: ${v('fType')}.${w?` ${tr('Тема')}: ${w}.`:''} ${say[opts.fWhen.indexOf(v('fWhen'))]}`;$('msg').textContent=text;$('send').href='https://t.me/horbyk_b?text='+encodeURIComponent(text)}
$('bryf').addEventListener('input',msg);msg();
// Формат, обраний у послугах чи під роботами, одразу стає у бриф
$('rows').onclick=$('askB').onclick=e=>{const a=e.target.closest('[data-f]');if(a){document.querySelector(`[name=fType][value="${a.dataset.f}"]`).checked=true;msg()}};
$('copy').onclick=async()=>{let ok=1;try{await navigator.clipboard.writeText(text)}catch{ok=0;getSelection().selectAllChildren($('msg'))}$('copy').textContent=tr(ok?'Скопійовано':'Текст виділено, скопіюйте');setTimeout(()=>$('copy').textContent=tr('Скопіювати текст'),2200)};

// Перемотування: курсор по обкладинці гортає кадри з відео
function frame(pic,x){const f=pic.querySelector('.fr');if(!f.style.backgroundImage)f.style.backgroundImage=`url(${f.dataset.s})`;f.style.backgroundPosition=`${Math.min(2,Math.floor(x*3))*50}% 0`;pic.querySelector('.ph').style.left=x*100+'%'}
const picOf=e=>e.target.closest?.('#grid .pic');
$('grid').addEventListener('pointermove',e=>{const c=e.pointerType==='mouse'&&picOf(e);if(c){const r=c.getBoundingClientRect();c.classList.add('live');frame(c,Math.min(.999,Math.max(0,(e.clientX-r.left)/r.width)))}});
$('grid').addEventListener('pointerout',e=>{const c=picOf(e);if(c&&!c.contains(e.relatedTarget))c.classList.remove('live')});
// На телефоні картка посеред екрана гортається сама
if(!calm&&matchMedia('(hover:none)').matches){let on=null,x=0;setInterval(()=>{const c=[...document.querySelectorAll('#grid .pic')].find(p=>{const r=p.getBoundingClientRect();return r.top<innerHeight*.5&&r.bottom>innerHeight*.5});if(c!==on){on?.classList.remove('live');on=c;x=0}if(on){on.classList.toggle('live',x>0);if(x)frame(on,(x-.5)/3);x=(x+1)%4}},900)}

// До і після
// Кожен повзунок живе сам; з появою на екрані межа один раз проїжджає кадром
document.querySelectorAll('.cmp').forEach(c=>{
  const r=c.querySelector('input'),end=+c.dataset.x,cut=()=>c.style.setProperty('--x',r.value+'%');let mine=false;
  r.addEventListener('input',()=>{mine=true;cut()});cut();if(calm)return;
  const io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io.disconnect();const t0=performance.now();
    (function go(t){if(mine)return;const k=Math.min(1,Math.max(0,(t-t0)/1300)),q=1-(1-k)**3;c.style.setProperty('--x',100-(100-end)*q+'%');if(k<1)requestAnimationFrame(go)})(t0)},{threshold:.45});io.observe(c);
});

// Телесуфлер
const prom=$('prom');prom.innerHTML=prom.textContent.split(' ').map(w=>`<span>${esc(w)}</span>`).join(' ');
function read(){const r=prom.getBoundingClientRect(),p=(innerHeight*.85-r.top)/(innerHeight*.45),k=prom.children;[...k].forEach((e,i)=>e.classList.toggle('on',calm||p*k.length>i))}
addEventListener('scroll',()=>requestAnimationFrame(read),{passive:true});read();

// Щиголь
const IDEAS=tr([['Огляд товару','Три причини не купувати цей товар'],['Reels або Shorts','Розпаковка одним кадром, без жодної склейки'],['Reels або Shorts','Пояснюю товар бабусі за 60 секунд'],['Огляд товару','Один день у місті тільки з цією річчю'],['Рекламний ролик','Подарунок, який нарешті вгадали'],['YouTube-канал під ключ','Найдивніші питання покупців і чесні відповіді'],['YouTube-канал під ключ','Міфи, у які досі вірять ваші покупці'],['Огляд товару','Місяць потому: що зламалося, а що ні'],['Рекламний ролик','Людина все життя робила це неправильно']]);
let idea=0,fly=false;
function show(){let n;do n=Math.floor(Math.random()*IDEAS.length);while(n===idea);idea=n;$('iF').textContent=IDEAS[n][0];$('iT').textContent=IDEAS[n][1]}
$('flick').onclick=async()=>{
  if(fly)return;if(calm){show();return}fly=true;
  const b=$('ball').getBoundingClientRect(),t=$('tv2').getBoundingClientRect(),dx=t.left+t.width*.5-b.left-b.width/2,dy=t.top+t.height*.5-b.top-b.height/2,up=Math.max(90,Math.abs(dx)*.28);
  const arc=[...Array(13)].map((_,i)=>{const q=i/12;return{transform:`translate(${dx*q}px,${dy*q-4*up*q*(1-q)}px) scale(${1+q*.5})`}});
  try{
    $('hand').animate([{transform:'none'},{transform:'translateX(36px) rotate(5deg)',offset:.55},{transform:'translateX(-46px) rotate(-7deg)',offset:.8},{transform:'none'}],{duration:480,easing:'ease-out'});
    await new Promise(r=>setTimeout(r,330));
    await $('ball').animate(arc,{duration:620,easing:'cubic-bezier(.3,.1,.7,.9)'}).finished;
    show();$('tv2').animate([{transform:'none'},{transform:'translate(-14px,5px) rotate(-1.6deg)'},{transform:'translate(9px,-3px) rotate(1deg)'},{transform:'none'}],{duration:420});
    $('ball').animate([{transform:'scale(0)'},{transform:'scale(1.25)'},{transform:'none'}],{duration:420,easing:'ease-out'});
  }finally{fly=false}
};
$('me2').onclick=()=>{document.querySelector(`[name=fType][value="${tr('Зйомка мене чи команди')}"]`).checked=true;msg();$('bryf').scrollIntoView({behavior:calm?'auto':'smooth'})};
$('take').onclick=()=>{const[f,t]=IDEAS[idea];document.querySelector(`[name=fType][value="${f}"]`).checked=true;$('what').value=t;msg();$('bryf').scrollIntoView({behavior:calm?'auto':'smooth'})};

// Відео на шари: гортання розводить шари у 3D і збирає назад
const lsec=$('shary'),lst=lsec.querySelector('.lst'),pile=$('pile'),names=[...$('lnames').children],lys=[...pile.children];
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};let lpin=68,lraf=0;
function lfit(){const free=innerHeight-68-dock()-lst.offsetHeight;lpin=free<0?68+free:68+free/2;lst.style.top=lpin+'px';ldraw()}
function ldraw(){
  lraf=0;const r=lsec.getBoundingClientRect(),p=calm?.5:Math.min(1,Math.max(0,(lpin-r.top)/(r.height-lst.offsetHeight)));
  const o=ease(p/.22)*(1-ease((p-.8)/.18)),on=p>.16&&p<.84&&!calm?Math.min(3,Math.floor((p-.16)/.17)):-1;
  pile.style.setProperty('--o',o.toFixed(4));
  lys.forEach((l,k)=>l.classList.toggle('on',k===on));names.forEach((l,k)=>l.classList.toggle('on',on<0||k===on));
}
const lask=()=>{if(!lraf)lraf=requestAnimationFrame(ldraw)};
addEventListener('scroll',lask,{passive:true});addEventListener('resize',lfit);const lro=new ResizeObserver(lfit);lro.observe(lst);lfit();

// Курсор-автофокус: крапка точно під рукою, рамка доганяє її й «наводиться» на кнопки та відео
if(!calm&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  const cur=document.createElement('div');cur.id='cur';cur.setAttribute('aria-hidden','true');cur.innerHTML='<div class="af"><i></i><i></i><i></i><i></i><b></b></div><u></u>';document.body.append(cur);
  const af=cur.firstChild,tag=af.lastChild,dot=cur.lastChild,HIT='a,button,label,input,textarea',b={x:0,y:0,w:46,h:46};let mx=0,my=0,tgt=null,craf=0,live=false,text='';
  const say=t=>tr(t.matches('.card,.reel,.vid')?'▶ Дивитися':t.matches('.cmp input')?'Тягніть':t.id==='flick'?'Щигель':t.matches('.pick')?'У бриф':'');
  function pick(){
    const el=document.elementFromPoint(mx,my),t=el&&el.closest(HIT);tgt=t||null;
    const typing=!!t&&t.matches('input[type=text],textarea');cur.classList.toggle('off',!live||typing||!!document.querySelector('dialog[open]'));
    cur.classList.toggle('lock',!!t);cur.classList.toggle('ink',!!t&&!!t.closest('.me,.chat'));cur.classList.toggle('in',!!t&&t.matches('.card,.reel,.vid'));const n=t?say(t):'';if(n!==text){text=n;if(n)tag.textContent=n;cur.classList.toggle('say',!!n)}
  }
  function follow(){
    craf=0;pick();let g={x:mx-23,y:my-23,w:46,h:46};
    if(tgt&&!tgt.matches('.cmp input')){const pic=tgt.matches('.card,.reel')&&tgt.querySelector('.pic,span')||tgt,r=pic.getBoundingClientRect();g={x:r.left-7,y:r.top-7,w:r.width+14,h:r.height+14}}
    let far=0;for(const k in b){const d=g[k]-b[k];far=Math.max(far,Math.abs(d));b[k]+=Math.abs(d)<.3?d:d*.24}
    af.style.transform=`translate(${b.x}px,${b.y}px)`;af.style.width=b.w+'px';af.style.height=b.h+'px';if(far>.3)craf=requestAnimationFrame(follow);
  }
  const chase=()=>{if(!craf)craf=requestAnimationFrame(follow)};
  addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX;my=e.clientY;dot.style.transform=`translate(${mx}px,${my}px)`;if(!live){live=true;b.x=mx-23;b.y=my-23;document.documentElement.classList.add('af-on')}chase()},{passive:true});
  addEventListener('scroll',()=>{if(live)chase()},{passive:true});
  addEventListener('pointerdown',()=>cur.classList.add('shot'));for(const k of['pointerup','pointercancel'])addEventListener(k,()=>{cur.classList.remove('shot');chase()});
  document.documentElement.addEventListener('pointerleave',()=>{live=false;cur.classList.add('off')});
}

// Розділи сторінки: на комп'ютері шкала збоку, на телефоні плеєр унизу, по якому можна перемотувати
const CH=tr([['top','Старт'],['roboty','Роботи'],['reels','Reels'],['poslugy','Послуги'],['vas','Ви в кадрі'],['proces','Процес'],['shary','За що платите'],['kolir','Колір'],['pro-mene','Про мене'],['pytannia','Питання'],['ideya','Ідея'],['bryf','Замовити']]),nav2=$('nav2'),two=n=>String(n).padStart(2,'0');
nav2.innerHTML=`<div class="now"><button type="button" id="chap" aria-expanded="false" aria-controls="segs"><b id="chN"></b><span id="chT"></span></button><small id="chP" aria-hidden="true"></small></div><div class="segs" id="segs">${CH.map(([i,t],k)=>`<a href="#${i}" style="--k:${k}"><i></i><span><small>${two(k+1)}</small>${t}</span></a>`).join('')}<u></u></div>`;
const segs=$('segs'),segA=[...segs.querySelectorAll('a')],chEl=CH.map(([i])=>$(i));let starts=[],here=-1,navRaf=0;
function measure(){const max=document.documentElement.scrollHeight-innerHeight;starts=chEl.map((e,i)=>i?Math.min(max-1,Math.max(0,e.getBoundingClientRect().top+scrollY-innerHeight*.4)):0);starts.push(Math.max(max,1))}
function paint(){navRaf=0;let i=0;while(i<CH.length-1&&scrollY>=starts[i+1])i++;
  const f=Math.min(1,Math.max(0,(scrollY-starts[i])/Math.max(1,starts[i+1]-starts[i])));nav2.style.setProperty('--p',(i+f)/CH.length);
  segA.forEach((a,k)=>a.style.setProperty('--f',k<i?1:k===i?f:0));$('chP').textContent=Math.round((i+f)/CH.length*100)+'%';nav2.classList.toggle('up',scrollY>innerHeight*.35);
  if(i!==here){here=i;segA.forEach((a,k)=>k===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));$('chN').textContent=two(i+1);$('chT').textContent=CH[i][1]}}
const navAsk=()=>{if(!navRaf)navRaf=requestAnimationFrame(paint)};addEventListener('scroll',navAsk,{passive:true});
const navRO=new ResizeObserver(()=>{measure();navAsk()});navRO.observe(document.body);addEventListener('resize',()=>{measure();navAsk()});measure();paint();
const openCh=v=>{nav2.classList.toggle('open',v);$('chap').setAttribute('aria-expanded',v)};
$('chap').onclick=()=>openCh(!nav2.classList.contains('open'));document.addEventListener('click',e=>{if(!nav2.contains(e.target))openCh(false)});addEventListener('keydown',e=>{if(e.key==='Escape')openCh(false)});
// Перемотка пальцем: веду по смужці, сторінка їде за мною
let drag=false,moved=false,x0=0;const wide=matchMedia('(hover:hover) and (min-width:861px)');
const seek=x=>{const r=segs.getBoundingClientRect(),q=Math.min(.9999,Math.max(0,(x-r.left)/r.width))*CH.length,i=Math.floor(q);scrollTo({top:starts[i]+(starts[i+1]-starts[i])*(q-i),behavior:'instant'})};
segs.addEventListener('pointerdown',e=>{if(wide.matches||nav2.classList.contains('open'))return;drag=true;moved=false;x0=e.clientX;segs.setPointerCapture(e.pointerId)});
segs.addEventListener('pointermove',e=>{if(!drag)return;if(Math.abs(e.clientX-x0)>6){if(!moved)navigator.vibrate?.(8);moved=true;nav2.classList.add('drag')}if(moved)seek(e.clientX)});
for(const k of['pointerup','pointercancel'])segs.addEventListener(k,e=>{if(!drag)return;drag=false;nav2.classList.remove('drag');if(!moved&&k==='pointerup')seek(e.clientX);moved=true});
segs.addEventListener('click',e=>{if(wide.matches)return;if(nav2.classList.contains('open')){if(e.target.closest('a'))openCh(false)}else e.preventDefault()});
const typing=e=>nav2.classList.toggle('hide',e.type==='focusin'&&e.target.matches('input[type=text]'));document.addEventListener('focusin',typing);document.addEventListener('focusout',typing);

// Підказки: з'являються раз за візит, зникають після першої дії або самі. Для миші й для пальця різні
const finger=matchMedia('(hover:none)').matches,seenHint=k=>{try{return sessionStorage.getItem('h-'+k)}catch{return null}},keep=k=>{try{sessionStorage.setItem('h-'+k,1)}catch{}};
let shown=null; // одночасно видно лише одну підказку
function hint(host,key,kind,mouse,touch,evs,at=''){
  if(!host||seenHint(key))return;const el=document.createElement('div');el.className=`hint ${finger?'tch':'mse'} ${kind} ${at}`;el.setAttribute('aria-hidden','true');el.innerHTML=`<samp></samp>${tr(finger?touch:mouse)}`;host.classList.add('hh');host.append(el);
  let t1=0,t2=0;let shows=0;const end=late=>{if(late===true&&++shows<2){el.classList.remove('in');if(shown===el)shown=null;return}clearTimeout(t1);clearTimeout(t2);el.classList.remove('in');if(shown===el)shown=null;keep(key);io.disconnect();setTimeout(()=>el.remove(),500)};
  const io=new IntersectionObserver(([e])=>{clearTimeout(t1);if(e.isIntersecting){const go=()=>{if(shown&&shown!==el){t1=setTimeout(go,900);return}shown=el;el.classList.add('in');clearTimeout(t2);t2=setTimeout(()=>end(true),9000)};t1=setTimeout(go,600)}else{el.classList.remove('in');clearTimeout(t2);if(shown===el)shown=null}},{rootMargin:at==='bar'?'0px':'-22% 0px -22% 0px'});io.observe(el);
  for(const[n,o,min]of evs){let c=0;o.addEventListener(n,()=>{if(el.classList.contains('in')&&++c>=(min||1))end()},{passive:true})}
}
hint($('roles'),'roles','tapk','Клацніть, щоб побачити приклади','Торкніться картки',[['click',$('roles')]],'edge');
hint($('grid').querySelector('.pic'),'cover',finger?'tapk':'drag','Ведіть мишею, щоб побачити кадри','Торкніться, щоб увімкнути',[[finger?'click':'pointermove',$('grid'),finger?1:40]]);
hint($('reels'),'reels','drag','Гортайте стрілками вгорі','Свайпніть убік',[['scroll',$('reels').querySelector('.fan'),20]]);
hint($('rows').children[0],'rows','tapk','Клацніть послугу, щоб замовити','Торкніться послуги',[['click',$('rows')]],'edge');
hint(document.querySelector('.cmp'),'cut','drag','Затисніть і тягніть лінію','Тягніть лінію пальцем',[['input',document.querySelector('.cmp'),6]],'high');
hint($('field'),'flick','tapk','Клацніть по рожевій кулі','Торкніться рожевої кулі',[['click',$('flick')]],'low');
if(!wide.matches){const once=()=>{if(here>=8){removeEventListener('scroll',once);hint(nav2,'bar','drag','Тягніть шкалу','Ведіть пальцем по шкалі',[['pointerdown',nav2],['scroll',window,70]],'bar')}};addEventListener('scroll',once,{passive:true})}

// Поки блок закріплений, внизу видно: сторінка не зависла, треба гортати далі
const guide=document.createElement('div');guide.id='guide';guide.setAttribute('aria-hidden','true');
guide.innerHTML='<samp></samp><div><b></b><p><i></i><i></i><i></i><i></i></p></div><svg viewBox="0 0 30 44" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5l11 10L26 5"/><path d="M4 18l11 10 11-10"/><path d="M4 31l11 10 11-10"/></svg>';document.body.append(guide);
const gT=guide.querySelector('b'),gB=[...guide.querySelectorAll('i')];let gRaf=0,gIdle=0,gOff=null;
const PIN=[[sec,stick,()=>pin,stages.map(x=>x[0])],...(calm?[]:[[lsec,lst,()=>lpin,names.map(n=>n.firstElementChild.textContent)]])];
function guideDraw(){gRaf=0;
  const hit=PIN.find(([el,box,at])=>{const b=el.getBoundingClientRect();return b.top<at()+innerHeight*.18&&b.bottom>at()+box.offsetHeight+4});
  if(!hit)gOff=null;const on=!!hit&&gOff!==hit;guide.classList.toggle('in',on);nav2.classList.toggle('under',on);if(!on)return;
  const[el,box,at,t]=hit,b=el.getBoundingClientRect(),p=Math.min(1,Math.max(0,(at()-b.top)/(b.height-box.offsetHeight))),q=el===lsec?Math.min(1,Math.max(0,(p-.16)/.68)):p,n=Math.min(3,Math.floor(q*4)),txt=p>.94?tr('Готово! Гортайте далі'):`${tr('Гортайте вниз')}<span>${n+1} ${tr('з 4')}: ${t[n].toLowerCase()}</span>`;
  if(gT.dataset.t!==txt){gT.dataset.t=txt;gT.innerHTML=txt}gB.forEach((e,k)=>e.style.setProperty('--f',Math.min(1,Math.max(0,q*4-k))));
}
const guideAsk=()=>{if(!gRaf)gRaf=requestAnimationFrame(guideDraw)};
addEventListener('scroll',()=>{guide.classList.remove('idle');clearTimeout(gIdle);gIdle=setTimeout(()=>guide.classList.add('idle'),900);guideAsk()},{passive:true});addEventListener('resize',guideAsk);guideDraw();
// На телефоні підказка лежить поверх плеєра: торкнулися його, і вона поступається
nav2.addEventListener('pointerdown',()=>{if(guide.classList.contains('in')){gOff=PIN.find(([el])=>{const b=el.getBoundingClientRect();return b.top<innerHeight/2&&b.bottom>innerHeight/2})||null;guideAsk()}});

// Шари на першому екрані їдуть за мишкою, а на телефоні за гортанням
if(!calm){const cam=document.querySelector('.cam');let tx=0,ty=0,x=0,y=0,run=0,seen=true;
  const step=()=>{x+=(tx-x)*.1;y+=(ty-y)*.1;cam.style.setProperty('--mx',x.toFixed(3));cam.style.setProperty('--my',y.toFixed(3));run=seen&&Math.abs(tx-x)+Math.abs(ty-y)>.004?requestAnimationFrame(step):0},go=()=>{if(!run&&seen)run=requestAnimationFrame(step)};
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;cam.classList.toggle('off',!seen)}).observe(cam);
  if(finger)addEventListener('scroll',()=>{if(!seen)return;tx=Math.min(1,scrollY/500);ty=tx*.6;go()},{passive:true});
  else addEventListener('pointermove',e=>{if(!seen)return;tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;go()},{passive:true})}

// Піксельне слово набирається, коли заголовок з'явився на екрані
if(!calm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);document.fonts.ready.then(()=>e.target.firstElementChild.classList.add('on'))}}),{rootMargin:'0px 0px -12% 0px'});
document.querySelectorAll('h1 em,h2 em').forEach(e=>{const w=document.createElement('span');w.className='wrap';e.classList.add('wr');e.style.setProperty('--n',e.textContent.length);e.replaceWith(w);w.append(e);io.observe(w)})}

// Мова: перемикач відкриває той самий розділ іншою мовою
$('lang').addEventListener('click',e=>{const a=e.target.closest('a');if(a)a.hash=a.hasAttribute('aria-current')?'top':CH[Math.max(0,chEl.findLastIndex(x=>x.getBoundingClientRect().top<innerHeight*.4))][0]});
}
