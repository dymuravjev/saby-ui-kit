'use strict';
const kit='foundations/ui-kit/';
const revision='69177cfce249df9ef506da7a8d4aa762e4c24bd7';
const github='https://github.com/MarieSmi/ui-kit/blob/'+revision+'/';
const panel=document.querySelector('#panel'),menu=document.querySelector('#menu'),query=document.querySelector('#query');
const markdown=window.markdownit({html:false,linkify:false});
const basicNames={colors:'Цвета',sizes:'Размеры',shadows:'Тени',icons:'Иконки',fonts:'Шрифты'};
const pageNames={preview:'Пример',card:'Карточка',source:'Правила источника',css:'Токены и CSS',gaps:'Пробелы'};
const cache=new Map();
let model, renderId=0;
function node(tag,text,cls){const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n}
function link(text,url,cls){const a=node('a',text,cls);a.href=url;return a}
function resource(url,json=false){
  if(!cache.has(url))cache.set(url,fetch(url).then(r=>{if(!r.ok)throw Error('Файл недоступен: '+url);return json?r.json():r.text()}).catch(e=>{cache.delete(url);throw e}));
  return cache.get(url);
}
function rich(text,base){
  const block=node('div','','rich');block.innerHTML=markdown.render(text);
  for(const a of block.querySelectorAll('a[href]')){const addr=new URL(a.getAttribute('href'),new URL(base,location.href));a.href=addr.href}
  return block;
}
function table(headers,rows){
 const wrap=node('div','','sheet'),t=node('table'),h=t.createTHead().insertRow(),body=t.createTBody();
 for(const label of headers)h.append(node('th',label));
 for(const values of rows){const row=body.insertRow();for(const val of values){const td=row.insertCell();td.append(val instanceof Node?val:document.createTextNode(String(val)))}}
 wrap.append(t);return wrap;
}
function details(label,content,opened=false){const d=node('details');d.open=opened;d.append(node('summary',label),content);return d}
function navLink(title,id,selected){
 const a=link('', '#'+id,'ml__item');a.append(node('span',title,'ml__caption'));
 if(selected){a.setAttribute('aria-current','page');a.classList.add('is-selected')}return a;
}
function renderMenu(id){
 menu.replaceChildren();const term=query.value.trim().toLocaleLowerCase('ru');let count=0;
 for(const section of model.sections){
  const found=model.items.filter(i=>i.section===section.id && (i.title+' '+i.id).toLocaleLowerCase('ru').includes(term));
  if(!found.length)continue;
  const list=node('div','','ml ml--nav');found.forEach(i=>list.append(navLink(i.title,i.id,id===i.id)));
  count+=found.length;menu.append(node('h2',section.title),list);
 }
 if(!count)menu.append(node('p','Компоненты не найдены.'));
}
function title(crumb,name,lead,host=panel){host.append(node('div',crumb,'crumb'),node('h1',name));if(lead)host.append(node('p',lead,'lead'))}
function tabs(options,current,href){const nav=node('nav','','navtabs');nav.setAttribute('aria-label','Разделы страницы');for(const [id,label] of Object.entries(options)){const a=link(label,href(id));if(id===current)a.setAttribute('aria-current','page');nav.append(a)}return nav}
function overview(){
 title('Saby UI Kit','Каталог компонентов',model.items.length+' компонентов. Выберите компонент, чтобы открыть пример, варианты исполнения и правила сборки.');
 for(const section of model.sections){
  const items=model.items.filter(i=>i.section===section.id);if(!items.length)continue;
  const grid=node('div','','grid');for(const i of items){const a=link('','#'+i.id,'tile');a.append(node('b',i.title),node('span',i.summary));grid.append(a)}
  panel.append(node('h2',section.title),grid);
 }
}
function frame(url,label){const f=node('iframe');f.title=label;f.src=url;return f}
async function component(item,tab,host){
 const dir='components/'+item.id+'/',src=kit+dir;
 if(tab==='preview'){
  if(item.example)host.append(frame(item.example,'Проектный пример — '+item.title));
  else if(item.image){const img=node('img','','image');img.src=item.image;img.alt=item.title;host.append(img)}
  else if(item.standalone)host.append(frame(src+'example/index.html','Пример — '+item.title));
  else if(item.id==='scroll-shadow')host.append(frame(dir+'example/index.html','Тени краёв при прокрутке'));
  else host.append(node('p','У этой редакции пока нет отдельного примера.'));
  const links=node('p','','links');
  if(item.source){links.append(link('Все образцы в исходном каталоге ↗',kit+'catalog/index.html#'+item.id),link('Исходные файлы ↗',github+dir+'README.md'));if(item.example && item.standalone)links.append(link('Демо MarieSmi ↗',src+'example/index.html'))}host.append(links);return;
 }
 if(tab==='card'){host.append(rich(await resource(dir+'README.md'),dir+'README.md'));if(item.id==='button')host.append(details('Проектная спецификация кнопки на div',rich(await resource(dir+'project.md'),dir+'project.md')));return}
 if(tab==='gaps'){
  host.append(node('h2','По компоненту'),node('p',item.gap||'Открытые вопросы указаны в карточке.'));
  if(item.source){
   const meta=await resource(dir+'meta.json',true);
   const lines=(await resource(src+'README.md')).replace(/\r\n/g,'\n').split('\n');
   for(const r of meta.source.ranges.filter(r=>r.group==='Ограничения источника')){
    host.append(details(r.head,rich(lines.slice(r.start,r.end).join('\n'),github+dir+'README.md')));
   }
  }
  host.append(link('Общий отчёт о пробелах','#gaps'));return;
 }
 const meta=await resource(dir+'meta.json',true);
 if(tab==='source'){
  const lines=(await resource(src+'README.md')).replace(/\r\n/g,'\n').split('\n');
  for(const group of new Set(meta.source.ranges.map(r=>r.group))){
   host.append(node('h2',group));for(const r of meta.source.ranges.filter(r=>r.group===group)){
    const section=lines.slice(r.start-1,r.end);if(/^#/.test(section[0]))section.shift();
    const body=rich(section.join('\n'),github+dir+'README.md');body.append(link('Строки '+r.start+'–'+r.end+' ↗',github+dir+'README.md#L'+r.start+'-L'+r.end));
    host.append(details(r.head,body,meta.source.ranges.length===1));
   }
  }
 }else{
  const sheet=(await resource(src+item.id+'.css')).replace(/\/\*[\s\S]*?\*\//g,'');
  const rows=[];for(const m of sheet.matchAll(/([^{}]+)\{([^{}]*)\}/g)){
   const selector=m[1].trim();for(const declaration of m[2].split(';')){const sep=declaration.indexOf(':');if(sep<0)continue;
    const value=declaration.slice(sep+1).trim();if(value.includes('var('))rows.push([selector,declaration.slice(0,sep).trim(),value]);}
  }
  host.append(node('p','Селектор задаёт часть или состояние. Выражения включают глобальные токены и промежуточные переменные компонента.'),link('Полный CSS ↗',github+dir+item.id+'.css'),table(['Селектор','Свойство','Выражение'],rows));
 }
}
function inputControl(label){const n=node('input','','filter');n.type='search';n.placeholder=label;n.setAttribute('aria-label',label);return n}
function select(label,pairs){const s=node('select');s.setAttribute('aria-label',label);for(const [v,t] of pairs){const o=node('option',t);o.value=v;s.append(o)}return s}
async function basics(id,host){
 const data=await resource('catalog/basics.json',true);host.append(tabs(basicNames,id,k=>'#'+k));
 host.append(details('Общие правила токенов, тем и шрифтов',rich(await resource('foundations/source.md'),'foundations/source.md')));
 const out=node('div');
 if(id==='fonts'){
  const text=await resource(kit+'fonts/fonts.css');const rows=[];
  for(const match of text.matchAll(/@font-face\s*\{([^}]+)\}/g)){const b=match[1],get=k=>b.match(new RegExp(k+':\\s*([^;]+)'))?.[1]?.replaceAll('"','')||'normal';const file=b.match(/url\("([^"]+)"/)?.[1];if(file)rows.push([get('font-family'),get('font-style'),get('font-weight'),link(file,kit+'fonts/'+file)])}
  host.append(table(['Семейство','Стиль','Начертание','Основной файл'],rows));return;
 }
 const bar=node('div','','controls'),filter=inputControl(id==='icons'?'Найти иконку':'Найти токен');bar.append(filter);host.append(bar,out);
 if(id==='icons'){
  const font=select('Иконочный шрифт',[['1','cbuc-icons'],['2','cbuc-icons24']]);bar.append(font);const entries=data.icons.split(',').map(s=>s.split(' '));let limit=100;
  function show(){const list=entries.filter(([n,c,mask])=>(Number(mask)&Number(font.value))&&(n+' '+c).toLowerCase().includes(filter.value.toLowerCase()));const grid=node('div','','icons');out.replaceChildren(node('p','Найдено: '+list.length),grid);for(const [n,c] of list.slice(0,limit)){const card=node('div','','tile'),g=node('span',String.fromCodePoint(parseInt(c,16)),'glyph');g.style.fontFamily=font.selectedOptions[0].text;card.append(g,node('b',n),node('code','U+'+c.toUpperCase()));grid.append(card)}if(list.length>limit){const more=node('button','Показать ещё');more.onclick=()=>{limit+=200;show()};out.append(more)}}
  filter.oninput=font.onchange=()=>{limit=100;show()};show();return;
 }
 const sizes=id==='sizes',modes=sizes?['mobile','large','large-mobile']:['default-dark','large-light','dark-v3','large-dark','pink','dark-v2','blackblue','gray'];
 const mode=select('Режим токенов',[['',sizes?'Стандартный размер':'Светлая тема'],...modes.map(m=>[m,m])]);bar.append(mode);
 const css=await resource(kit+'tokens.css');const blocks=new Map();
 for(const m of css.matchAll(/(:root|html\[[^\]]+\]|\[data-ui-[^\]]+\])\s*\{([^}]+)\}/g)){const map=new Map();for(const d of m[2].matchAll(/(--[\w-]+):\s*([^;]+);/g))map.set(d[1],d[2].trim());blocks.set(m[1],map)}
 const names=data.collections[{colors:'globalColor',sizes:'globalSize',shadows:'globalShadow'}[id]];
 function show(){
 const values=new Map(blocks.get(':root'));for(const [k,map] of blocks)if(mode.value&&k.includes('"'+mode.value+'"'))for(const [n,v] of map)values.set(n,v);
 const resolve=(v,depth=0)=>depth>12?v:v.replace(/var\((--[\w-]+)\)/g,(a,k)=>values.has(k)?resolve(values.get(k),depth+1):a);
 const rows=names.filter(n=>n.includes(filter.value.trim().toLowerCase())).map(n=>{const val=values.get(n)||'',resolved=resolve(val),cell=node('span');if(CSS.supports('color',resolved)){const sw=node('i','','sample');sw.style.backgroundColor=resolved;cell.append(sw)}cell.append(document.createTextNode(resolved));return [node('code',n),node('code',val),cell]});out.replaceChildren(table(['Токен','Определение','Значение'],rows));}
 mode.onchange=filter.oninput=show;show();
}
async function render(){
 const current=++renderId;const [id='all',view='preview']=location.hash.slice(1).split('/');const key=id||'all';panel.replaceChildren();renderMenu(key);
 const family=key==='gaps'?'gaps':basicNames[key]?'colors':'all';
 for(const a of document.querySelectorAll('.mast nav a')){if(a.hash==='#'+family)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
 document.querySelector('#toggle').setAttribute('aria-expanded','false');
 try{if(key==='all'){overview();return}
 if(key==='gaps'){const body=node('div');panel.append(body);body.append(rich(await resource('rules/source-gaps.md'),'rules/source-gaps.md'));for(const a of body.querySelectorAll('a')){const m=a.pathname.match(/\/components\/([^/]+)\/README\.md$/);if(m)a.href='#'+m[1]+'/gaps'}return}
 if(basicNames[key]){title('Основы дизайн-системы',basicNames[key]);const body=node('div');panel.append(body);await basics(key,body);return}
 const item=model.items.find(i=>i.id===key);if(!item){title('Каталог','Страница не найдена');panel.append(link('Все компоненты','#all'));return}
 const section=model.sections.find(s=>s.id===item.section);title(section.title+' / '+item.id,item.title,item.summary);
 const options=item.source?pageNames:{preview:'Пример',card:'Карточка',gaps:'Пробелы'};const tab=Object.hasOwn(options,view)?view:'preview';
 panel.append(tabs(options,tab,k=>'#'+key+(k==='preview'?'':'/'+k)));const host=node('div');panel.append(host);await component(item,tab,host);
 }catch(e){if(current===renderId)panel.append(node('p','Не удалось открыть материал. '+e.message))}
}
query.oninput=()=>{
 if(model)renderMenu(location.hash.slice(1).split('/')[0]);
 if(matchMedia('(max-width:720px)').matches)toggle.setAttribute('aria-expanded',String(Boolean(query.value.trim())));
};
const toggle=document.querySelector('#toggle');toggle.onclick=()=>toggle.setAttribute('aria-expanded',toggle.getAttribute('aria-expanded')!=='true');
resource('catalog/index.json',true).then(m=>{model=m;window.addEventListener('hashchange',render);render()}).catch(e=>panel.append(node('p',e.message)));
