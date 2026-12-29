const hours=[74,46,26,8,0,0,0,0,8,27,73,290,602,502,464,398,415,417,180,57,49,83,109,100];
function hourText(j){return String(j).padStart(2,'0')+':00 – '+String(j+1).padStart(2,'0')+':00 · сообщений за период — '+hours[j]}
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
const monthNames=['Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
const personalStats=(items)=>'<div class="facts">'+items.map(([v,label])=>'<div><b>'+v+'</b><span>'+label+'</span></div>').join('')+'</div>';
function monthText(i){return monthNames[i]+' · '+monthly[i]+' из 3 928 сообщений · '+(100*monthly[i]/3928).toFixed(1).replace('.',',')+'%'}
function monthChart(){
 return '<div class="months"><output aria-live="polite">'+monthText(3)+'</output><div class="monthly">'+monthly.map((n,i)=>'<button data-month="'+i+'" aria-pressed="'+(i===3)+'" aria-label="'+monthText(i)+'"><span>'+n+'</span><i style="height:'+Math.max(2,n/782*70)+'%"></i>'+monthNames[i].slice(0,3)+'</button>').join('')+'</div></div>'
}
function localCalendar(i){
 const start=Date.UTC(2026,5+i,1),offset=(new Date(start).getUTCDay()+6)%7,days=localStarts.slice((start-Date.UTC(2026,5,1))/86400000,(Date.UTC(2026,6+i,1)-Date.UTC(2026,5,1))/86400000);
 return '<div class="calnav">'+monthNames.slice(1).map((m,j)=>'<button data-cal="'+j+'" aria-pressed="'+(j===i)+'">'+m.slice(0,3)+'</button>').join('')+'</div><div class="caldays">'+['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(x=>'<small>'+x+'</small>').join('')+'<i></i>'.repeat(offset)+days.map((n,j)=>'<span class="lv'+n+'" title="Новых чатов — '+n+'" aria-label="'+(j+1)+', новых чатов — '+n+'">'+(j+1)+'</span>').join('')+'</div><output aria-live="polite">'+monthNames[i+1]+' · новых чатов — '+days.reduce((a,b)=>a+b,0)+' · дней с новыми чатами — '+days.filter(Boolean).length+'</output>';
}
function distribution(){
 return '<div class="depth">'+depthCounts.map((n,i)=>'<div><span>'+['1','2–4','5–9','10–29','30+'][i]+'</span><i style="--width:'+n/Math.max(...depthCounts)*100+'%"></i><strong>'+n+'</strong></div>').join('')+'</div>'
}

function feature(kind){
 switch(kind){
 case 'overview':return personalStats([['157','чатов'],['176','активных дней'],['22,3','сообщения за активный день']]);
 case 'chart':return monthChart();
 case 'calendar':return '<div class="calendar">'+localCalendar(6)+'</div>';
 case 'depth':return '<div><small>Сообщений в чате / число чатов</small>'+distribution()+'</div>';
 case 'crm':return personalStats([['72','5–31 октября'],['134','ноябрь'],['76','1–14 декабря']]);
 case 'streak':return '<div class="streakline" aria-hidden="true">'+Array.from({length:48},(_,j)=>'<i style="--j:'+j+'"></i>').join('')+'</div>';
 case 'phrases':return personalStats([['173','Продолжи'],['25','Да'],['8','Готово']]);
 case 'diploma':return '<div class="personal"><span>Шоколатье</span><i></i><span>Резервная копия</span></div>';
 case 'soundcheck':return '<div class="waveform" aria-hidden="true">'+Array.from({length:65},(_,j)=>'<i style="height:'+(4+62*Math.pow(Math.sin(j*.55),2)*Math.exp(-((j%22)/7)))+'px"></i>').join('')+'</div>';
 case 'pasta':return '<div class="ingredients"><span>Спагетти</span><span>Фетакса</span><span>Черри</span><span>Базилик</span></div>';
 case 'cinema':return '<div class="hall" aria-hidden="true">'+Array.from({length:44},(_,i)=>'<i class="'+([26,27,28].includes(i)?'seat':'')+'"></i>').join('')+'</div>';
 case 'shop':return '<div class="audit"><div><strong>79</strong>страниц проверено</div><div><strong>213</strong>адресов изображений</div></div>';
 case 'checkout':return '<div class="flow">Корзина<i></i>Письмо<i></i>Телефон</div>';
 case 'sales':return '<div class="audit"><div><strong>10</strong>покупок 1–7 декабря</div><div><strong>5</strong>покупок 8–14 декабря</div></div>';
 case 'adResults':return '<div class="adgrid"><div><b>≈ 426 549 ₽</b>расходы · 25 кампаний</div><div><b>1 379 320</b>показы · 24 кампании</div><div><b>47 232</b>клики · 25 кампаний</div><div><b>Не менее 1</b>заявки из рекламы</div></div><button class="opt" id="adinfo">Как считали</button>';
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
let s='<small>'+label+'</small><h2 class="'+(kind==='streak'?'big':kind==='end'?'ending':'')+'">'+title+'</h2>';
if(!pos)s='<h1>'+title+'</h1><button class="cta" id="start">'+icon('play')+'Смотреть итоги</button>';
else if(kind==='end'){
s+='<p>'+copy+'</p><small>Верных ответов — '+Object.keys(answers).filter(j=>answers[j]===stories[j][4]).length+' из '+stories.filter(x=>Array.isArray(x[3])).length+'</small><div class="actions"><button class="cta" id="card">Открытка года</button><button class="opt" id="again">Сначала</button></div>'
}else{
if(kind==='totals')s+=totals()+'<div class="actions"><button class="cta" id="gallery">Смотреть сайты</button><button class="opt" id="worklog">Другие работы</button></div><small>Нажми на число, чтобы открыть список</small>';
if(kind==='pair')s+='<div class="duo">'+right.map(i=>siteLink(sites.find(row=>row[0]===i))).join('')+'</div><button class="opt" id="gallery">Все сайты</button>';
if(kind==='project')s='<div class="summary">'+s+'<p>'+copy+'</p><button class="opt" id="gallery">Все сайты</button></div>'+siteLink(sites.find(row=>row[0]===right));
if(kind==='campaigns')s+='<button class="opt" data-metric="3">Кампании по проектам</button>';
if(kind==='hours')s+='<div class="clock"><output>'+hourText(12)+'</output><div class="bars">'+hours.map((n,j)=>'<button data-hour="'+j+'" class="'+(j===12?'selected':'')+'" aria-label="'+hourText(j)+'"><i style="height:'+n/602*100+'%"></i></button>').join('')+'</div><div class="ticks"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div></div>';

if(kind!=='project'&&(done||copy))s+='<p>'+(done?why:copy)+'</p>';
if(kind==='art')s='<div class="summary">'+s+'</div>'+feature(kind);
else s+=feature(kind);
if(q)s+='<div class="actions">'+kind.map((v,j)=>'<button data-answer="'+j+'" class="opt '+(done?(j===right?'good':answers[pos]===j?'bad':''):'')+'" '+(done?'disabled':'')+'>'+v+'</button>').join('')+'</div>'+(done?'<button class="cta" id="go">'+(answers[pos]===right?'Верно! Дальше':'Дальше')+'</button>':'');
if(['chart','calendar','depth','overview','hours','phrases'].includes(kind))s+='<button data-info><u>Как считали</u></button>'}
main.innerHTML='<article class="'+(['project','art'].includes(kind)?'showcase':'')+'">'+s+'</article>';if(!pos)main.firstElementChild.prepend(sphere);main.scrollTop=0;
if(before!==pos&&!reduced.matches&&moving){
 const slide=main.firstElementChild,dir=Math.sign(pos-before);
 slide.animate([{opacity:0,transform:'translate3d('+dir*26+'px,8px,0)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.72,.24,1)'});
}
$('#progress').textContent=(pos+1)+' / '+N;

$('#prev').disabled=!pos;$('#next').disabled=pos===N-1;
for(const [j,b] of dots.entries())b.classList.toggle('on',j===pos)}
const dots=stories.map(([l,t],j)=>{const b=document.createElement('button');b.dataset.index=j;b.setAttribute('aria-label',l+' · '+t);$('#dots').append(b);return b});
function modal(html){sec.innerHTML=html;dlg.showModal();motion();dlg.scrollTop=0}
function info(){modal('<h3>Как считали</h3><p>Ноутбук. Из исходных итогов взяты 157 чатов Codex с 21 мая по 28 декабря 2026 года. В них 3 928 сообщений за 176 активных дней. Время московское. Служебные записи и одинаковые сообщения в одну секунду исключены.</p><p>Этот компьютер. В 75 локальных чатах, созданных с 8 июня по 28 декабря, найдено 953 пользовательских сообщения по уникальным идентификаторам внутри чата. Включён архив. Ответы Codex и действия инструментов исключены.</p><p>Календарь показывает даты создания чатов по Москве. Если в какой-то день ты продолжал старый диалог, он не отмечен как новый. Итоги двух устройств не складывались.</p>')}
function card(){
let b=document.createElement('canvas');b.width=1080;b.height=1440;let c=b.getContext('2d');c.fillStyle='#020412';c.fillRect(0,0,1080,1440);c.drawImage(sky,0,0,1080,1440);c.drawImage(back,0,0,1080,1440);c.drawImage(sphere,395,195,290,290);c.textAlign='center';
for(let [s,y,z] of [['ChatGPT   /   Wrapped 2026',110,36],['Алишер',640,112],[portfolio.length+'+ проектов',790,85],[builds.length+'+ сайтов с нуля',914,48],[moves.length+'+ переносов сайтов',1000,48],[adCount+' кампаний в '+Object.keys(ads).length+' проектах',1086,48],['По данным CRM и переписок за 2026 год',1320,32]]){c.font=z+'px Arial';c.fillStyle=z>45?'white':'#bed6ff';c.fillText(s,540,y)}
let src=b.toDataURL();modal('<img alt="Открытка с итогами года" src="'+src+'"><a href="'+src+'" download="Alisher-2026.png">Скачать PNG</a>')}
document.onclick=e=>{let b=e.target.closest('button');if(!b)return;
if(b.id==='adinfo'){modal("<h3>Как считали</h3><p>По 21 кампании есть строки Директа с момента запуска до сверки 29 декабря. В них 205 021 ₽ расходов, 910 311 показов и 29 877 кликов.</p><details class=\"adnote\"><summary>Ещё 4 кампании с частичными данными</summary><p>SHTOX, Поиск и РСЯ — 4–25 ноября и 1–14 декабря. В декабре показы известны только за 9 и 10 число.</p><p>БДСЗ — 26–30 октября. ВЕЗЕН — расходы из декабрьского отчёта и клики с запуска по 29 декабря. Показов нет.</p></details><details class=\"adnote\"><summary>Почему нет итога по всем 27</summary><p>У М-Металла нельзя отделить расходы одной кампании от общей статистики. У САЙТОЖИВИ в отчёте есть только описание работ. Пропуски не заменяли нулями.</p><p>Сумма расходов приблизительная. В отчётах по-разному учтён НДС, часть сумм округлена. Недельные лимиты исключены.</p></details><details class=\"adnote\"><summary>Что известно о заявках</summary><p>21 декабря подтверждена одна заявка из Директа по форме на странице EI 90. Годовой итог неизвестен. Покупки, клики по телефону, переходы к записи и тестовые отправки в число заявок не включали.</p></details>");return}
if(b.id==='worklog'){modal('<h3>Другие работы за год</h3>'+moreWork.map(([l,t,c])=>'<details class="adnote extra"><summary>'+l+' · '+t+'</summary><p>'+c+'</p></details>').join(''));return}
if(b.id==='motion'){moving=!moving;motion();return}
if(b.id==='chapters'){chapters();return}
if(b.dataset.art!=null){let j=+b.dataset.art;modal('<h3>'+captions[j]+'</h3><img alt="'+captions[j]+'" src="sites/'+art[j]+'.png">');return}
if(b.dataset.query!=null){document.querySelectorAll('[data-query]').forEach(x=>x.classList.toggle('good',x===b));$('#result').textContent='«'+examples[+b.dataset.query]+'» — поликарбонат';return}
if(b.dataset.metric!=null){breakdown(+b.dataset.metric);return}
if(b.dataset.month!=null){document.querySelectorAll('[data-month]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('.months output').textContent=monthText(+b.dataset.month);return}
if(b.dataset.cal!=null){$('.calendar').innerHTML=localCalendar(+b.dataset.cal);$('.calendar [aria-pressed=true]').focus({preventScroll:true});return}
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
