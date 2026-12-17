import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const IN_DIR = '/input';
const OUT_DIR = '/output';

const colIndex = new Map();
const colNames = [];
const rowIds = [];
const rowTexts = [];

let curIds = null;
let curTexts = null;

function put(name, text) {
  let idx = colIndex.get(name);
  if (idx === undefined) {
    idx = colNames.length;
    colIndex.set(name, idx);
    colNames.push(name);
  }
  curIds.push(idx);
  curTexts.push(text);
}

function encode(s) {
  for (let i = 0, n = s.length; i < n; i++) {
    const c = s.charCodeAt(i);
    if (c === 34 || c === 44 || c === 10 || c === 13) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
  }
  return s;
}

function walk(obj, prefix) {
  const keys = Object.keys(obj);
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];
    const value = obj[key];
    const name = prefix === '' ? key : prefix + '.' + key;
    if (value === null) {
      put(name, '');
    } else if (typeof value === 'object') {
      if (Array.isArray(value)) put(name, encode(JSON.stringify(value)));
      else walk(value, name);
    } else if (typeof value === 'string') {
      put(name, encode(value));
    } else {
      put(name, value === true ? 'true' : value === false ? 'false' : String(value));
    }
  }
}

const inputName = readdirSync(IN_DIR)[0];
const rows = JSON.parse(readFileSync(IN_DIR + '/' + inputName, 'utf8'));

for (let r = 0; r < rows.length; r++) {
  curIds = [];
  curTexts = [];
  walk(rows[r], '');
  rowIds.push(curIds);
  rowTexts.push(curTexts);
}

const width = colNames.length;
const sortedNames = colNames.slice().sort();
const position = new Int32Array(width);
for (let i = 0; i < width; i++) position[colIndex.get(sortedNames[i])] = i;

const lines = new Array(rows.length + 1);
lines[0] = sortedNames.map((s) => encode(s)).join(',');

const cells = new Array(width).fill('');
for (let r = 0; r < rows.length; r++) {
  const ids = rowIds[r];
  const texts = rowTexts[r];
  for (let j = 0; j < ids.length; j++) cells[position[ids[j]]] = texts[j];
  lines[r + 1] = cells.join(',');
  for (let j = 0; j < ids.length; j++) cells[position[ids[j]]] = '';
}

writeFileSync(OUT_DIR + '/' + inputName.replace(/\.in$/, '') + '.out', lines.join('\n') + '\n');
