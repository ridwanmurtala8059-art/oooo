const fs = require('fs');
const path = require('path');
function walk(dir){
  let res=[];
  fs.readdirSync(dir).forEach(f=>{
    const p=path.join(dir,f);
    if(fs.statSync(p).isDirectory()) res=res.concat(walk(p));
    else if(p.endsWith('.ts')) res.push(p);
  });
  return res;
}
const files=walk(path.join(__dirname,'../src'));
let found=0;
for(const f of files){
  const s=fs.readFileSync(f,'utf8');
  const re=/callback_data\s*:\s*(["'`])([\s\S]*?)\1/g;
  let m;
  while((m=re.exec(s))){
    const val=m[2];
    if(val.length>64){
      console.log(`${f}:${m.index} length=${val.length} -> ${val.slice(0,120)}${val.length>120?'...':''}`);
      found++;
    }
  }
}
console.log('total long:',found);
