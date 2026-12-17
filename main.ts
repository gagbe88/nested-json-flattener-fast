import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const IN_DIR = '/input';
const OUT_DIR = '/output';

const colIndex = new Map();
const colNames = [];
const flatIds = [];
const flatTexts = [];

function encode(s) {
  for (let i = 0, n = s.length; i < n; i++) {
    const c = s.charCodeAt(i);
    if (c === 34 || c === 44 || c === 10 || c === 13) {
      return s.indexOf('"') < 0 ? '"' + s + '"' : '"' + s.replace(/"/g, '""') + '"';
    }
  }
  return s;
}

function walk(obj, prefix, ids, texts) {
  const keys = Object.keys(obj);
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const value = obj[key];
    const name = prefix === '' ? key : prefix + '.' + key;
    let text;
    if (value === null) {
      text = '';
    } else if (typeof value === 'object') {
      if (Array.isArray(value)) {
        text = encode(JSON.stringify(value));
      } else {
        walk(value, name, ids, texts);
        continue;
      }
    } else if (typeof value === 'string') {
      text = encode(value);
    } else {
      text = value === true ? 'true' : value === false ? 'false' : String(value);
    }
    let idx = colIndex.get(name);
    if (idx === undefined) {
      idx = colNames.length;
      colIndex.set(name, idx);
      colNames.push(name);
    }
    ids.push(idx);
    texts.push(text);
  }
}

const inputName = readdirSync(IN_DIR)[0];
const rows = JSON.parse(readFileSync(IN_DIR + '/' + inputName, 'utf8'));

const rowStart = new Int32Array(rows.length + 1);
for (let r = 0; r < rows.length; r++) {
  rowStart[r] = flatIds.length;
  walk(rows[r], '', flatIds, flatTexts);
}
rowStart[rows.length] = flatIds.length;

const width = colNames.length;
const sortedNames = colNames.slice().sort();
const position = new Int32Array(width);
for (let i = 0; i < width; i++) position[colIndex.get(sortedNames[i])] = i;

const lines = new Array(rows.length + 1);
lines[0] = sortedNames.map((s) => encode(s)).join(',');

const cells = new Array(width).fill('');
for (let r = 0; r < rows.length; r++) {
  const from = rowStart[r];
  const to = rowStart[r + 1];
  for (let j = from; j < to; j++) cells[position[flatIds[j]]] = flatTexts[j];
  lines[r + 1] = cells.join(',');
  for (let j = from; j < to; j++) cells[position[flatIds[j]]] = '';
}

writeFileSync(OUT_DIR + '/' + inputName.replace(/\.in$/, '') + '.out', lines.join('\n') + '\n');
