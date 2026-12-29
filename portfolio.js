// Один проект может входить в несколько категорий.
const builds=['SupremCar','ПИЛКИ','ТД Вася','SHTOX','ТД Мебель','БДСЗ / Deconstruction','ВЕЗЕН','Интеркем','СМП МАРКО','Рабочий Резерв','ПНК Насос','КиП','ГРИНАВТО','Потолки Дизайн','ДиАлина'];
const moves=['БДСЗ / Deconstruction','ГРИНАВТО','СМП МАРКО','Рабочий Резерв','ПИЛКИ','Интеркем','МедФорм','САЙТОЖИВИ','ПНК Насос','GMA','SHTOX','КиП','ДиАлина','MebelStyle'];
const ads={"VISCIN":7,"ПожароФ":5,"ДЛ ГРУПП":4,"Evergreen":3,"SHTOX":2,"Косметология":1,"SupremCar":1,"ВЕЗЕН":1,"БДСЗ / Deconstruction":1,"М-Металл":1,"САЙТОЖИВИ":1};
const adCount=Object.values(ads).reduce((a,b)=>a+b,0);
const others=['Унитех','Центр Офис','Шоколатье','Демонтаж МСК','FitLine','ГК СД','РусТелега','СтройЛуга','Фундамент-53','КиП','Спектр СПб','Потолки Дизайн','HondaWorld','Meridian Logistic','М-Металл','ДЛ ГРУПП','General Site','Ижора-Кран','АКМ Торг','ДиАлина','ИСПИРР','Krepsteel','PartsRu','GMA','kinavaPro','Мониторинг GS','CRM General Site','prof-cleaning-21.ru','Lishnego.net','ripidoru.com','sarpatio.ru'];
const portfolio=[...new Set([...builds,...moves,...Object.keys(ads),...others])].sort((a,b)=>a.localeCompare(b,'ru'));
const metrics=[
['Проекты',portfolio.length,'проектов','Каждый проект учитывается один раз. В список также входят работы по SEO, дизайну, рекламе и аудиту, а также учебные проекты.',portfolio],
['Разработка',builds.length,'сайтов с нуля','Код написан заново. В некоторых проектах сохранили тексты и каталог прежнего сайта. Макет и магазин считаются один раз.',builds],
['Переносы',moves.length,'сайтов перенёс','13 сайтов переехали на другой сервер, MebelStyle сменил домен. В списке есть рабочие демоверсии. Повторные переезды и резервные копии исключены.',moves],
['Яндекс Директ',adCount,'кампаний в твоих проектах','Оценка на 29 декабря',Object.entries(ads)]
];
function totals(){return '<div class="totals">'+metrics.map(([,n,label],i)=>'<button data-metric="'+i+'"><strong>'+n+(i===3?'':'+')+'</strong><span>'+label+'</span></button>').join('')+'</div>'}
function breakdown(i){
 if(i===3){
 const rows=metrics[3][4],max=Math.max(...Object.values(ads));
 modal('<h3>Яндекс Директ</h3><p class="adlead">'+adCount+' кампаний в '+rows.length+' проектах</p><div class="adrows">'+rows.map(([name,n])=>'<div class="adrow"><span>'+name+'</span><i aria-hidden="true" style="--pct:'+100*n/max+'%"></i><b>'+n+'</b></div>').join('')+'</div><details class="adnote"><summary>Как считали</summary><p>На 29 декабря нашли '+(adCount-1)+' разных номеров в Директе и отчётах. Ещё одну действующую кампанию САЙТОЖИВИ учли по правкам объявлений. Повторные запуски с тем же номером и черновики не добавляли.</p><p>Это оценка по проектам. В общих кабинетах авторство отдельных изменений не проверено. По Унитеху и FitLine данных для сверки не хватило. По SHTOX учли Поиск и РСЯ. Отдельный номер ретаргетинга не подтверждён.</p></details>');return
 }
 const [title,n,,text,items]=metrics[i];
 modal('<h3>'+title+' · '+n+(i===3?'':'+')+'</h3><p>'+text+'</p><ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+(i===3?'':'<p>Минимум по доступным перепискам, CRM и списку Алишера. Категории пересекаются.</p>'));
}

