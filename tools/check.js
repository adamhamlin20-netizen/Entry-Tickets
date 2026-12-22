// Checks the question bank. Run: node tools/check.js
const fs=require("fs"),path=require("path"),vm=require("vm"),dir=path.join(__dirname,"..","content");
const box={};vm.createContext(box);
vm.runInContext(fs.readFileSync(path.join(dir,"courses.js"),"utf8")+";this.COURSES=COURSES",box);
let bad=0;const LISTS=["questions","terms","sorts","events","puzzles"];
const rows=[],used=new Set(),pics=path.join(dir,"sources");
const now=fs.readFileSync(path.join(dir,"current-units.txt"),"utf8");
for(const c of box.COURSES){const m=new RegExp(c.name+"[^\\d\\n]*(\\d+)","i").exec(now);if(!m||!c.units.some(u=>u.id===+m[1])){bad++;console.log(`current-units.txt: ${c.name} needs a unit number`)}}
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith(".js")&&f!=="courses.js").sort()){
  const say=(where,m)=>{bad++;console.log(`${f}: ${where}: ${m}`)};
  let calls=[];box.addUnit=(...a)=>calls.push(a);
  try{vm.runInContext(fs.readFileSync(path.join(dir,f),"utf8"),box,{filename:f})}catch(e){say("file",e.message);continue}
  if(calls.length!==1){say("file","must call addUnit exactly once");continue}
  const [c,u,d]=calls[0],unit=box.COURSES.find(x=>x.id===c)?.units.find(x=>x.id===u);
  if(!unit||f!==`${c}-${u}.js`){say("file",`name or addUnit("${c}", ${u}) does not match a unit`);continue}
  for(const k of Object.keys(d))if(!LISTS.includes(k))say(k,"is not a known list");
  const text=(w,o,k,max)=>{const v=o[k];if(typeof v!=="string"||!v.trim())return say(w,`${k} is missing`);if(v.length>max)say(w,`${k} is ${v.length} characters, the limit is ${max}`);if(/<\/?[a-z]/i.test(v))say(w,`${k} has HTML in it`)};
  const seen={};
  for(const k of LISTS)(d[k]||[]).forEach((o,i)=>{const w=`${k} ${i+1}`;
    for(const t of k==="puzzles"?(o.topics?.length?o.topics:[undefined]):[o.topic])if(!unit.topics[t])say(w,`topic "${t}" is not in this unit`);
    const key=k+"|"+String(o.event??o.term??o.prompt??JSON.stringify(o.groups)).toLowerCase();if(seen[key])say(w,"repeats "+seen[key]);seen[key]=w;
    if(k==="questions"){text(w,o,"prompt",220);if(o.source){const s=o.source,v=w+" source";text(v,s,"credit",200);
        if(!!s.quote===!!s.image)say(v,"needs either a quote or an image");
        if(s.quote)text(v,s,"quote",420);
        if(s.image){text(v,s,"alt",500);used.add(s.image);if(!fs.existsSync(path.join(pics,s.image)))say(v,`${s.image} is not in content/sources`)}}text(w,o,"why",320);
      if(!Array.isArray(o.options)||o.options.length!==4||new Set(o.options.map(x=>String(x).trim().toLowerCase())).size!==4)say(w,"needs four different options");
      else o.options.forEach((_,j)=>text(w+" options",o.options,j,120))}
    if(k==="terms"){text(w,o,"term",24);text(w,o,"meaning",180);
      if(!/^[A-Za-z][A-Za-z '’-]{3,23}$/.test(o.term||""))say(w,"term must be 4 to 24 letters, spaces, hyphens and apostrophes");
      else if(String(o.meaning).toLowerCase().includes(o.term.toLowerCase()))say(w,"the meaning contains the term")}
    if(k==="sorts"){text(w,o,"prompt",160);const g=o.groups||[],it=o.items||[];
      if(g.length<2||g.length>3)say(w,"needs 2 or 3 groups");if(it.length<6||it.length>10)say(w,"needs 6 to 10 items");
      g.forEach((_,j)=>text(w+" groups",g,j,40));
      it.forEach((x,j)=>{text(`${w} item ${j+1}`,x,"text",120);text(`${w} item ${j+1}`,x,"why",240);if(!g[x.group])say(`${w} item ${j+1}`,"group is not a position in groups")});
      g.forEach((n,j)=>{if(!it.some(x=>x.group===j))say(w,`nothing goes in "${n}"`)})}
    if(k==="puzzles"){const g=o.groups||[],all=g.flatMap(x=>x.words||[]).map(x=>String(x).trim().toLowerCase());
      if(g.length!==4||g.some(x=>x.words?.length!==4))say(w,"needs four groups of four words");
      if(new Set(all).size!==all.length)say(w,"uses a word twice");
      g.forEach((x,j)=>{const v=`${w} group ${j+1}`;text(v,x,"name",60);text(v,x,"why",240);(x.words||[]).forEach((_,i)=>text(v+" words",x.words,i,24))})}
    if(k==="events"){text(w,o,"event",140);text(w,o,"why",320);if(!Number.isInteger(o.year))say(w,"year must be a whole number");if(/\b1[4-9]\d\d\b|\b20\d\d\b/.test(o.event))say(w,"event gives away a date")}
  });
  rows.push([f,...LISTS.map(k=>(d[k]||[]).length),(d.questions||[]).filter(q=>q.source).length]);
}
console.log(["unit file",...LISTS,"(questions with a source)"].join("  "));rows.forEach(r=>console.log(r.join("  ")));
for(const f of fs.readdirSync(pics))if(!used.has(f)){bad++;console.log(`content/sources/${f}: no question uses it`)}
console.log(bad?`${bad} problem(s) found`:"No problems found");process.exit(bad?1:0);
