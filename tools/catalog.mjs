import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = file => readFile(path.join(root, file), 'utf8');
const validId = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const hasTitle = value => typeof value === 'string' && value.trim().length > 0;
const sections = JSON.parse(await read('catalog/sections.json'));
const ids = new Set();
for (const section of sections) {
  if (!validId(section.id) || !hasTitle(section.title) || ids.has(section.id)) {
    throw new Error('Проверьте ID и название раздела: ' + JSON.stringify(section));
  }
  ids.add(section.id);
}
const items = [];
const folders = await readdir(path.join(root, 'components'), { withFileTypes: true })
  .catch(error => { if (error.code === 'ENOENT') return []; throw error; });
for (const folder of folders.filter(entry => entry.isDirectory())) {
  const dir = 'components/' + folder.name + '/';
  const meta = JSON.parse(await read(dir + 'meta.json'));
  if (!validId(meta.id) || meta.id !== folder.name || !hasTitle(meta.title) ||
      !ids.has(meta.section) || !['draft', 'accepted'].includes(meta.status)) {
    throw new Error('Некорректная карточка: ' + dir);
  }
  const doc = (await read(dir + 'README.md')).replace(/\r\n/g, '\n');
  if (!doc.trim()) throw new Error('Пустое описание: ' + dir);
  const previews = ['image', 'example'].filter(key => key in meta);
  if (previews.length > 1 || (meta.status === 'accepted' && !previews.length)) {
    throw new Error('Проверьте предпросмотр: ' + dir);
  }
  const item = { id: meta.id, title: meta.title, section: meta.section, status: meta.status, doc };
  for (const key of previews) {
    const file = meta[key];
    if (typeof file !== 'string' || !file.split('/').every(part => /^[\p{L}\p{N}_-][\p{L}\p{N}_. -]*$/u.test(part)) ||
        !(await stat(path.join(root, dir, file))).isFile()) {
      throw new Error('Нет локального файла предпросмотра: ' + dir + file);
    }
    item[key] = dir + file.split('/').map(encodeURIComponent).join('/');
  }
  items.push(item);
}
items.sort((a, b) => a.title.localeCompare(b.title, 'ru') || a.id.localeCompare(b.id));
const output = JSON.stringify({ sections, items }, null, 2) + '\n';
if (process.argv.includes('--check')) {
  if ((await read('catalog/index.json')).replace(/\r\n/g, '\n') !== output) throw new Error('Пересоберите индекс каталога');
} else {
  await writeFile(path.join(root, 'catalog/index.json'), output);
}
console.log('Компонентов в каталоге: ' + items.length);
