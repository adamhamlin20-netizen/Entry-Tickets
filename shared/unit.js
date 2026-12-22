// Finds the unit in the page address and loads its questions. How to use it: content/README.md
{
const LISTS=["questions","terms","sorts","events","puzzles"],root=new URL("..",document.currentScript.src).href,cache={};
const files={};
window.addUnit=(course,unit,data)=>{files[course+"-"+unit]=data};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

// "us-history-6" to {course, unit}, or null
function find(key){
  const m=/^([a-z-]+)-(\d+)$/.exec(key||""),course=m&&COURSES.find(c=>c.id===m[1]),unit=course&&course.units.find(u=>u.id===+m[2]);
  return unit?{course,unit}:null;
}
function choice(){
  const q=new URLSearchParams(location.search),at=find(q.get("unit"));
  if(!at)return null;
  const topics=(q.get("topics")||"").split(",").filter(t=>at.unit.topics[t]);
  return{...at,key:at.course.id+"-"+at.unit.id,topics,review:q.get("review")!=="off"};
}
const query=(key,topics,review=true)=>"?unit="+key+(topics&&topics.length?"&topics="+topics.join(","):"")+(review?"":"&review=off");
function data(key){
  return cache[key]||=new Promise(done=>{const s=document.createElement("script");
    s.src=root+"content/"+key+".js";s.onload=()=>done(files[key]||{});s.onerror=()=>{delete cache[key];done({})};document.head.append(s)});
}
async function content(key,topics){
  const d=await data(key),out={};
  for(const k of LISTS)out[k]=(d[k]||[]).filter(x=>!topics||!topics.length||(x.topics||[x.topic]).every(t=>topics.includes(t)));
  // Questions built on a quote or picture are kept apart, so a game that can't show the source never gets one
  out.sources=out.questions.filter(q=>q.source);out.questions=out.questions.filter(q=>!q.source);
  return out;
}
// Spiral review: questions and terms from units the class has finished, meaning those numbered before this one.
// Loads the unit just before and two others at random. Each item says which unit it came from in "review".
async function past(at,now){
  const done=at.review?at.course.units.filter(u=>u.id<at.unit.id):[],from=[...done.slice(-1),...shuffle(done.slice(0,-1)).slice(0,2)];
  const all=await Promise.all(from.map(u=>data(at.course.id+"-"+u.id))),out={questions:[],terms:[]},same=s=>s.trim().toLowerCase();
  for(const[k,f]of[["questions","prompt"],["terms","term"]]){
    const have=new Set(now[k].map(x=>same(x[f])));
    all.forEach((d,i)=>(d[k]||[]).forEach(x=>{if(!x.source&&!have.has(same(x[f]))){have.add(same(x[f]));out[k].push({...x,review:from[i].name})}}));
  }
  return out;
}
// How many of n should be review: about a quarter
const share=(n,list)=>Math.min(n>1?Math.max(1,Math.floor(n/4)):0,list.length);
// Up to 2 source questions in a ticket, because they take longer to read. Ones already seen wait until the rest have had a turn.
const seen=new Set();
function pickSources(list,n){
  n=Math.min(2,Math.floor(n/3),list.length);if(list.filter(q=>!seen.has(q)).length<n)list.forEach(q=>seen.delete(q));
  const out=pick(list.filter(q=>!seen.has(q)),n);out.forEach(q=>seen.add(q));return out;
}
const enough=(c,needs)=>Object.entries(needs||{}).every(([k,n])=>(c[k]||[]).length>=n);

// Up to n items in random order, taking turns between topics (or past units) so none is left out
function pick(list,n){
  const by={};for(const x of shuffle(list))(by[x.review||x.topic||x.topics[0]]||=[]).push(x);
  const piles=shuffle(Object.values(by)),out=[];
  while(out.length<n&&piles.some(p=>p.length))for(const p of piles)if(p.length&&out.length<n)out.push(p.pop());
  return shuffle(out);
}
function screen(title,text,links){
  const box=document.createElement("div");box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label",title);
  box.style.cssText="position:fixed;inset:0;z-index:1000;overflow:auto;background:#ffc72e;color:#1d1408;font:18px/1.5 var(--et-font,system-ui,sans-serif);display:grid;place-items:center;padding:24px 16px";
  const card=document.createElement("div");card.style.cssText="width:min(480px,100%);display:grid;gap:12px";
  const h=document.createElement("h1");h.textContent=title;h.tabIndex=-1;h.style.cssText="margin:0;font-size:34px;line-height:1.1;color:inherit;outline:0";card.append(h);
  if(text){const p=document.createElement("p");p.style.margin=0;p.textContent=text;card.append(p)}
  for(const l of links){const a=document.createElement("a");a.href=l.href;a.style.cssText="display:block;background:#1d1408;color:#fff;border-radius:10px;padding:14px 18px;text-decoration:none;font-weight:700";a.textContent=l.name;
    if(l.small){const s=document.createElement("span");s.textContent=l.small;s.style.cssText="display:block;font-weight:400;font-size:16px";a.append(s)}card.append(a)}
  box.append(card);document.body.append(box);h.focus();
}
function loadUnit({needs={},sources=false}={}){return new Promise(async done=>{
  const at=choice();
  if(!at){
    screen("Which class are you in?","",COURSES.map(c=>{const u=c.units.find(u=>u.id===CURRENT_UNIT[c.id]);return{name:c.name,small:u.name,href:location.pathname+query(c.id+"-"+u.id)}}));
    return;
  }
  const home=root+"index.html"+query(at.key,at.topics,at.review);
  document.querySelectorAll("a[data-home]").forEach(a=>{a.href=home});
  const c=await content(at.key,at.topics);
  if(!enough(c,needs)){screen("This game isn’t ready for your unit yet",at.course.name+", "+at.unit.name+", doesn’t have enough questions for it.",[{name:"Pick another game",href:home}]);return}
  if(!sources)c.sources=[];
  const review=await past(at,c),names=Object.assign({},...at.course.units.map(u=>u.topics));
  done({...c,review,course:at.course.id,courseName:at.course.name,unit:at.unit.id,label:at.unit.name,topics:at.topics.length?at.topics:Object.keys(at.unit.topics),
    topicName:t=>names[t]||"",homeLink:home,
    pick(kind,n){const old=review[kind]||[],r=share(Math.min(n,c[kind].length+1),old),s=kind==="questions"?pickSources(c.sources,n):[];
      return shuffle([...s,...pick(c[kind],n-r-s.length),...pick(old,r)])},pickSources:n=>pickSources(c.sources,n),reviewShare:share});
})}
window.EntryTicket=Object.assign(window.EntryTicket||{},{loadUnit,site:{LISTS,find,choice,query,content,enough}});
}
