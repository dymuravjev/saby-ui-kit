'use strict';
const menu = document.getElementById('menu');
const panel = document.getElementById('panel');
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
async function loadCatalog() {
  const response = await fetch('catalog/index.json');
  if (!response.ok) throw new Error();
  const { sections, items } = await response.json();
  const links = new Map();
  for (const section of sections) {
    const group = items.filter(item => item.section === section.id);
    if (!group.length) continue;
    const list = element('div', '', 'ml ml--nav');
    menu.append(element('h2', section.title), list);
    for (const item of group) {
      const link = element('a', '', 'ml__item');
      link.href = '#' + item.id;
      link.append(element('span', item.title, 'ml__caption'));
      links.set(item.id, link);
      list.append(link);
    }
  }
  function show() {
    const id = location.hash.slice(1) || items[0]?.id;
    const item = items.find(entry => entry.id === id);
    for (const [key, link] of links) {
      if (key === id) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
      link.classList.toggle('is-selected', key === id);
    }
    panel.replaceChildren();
    if (!item) {
      panel.append(element('h2', items.length ? 'Компонент не найден' : 'Каталог компонентов'),
        element('p', items.length ? 'Выберите компонент в списке.' : 'В этой редакции пока нет карточек компонентов.'));
      return;
    }
    panel.append(element('h2', item.title));
    if (item.status === 'draft') panel.append(element('p', 'Черновик'));
    if (item.example) {
      const frame = element('iframe');
      frame.title = 'Пример — ' + item.title;
      frame.src = item.example;
      panel.append(frame);
    } else if (item.image) {
      const image = element('img');
      image.alt = 'Эталон — ' + item.title;
      image.src = item.image;
      panel.append(image);
    }
    const details = element('details');
    details.open = !item.example && !item.image;
    details.append(element('summary', 'Описание компонента'), element('pre', item.doc));
    panel.append(details);
  }
  window.addEventListener('hashchange', show);
  show();
}
loadCatalog().catch(() => panel.replaceChildren(element('p', 'Не удалось загрузить каталог. Проверьте сборку и запустите локальный сервер.')));
