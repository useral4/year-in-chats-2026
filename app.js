const hours=[74,46,26,8,0,0,0,0,8,27,73,290,602,502,464,398,415,417,180,57,49,83,109,100];
function hourText(j){return String(j).padStart(2,'0')+':00 – '+String(j+1).padStart(2,'0')+':00 · сообщений за год — '+hours[j]}
const $=q=>document.querySelector(q),main=$('main'),dlg=$('dialog'),sec=$('section'),music=$('audio'),N=stories.length;
let pos=0,answers={};
const icons={play:'M7 4L20 12 7 20Z',next:'M9 5L16 12 9 19',prev:'M15 5L8 12 15 19',mute:'M3 9H7L12 5V19L7 15H3ZM16 10L21 15M21 10L16 15',sound:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18'};
function icon(k){return '<svg viewBox="0 0 24 24" fill="'+(k=='play'?'currentColor':'none')+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+icons[k]+'"/></svg>'}
function control(id,k,title){let b=$('#'+id);b.innerHTML=icon(k);b.title=title;b.setAttribute('aria-label',title)}
control('prev','prev','Назад');control('next','next','Дальше');control('music','mute','Включить музыку');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let moving=!reduced.matches;
function motion(){
 document.body.classList.toggle('still',!moving);
 document.body.classList.toggle('paused',document.hidden||!moving||dlg.open);
 control('motion',moving?'pause':'play',moving?'Остановить фон':'Включить фон');
}
icons.pause='M9 5V19M15 5V19';
motion();
document.addEventListener('visibilitychange',motion);
reduced.onchange=()=>{moving=!reduced.matches;motion()};
dlg.addEventListener('close',motion);
const art=['oils','cosmetics','glycols','plasticizers','paint','wholesale'];
const captions=['Масла','Косметика','Гликоли','Пластификаторы','Краски','Оптовые поставки'];
const examples=['поликор','polikarbonat','gjkbrfh,jyfn'];
function feature(kind){
 switch(kind){
 case 'adResults':return '<div class="adgrid"><div><b>≈ 221 528 ₽</b>расходы</div><div><b>469 009</b>показы</div><div><b>16 731</b>клики</div><div><b>Нет данных</b>заявки из рекламы</div></div><button class="opt" id="adinfo">Как считали</button>';
 case 'robot':return '<div class="machine"><b>ГРОМ</b><img alt="Робот-разрушитель ГРОМ" src="sites/robot.webp"></div>';
 case 'audit':return '<div class="audit">'+[['1 700','проверено напрямую'],['2 601','по журналу сервера'],['2','ошибки 404']].map(([n,t])=>'<div><strong>'+n+'</strong>'+t+'</div>').join('')+'</div>';
 case 'art':return '<div class="art">'+art.map((v,j)=>'<button data-art="'+j+'" aria-label="Увеличить макет. '+captions[j]+'"><img alt="'+captions[j]+'" src="sites/'+v+'.png"></button>').join('')+'</div>';
 case 'flow':return '<div class="flow">Форма <i></i> Проверка <i></i> Цель в Директе</div>';
  case 'search':return '<div class="actions">'+examples.map((x,j)=>'<button class="opt" data-query="'+j+'">'+x+'</button>').join('')+'</div><output id="result">Выбери вариант написания</output>';
 default:return '';
 }
}
function chapters(){
 modal('<h3>Главы года</h3><div class="toc">'+stories.map(([l,t],j)=>'<button data-index="'+j+'" '+(j===pos?'aria-current="step"':'')+'><span>'+l+'</span>'+t+'</button>').join('')+'</div>');
 sec.querySelector('[aria-current]').scrollIntoView({block:'center'});
}

function show(i){
const before=pos;
pos=Math.min(N-1,Math.max(i,0));let [label,title,copy,kind,right,why]=stories[pos],q=Array.isArray(kind),done=pos in answers;
let s='<small>'+label+'</small><h2 class="'+(kind==='big'?'big':'')+'">'+title+'</h2>';
if(!pos)s='<h1>'+title+'</h1><button class="cta" id="start">'+icon('play')+'Смотреть итоги</button>';
else if(kind==='end'){
s+='<p>'+copy+'</p><small>Верных ответов — '+Object.keys(answers).filter(j=>answers[j]===stories[j][4]).length+' из '+stories.filter(x=>Array.isArray(x[3])).length+'</small><div class="actions"><button class="cta" id="card">Открытка года</button><button class="opt" id="again">Сначала</button></div>'
}else{
if(kind==='totals')s+=totals()+'<button class="cta" id="gallery">Смотреть сайты</button><small>Нажми на число, чтобы открыть список</small>';
if(kind==='pair')s+='<div class="duo">'+right.map(i=>siteLink(sites.find(row=>row[0]===i))).join('')+'</div><button class="opt" id="gallery">Все сайты</button>';
if(kind==='project')s='<div class="summary">'+s+'<p>'+copy+'</p><button class="opt" id="gallery">Все сайты</button></div>'+siteLink(sites.find(row=>row[0]===right));
if(kind==='campaigns')s+='<button class="opt" data-metric="3">Кампании по проектам</button>';
if(kind==='hours')s+='<div class="clock"><output>'+hourText(12)+'</output><div class="bars">'+hours.map((n,j)=>'<button data-hour="'+j+'" class="'+(j===12?'selected':'')+'" aria-label="'+hourText(j)+'"><i style="height:'+Math.max(2,n/602*100)+'%"></i></button>').join('')+'</div><div class="ticks"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div></div>';
if(kind==='chart')s+='<div id="chart">'+monthly.map((n,j)=>'<div>'+n+'<b style="height:'+Math.max(2,n/782*13)+'vh"></b>'+['Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек'][j]+'</div>').join('')+'</div>';
if(kind!=='project'&&(done||copy))s+='<p>'+(done?why:copy)+'</p>';
if(kind==='robot'||kind==='art')s='<div class="summary">'+s+'</div>'+feature(kind);
else s+=feature(kind);
if(q)s+='<div class="actions">'+kind.map((v,j)=>'<button data-answer="'+j+'" class="opt '+(done?(j===right?'good':answers[pos]===j?'bad':''):'')+'" '+(done?'disabled':'')+'>'+v+'</button>').join('')+'</div>'+(done?'<button class="cta" id="go">'+(answers[pos]===right?'Верно! Дальше':'Дальше')+'</button>':'');
if(kind==='chart')s+='<button data-info><u>Как считали</u></button>'}
main.innerHTML='<article class="'+(['robot','project','art'].includes(kind)?'showcase':'')+'">'+s+'</article>';if(!pos)main.firstElementChild.prepend(sphere);main.scrollTop=0;
if(before!==pos&&!reduced.matches&&moving){
 const slide=main.firstElementChild,dir=Math.sign(pos-before);
 slide.animate([{opacity:0,transform:'translate3d('+dir*26+'px,8px,0)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.72,.24,1)'});
}
$('#progress').textContent=(pos+1)+' / '+N;

$('#prev').disabled=!pos;$('#next').disabled=pos===N-1;
for(const [j,b] of dots.entries())b.classList.toggle('on',j===pos)}
const dots=stories.map(([l,t],j)=>{const b=document.createElement('button');b.dataset.index=j;b.setAttribute('aria-label',l+' · '+t);$('#dots').append(b);return b});
function modal(html){sec.innerHTML=html;dlg.showModal();motion();dlg.scrollTop=0}
function info(){modal('<h3>Как считали</h3><p>Графики, серия дней и викторина основаны на исходной выборке ноутбука. В ней 157 локальных чатов Codex с 21 мая по 28 декабря 2026 года. Данные этого компьютера дополняют истории проектов. Время московское. За январь–апрель данных нет.</p><p>Служебные записи и одинаковые сообщения в одну секунду исключены. Для викторины считали только ответы из одного слова.</p>')}
function card(){
let b=document.createElement('canvas');b.width=1080;b.height=1440;let c=b.getContext('2d');c.fillStyle='#020412';c.fillRect(0,0,1080,1440);c.drawImage(sky,0,0,1080,1440);c.drawImage(back,0,0,1080,1440);c.drawImage(sphere,395,195,290,290);c.textAlign='center';
for(let [s,y,z] of [['ChatGPT   /   Wrapped 2026',110,36],['Алишер',640,112],[portfolio.length+'+ проектов',790,85],[builds.length+'+ сайтов с нуля',914,48],[moves.length+'+ переносов сайтов',1000,48],['Вёл '+adCount+' рекламных кампаний',1086,48],['По данным CRM и переписок за 2026 год',1320,32]]){c.font=z+'px Arial';c.fillStyle=z>45?'white':'#bed6ff';c.fillText(s,540,y)}
let src=b.toDataURL();modal('<img alt="Открытка с итогами года" src="'+src+'"><a href="'+src+'" download="Alisher-2026.png">Скачать PNG</a>')}
document.onclick=e=>{let b=e.target.closest('button');if(!b)return;
if(b.id==='adinfo'){modal('<h3>Какие данные вошли</h3><p>БДСЗ — 26–30 октября. SHTOX — 4–25 ноября и 1–14 декабря. ВЕЗЕН — декабрьский отчёт после запуска 22 декабря.</p><p>За декабрь у SHTOX известны показы за 9 и 10 декабря. У ВЕЗЕН учтены только расходы и клики. Сравнивать показатели между собой как единую воронку нельзя.</p><p>Расходы взяты из отчётов без пересчёта НДС. Недельные лимиты исключены. Заявки по всем кампаниям подтвердить не удалось. Покупки, клики по телефону и переходы к записи учитываются отдельно.</p>');return}
if(b.id==='motion'){moving=!moving;motion();return}
if(b.id==='chapters'){chapters();return}
if(b.dataset.art!=null){let j=+b.dataset.art;modal('<h3>'+captions[j]+'</h3><img alt="'+captions[j]+'" src="sites/'+art[j]+'.png">');return}
if(b.dataset.query!=null){document.querySelectorAll('[data-query]').forEach(x=>x.classList.toggle('good',x===b));$('#result').textContent='«'+examples[+b.dataset.query]+'» — поликарбонат';return}
if(b.dataset.metric!=null){breakdown(+b.dataset.metric);return}
if(b.dataset.hour!=null){$('.bars .selected').classList.remove('selected');b.classList.add('selected');$('output').textContent=hourText(+b.dataset.hour);return}
if(b.dataset.index!=null){dlg.close();show(+b.dataset.index);return}
if(b.dataset.answer!=null){answers[pos]=+b.dataset.answer;show(pos);return}
if(b.hasAttribute('data-info')){info();return}switch(b.id){case 'gallery':showGallery();break;case 'prev':show(pos-1);break;case 'go':case 'start':case 'next':show(pos+1);break;
case 'music':if(music.paused){music.volume=.36;music.play().catch(()=>modal('<p>Не удалось включить музыку. Проверь доступ к аудиофайлу.</p>'))}else music.pause();break;

case 'again':answers={};show(0);break;case 'card':card();break;case 'info':info();break;case 'close':dlg.close();break;
}}
music.onplay=()=>control('music','sound','Выключить музыку');music.onpause=()=>control('music','mute','Включить музыку');


document.onkeydown=e=>{if(dlg.open)return;if(e.key==='ArrowRight')show(pos+1);if(e.key==='ArrowLeft')show(pos-1)};
let x,y;main.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};main.ontouchend=e=>{let t=e.changedTouches[0],dx=t.clientX-x;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(t.clientY-y)*1.4)show(pos-Math.sign(dx))};show(0)
