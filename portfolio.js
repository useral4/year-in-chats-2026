// Один проект может входить в несколько категорий.
const builds=['SupremCar','ПИЛКИ','ТД Вася','SHTOX','ТД Мебель','БДСЗ / Deconstruction','ВЕЗЕН','Интеркем','СМП МАРКО','Рабочий Резерв','ПНК Насос','КиП','ГРИНАВТО','Потолки Дизайн','ДиАлина'];
const moves=['БДСЗ / Deconstruction','ГРИНАВТО','СМП МАРКО','Рабочий Резерв','ПИЛКИ','Интеркем','МедФорм','САЙТОЖИВИ','ПНК Насос','GMA','SHTOX','КиП','ДиАлина','MebelStyle'];
const ads={'SHTOX':4,'Унитех':3,'VISCIN':3,'ПожароФ':3,'Evergreen':2,'FitLine':2,'ВЕЗЕН':1,'БДСЗ / Deconstruction':1,'Косметология':1};
const adCount=Object.values(ads).reduce((a,b)=>a+b,0);
const others=['Центр Офис','Шоколатье','Демонтаж МСК','FitLine','ГК СД','РусТелега','СтройЛуга','Фундамент-53','КиП','Спектр СПб','Потолки Дизайн','HondaWorld','Meridian Logistic','М-Металл','ДЛ ГРУПП','General Site','Ижора-Кран','АКМ Торг','ДиАлина','ИСПИРР','Krepsteel','PartsRu','GMA','kinavaPro','Мониторинг GS','CRM General Site','prof-cleaning-21.ru','Lishnego.net','ripidoru.com','sarpatio.ru'];
const portfolio=[...new Set([...builds,...moves,...Object.keys(ads),...others])].sort((a,b)=>a.localeCompare(b,'ru'));
const metrics=[
['Проекты',portfolio.length,'проектов','Каждый проект учитывается один раз. В список также входят работы по SEO, дизайну, рекламе и аудиту, а также учебные проекты.',portfolio],
['Разработка',builds.length,'сайтов с нуля','Код написан заново. В некоторых проектах сохранили тексты и каталог прежнего сайта. Макет и магазин считаются один раз.',builds],
['Переносы',moves.length,'сайтов перенёс','13 сайтов переехали на другой сервер, MebelStyle сменил домен. В списке есть рабочие демоверсии. Повторные переезды и резервные копии исключены.',moves],
['Яндекс Директ',adCount,'рекламных кампаний вёл за год','По исходному списку за год ты вёл '+adCount+' рекламных кампаний в '+Object.keys(ads).length+' проектах. В кабинетах есть и другие кампании. Расходы на следующем экране рассчитаны по отдельной выборке.',Object.entries(ads).map(([name,n])=>name+' · '+n)]
];
function totals(){return '<div class="totals">'+metrics.map(([,n,label],i)=>'<button data-metric="'+i+'"><strong>'+n+(i===3?'':'+')+'</strong><span>'+label+'</span></button>').join('')+'</div>'}
function breakdown(i){
 const [title,n,,text,items]=metrics[i];
 modal('<h3>'+title+' · '+n+(i===3?'':'+')+'</h3><p>'+text+'</p><ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+(i===3?'':'<p>Минимум по доступным перепискам, CRM и списку Алишера. Категории пересекаются.</p>'));
}

