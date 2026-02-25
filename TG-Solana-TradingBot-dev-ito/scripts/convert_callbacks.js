const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  fs.readdirSync(dir).forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) results = results.concat(walk(file));
    else if (file.endsWith('.ts')) results.push(file);
  });
  return results;
}

function transformInner(inner) {
  // remove newlines and excessive spaces
  const s = inner.replace(/\n/g, ' ').trim();
  // split by commas not inside quotes
  const parts = s.split(/,(?![^\"]*\")/).map(p=>p.trim()).filter(Boolean);
  const kv = {};
  for (let p of parts) {
    const m = p.match(/^([A-Za-z0-9_]+)\s*:\s*(?:`([^`]*)`|"([^"]*)"|'([^']*)'|([^,]+))/);
    if (!m) return null;
    const key = m[1];
    const val = m[2] ?? m[3] ?? m[4] ?? m[5] ?? '';
    kv[key] = val.toString().trim();
  }
  if (!kv.command) return null;
  // if only command
  const keys = Object.keys(kv);
  if (keys.length === 1) return `"${kv.command}"`;
  // build colon form: command:key=value:...
  const other = keys.filter(k=>k!=='command');
  const parts2 = [kv.command];
  for (const k of other) {
    let v = kv[k];
    // remove surrounding quotes if any
    v = v.replace(/^"|"$/g, '');
    parts2.push(`${k}=${v}`);
  }
  return `"${parts2.join(':')}"`;
}

const files = walk(path.join(__dirname,'../src'));
let total=0, conv=0;
for (const f of files) {
  let src = fs.readFileSync(f, 'utf8');
  const re = /callback_data\s*:\s*JSON.stringify\s*\(\s*\{([\s\S]*?)\}\s*\)\s*,?/g;
  let out = src.replace(re, (m, inner)=>{
    total++;
    const rep = transformInner(inner);
    if (rep) { conv++; return `callback_data: ${rep},`; }
    return m;
  });
  if (out !== src) {
    fs.writeFileSync(f, out, 'utf8');
    console.log('patched', f);
  }
}
console.log('done', total, 'matches,', conv, 'converted');
