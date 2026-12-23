// Draws the maps of the early United States in content/sources, from the shapes in shared/maps/us.js.
// Run: node tools/draw-history-sources.js
const fs=require("fs"),vm=require("vm"),path=require("path"),root=path.join(__dirname,"..");
const box={};box.window=box;vm.createContext(box);vm.runInContext(fs.readFileSync(path.join(root,"shared/maps/us.js"),"utf8"),box);
const VIEWS=box.MAPS.us.views,W=480,INK="#191919",SOFT="#595959",BLUE="#257de0",ORANGE="#f47230",GREEN="#4c9a5a",SEA="#dcebf3",LAND="#efe9dc",EDGE="#8a8273";
const T=(x,y,s,size,anchor="start",fill=INK,weight=400,extra="")=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${size}" text-anchor="${anchor}" fill="${fill}" font-weight="${weight}" ${extra}>${String(s).replace(/&/g,"&amp;")}</text>`;
const HALO='paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round"';
// groups: [color, legend, "place; place"]. labels: [x, y, text] in the map's own 975 by 610 grid. crop: [x, y, width, height] of that grid
function map(name,title,sub,view,groups,labels=[],{crop=[0,0,975,610],size=14,draw=()=>""}={}){
  const [x0,y0,w,h]=crop,k=W/w,top=sub?68:44,P=VIEWS[view].places,on={};let H=top+h*k;
  groups.forEach(([c,,list])=>list.split("; ").forEach(n=>{if(!P[n])throw Error(name+": no place called "+n);on[n]=c}));
  let o=`<clipPath id="f"><rect x="0" y="${top}" width="${W}" height="${(h*k).toFixed(1)}"/></clipPath><rect y="${top}" width="${W}" height="${(h*k).toFixed(1)}" fill="${SEA}"/><g clip-path="url(#f)"><g transform="translate(${(-x0*k).toFixed(2)} ${(top-y0*k).toFixed(2)}) scale(${k.toFixed(4)})" stroke-linejoin="round">`;
  // a little less detail, since the picture is small
  const thin=d=>d.replace(/(\d+)\.\d/g,(m,a)=>m);
  for(const [n,p] of Object.entries(P))o+=`<path d="${thin(p.d)}" fill="${on[n]||LAND}" stroke="${on[n]?"#fff":EDGE}" stroke-width="${(on[n]?1.2:.8)/k}"/>`;
  o+=`</g>${draw(([a,b])=>[(a-x0)*k,top+(b-y0)*k])}</g>`+T(20,30,title,19,"start",INK,700)+(sub?T(20,54,sub,15,"start",SOFT):"");
  for(const [a,b,t,s] of labels)o+=T((a-x0)*k,top+(b-y0)*k,t,s||size,"middle",INK,600,HALO);
  for(const [c,l] of groups)if(l){o+=`<rect x="20" y="${(H+12).toFixed(0)}" width="14" height="14" rx="3" fill="${c}"/>`+T(42,H+24,l,15);H+=24}
  H=Math.round(H+(groups.some(g=>g[1])?14:0));
  fs.writeFileSync(path.join(root,"content/sources",name),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif"><rect width="${W}" height="${H}" fill="#fff"/>${o}</svg>\n`);
}

// ---- US History Period 5
map("us-growth.svg","How the United States grew","","ygrowth",[[ORANGE,"","Mexican Cession (1848)"]],[[745,265,"US in 1783"],[470,225,"Louisiana"],[470,255,"Purchase, 1803"],[185,95,"Oregon"],[185,125,"Country, 1846"],[165,300,"1848",18],[440,450,"Texas, 1845"],[775,555,"Florida, 1819"],[215,478,"Gadsden Purchase, 1853",12]]);
const FREE="Maine; New Hampshire; Vermont; Massachusetts; Rhode Island; Connecticut; New York; New Jersey; Pennsylvania; Ohio; Indiana; Illinois; Michigan; Wisconsin; Iowa; California",DEEP="North Carolina; South Carolina; Georgia; Florida; Tennessee; Alabama; Mississippi; Louisiana; Arkansas; Texas; Virginia";
map("compromise-of-1850.svg","The United States after 1850","","y1850",[[BLUE,"Free states",FREE],[ORANGE,"Slave states",DEEP+"; Delaware; Maryland; Kentucky; Missouri"],[GREEN,"Settlers will decide on slavery","Utah Territory; New Mexico Territory"]],[[70,265,"California"],[210,265,"Utah"],[275,395,"New Mexico"],[430,470,"Texas"]]);
const NORTH=FREE+"; Minnesota; Oregon";
map("election-1860.svg","The presidential election of 1860","Who won each state","y1861",[[BLUE,"Lincoln, Republican",NORTH],[ORANGE,"Breckinridge, southern Democrat","North Carolina; South Carolina; Georgia; Florida; Alabama; Mississippi; Louisiana; Arkansas; Texas; Maryland; Delaware"],[GREEN,"Bell, Constitutional Union","Virginia; Kentucky; Tennessee"],["#8a5cc4","Douglas, northern Democrat","Missouri"]]);
map("union-confederacy-1861.svg","The United States in 1861","After the war began","y1861",[[BLUE,"Free states in the Union",NORTH+"; Kansas"],[GREEN,"Slave states in the Union","Missouri; Kentucky; Maryland; Delaware"],[ORANGE,"Confederate states",DEEP]]);
