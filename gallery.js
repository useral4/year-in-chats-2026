const sites=[
 [17,'https://kinavapro.ru/','KinavaPro','kinavapro.ru'],
 [11,"https://useral4.github.io/tdvasya-design/","ТД Вася","Макет на GitHub Pages"],
 [12,"https://useral4.github.io/td-mebel-preview/","ТД Мебель","Макет на GitHub Pages"],
 [13,"https://interkem.ru/","Интеркем","interkem.ru"],
 [14,"https://рабочийрезерв.рф/","Рабочий Резерв","рабочийрезерв.рф"],
 [15,"https://medform.195.208.122.123.sslip.io/","МедФорм","Демоверсия"],
 [16,"sites/16.jpg","СМП МАРКО","Увеличить снимок"],
 [3,"https://shtox.ru/","SHTOX","shtox.ru"],
 [2,"https://tdvasya.ru/","ТД Вася","tdvasya.ru"],
 [1,"https://пилки-шоп.рф/","ПИЛКИ","пилки-шоп.рф"],
 [0,"https://supremcar.ru/","SupremCar","supremcar.ru"],
 [6,"https://deconstruction.ru/","Deconstruction","deconstruction.ru"],
 [10,"https://pozharof.net/","ПожароФ","pozharof.net"]
];
function siteLink([i,url,name,caption]){
 return '<a class="site" href="'+url+'" target="_blank" rel="noopener noreferrer" aria-label="'+name+' · '+caption+' (в новой вкладке)"><img alt="Сайт '+name+'" src="'+(i===17?"sites/kinava.png":"sites/"+i+".jpg")+'" width="1280" height="720" decoding="async"><span><b>'+name+'</b><em>'+caption+'</em></span></a>'
}
function showGallery(){
 dlg.classList.add('gallery');
 modal('<h3>Сайты 2026 года</h3><div class="grid">'+sites.map(siteLink).join('')+'</div>');
}
dlg.addEventListener('close',()=>dlg.classList.remove('gallery'));
