import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = file => readFile(path.join(root, file), 'utf8');
const validId = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const sections = JSON.parse(await read('catalog/sections.json'));
const sectionIds = new Set(sections.map(s => s.id));
if (sections.length !== sectionIds.size || sections.some(s => !validId(s.id) || !s.title?.trim())) throw Error('Проверьте разделы');
const items = [];
for (const entry of await readdir(path.join(root,'components'), {withFileTypes:true}).catch(e => { if(e.code === 'ENOENT') return []; throw e; })) {
  if (!entry.isDirectory()) continue;
  const dir = 'components/' + entry.name + '/';
  const m = JSON.parse(await read(dir + 'meta.json'));
  if (!validId(m.id) || entry.name !== m.id || !m.title?.trim() || !sectionIds.has(m.section) || !['draft','imported','accepted'].includes(m.status)) throw Error(dir + 'meta.json');
  if (!(await read(dir + 'README.md')).trim()) throw Error(dir + 'README.md');
  if (m.example && m.image || (m.status === 'accepted' && !m.example && !m.image && !m.source)) throw Error('Проверьте предпросмотр ' + dir);
  const item = {id:m.id, title:m.title, section:m.section, status:m.status, summary:m.summary || '', gap:m.gap || ''};
  for (const key of ['example','image']) {
    if (!(key in m)) continue;
    if (typeof m[key] !== 'string' || !m[key].split('/').every(p => /^[\p{L}\p{N}_-][\p{L}\p{N}_. -]*$/u.test(p)) || !(await stat(path.join(root,dir,m[key]))).isFile()) throw Error(dir + key);
    item[key] = dir + m[key].split('/').map(encodeURIComponent).join('/');
  }
  if(m.source) {
    const source = 'foundations/ui-kit/components/' + m.id + '/';
    const lines = (await read(source + 'README.md')).trimEnd().split(/\r?\n/);
    let next = 1;
    for(const range of m.source.ranges) {
      if (range.start !== next || range.end < next || !range.group || !range.head) throw Error('Пропуск в правилах ' + dir);
      next = range.end + 1;
    }
    if (next !== lines.length + 1) throw Error('Неполное покрытие README ' + dir);
    if(m.source.standalone) await stat(path.join(root,source,'example/index.html'));
    item.source = true;
    item.standalone = m.source.standalone;
  }
  items.push(item);
}
items.sort((a,b) => a.title.localeCompare(b.title,'ru') || a.id.localeCompare(b.id));
const output = JSON.stringify({sections,items},null,2) + '\n';
if(process.argv.includes('--check')) {
  if ((await read('catalog/index.json')).replace(/\r\n/g,'\n') !== output) throw Error('Пересоберите индекс каталога');
} else {
  await writeFile(path.join(root,'catalog/index.json'),output);
}
console.log('Компонентов в каталоге: ' + items.length);
