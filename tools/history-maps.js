// The United States in earlier years, for tools/build-maps.js. Each map is one moment, given in "when".
// Shapes are today's Census Bureau states, joined and cut along the parallels, meridians, rivers and mountain crests that the laws of the time name.
// Rivers and the Continental Divide are drawn through the points below, so those borders are close but not exact.
const topo=require("topojson-client"),d3=require("d3-geo"),pc=require("polygon-clipping"),us=require("us-atlas/states-albers-10m.json"),{states}=require("./map-regions.js");
const proj=d3.geoConicEqualArea().parallels([29.5,45.5]).rotate([96,0]).center([-.6,38.7]).scale(1300).translate([487.5,305]).precision(.1);
const S={};for(const f of topo.feature(us,us.objects.states).features)S[states[f.properties.name]||(f.properties.name==="District of Columbia"?"DC":"")]=f.geometry.type==="Polygon"?[f.geometry.coordinates]:f.geometry.coordinates;
const all=s=>pc.union(...s.split(" ").map(i=>S[i])),and=pc.intersection,cut=pc.difference,add=(...a)=>pc.union(...a.filter(x=>x?.length));
// An area given by its corners in longitude and latitude. Long edges follow the parallels
function land(pts){const out=[];pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length],n=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/.5));for(let k=0;k<n;k++)out.push(proj([p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n]))});return[[[...out,out[0]]]]}
const box=(w,s,e,n)=>land([[w,s],[e,s],[e,n],[w,n]]);
const W=-128,E=-60;   // past either coast
/* Lines on the land, north to south or west to east */
const divide=[[-114.07,49.5],[-114.07,49],[-113.8,48.75],[-113.52,48.57],[-113.35,48.32],[-113.1,48],[-112.9,47.6],[-112.75,47.3],[-112.37,47.07],[-112.35,46.75],[-112.31,46.56],[-112.3,46.3],[-112.41,45.95],[-112.6,45.75],[-113,45.85],[-113.45,45.95],[-113.94,45.69],[-114.3,45.5],[-113.4,44.8],[-113,44.45],[-111.6,44.55],[-111.05,44.47],[-110.7,44.35],[-110.4,44.3],[-110.17,44.03],[-110.07,43.75],[-109.75,43.4],[-109.65,43.18],[-109.2,42.75],[-108.9,42.37],[-108,42.2],[-107.3,41.6],[-106.95,41],
  [-106.7,40.7],[-106.62,40.38],[-106.2,40.35],[-105.83,40.48],[-105.7,40.2],[-105.78,39.8],[-105.88,39.66],[-106.06,39.36],[-106.31,39.36],[-106.56,39.11],[-106.33,38.5],[-106.25,38.39],[-106.6,38.1],[-107.55,37.79],[-107.2,37.6],[-106.8,37.48],[-106.6,37.25],[-106.4,37],[-106.4,36.5]];
const westOfDivide=land([...divide,[W,36.5],[W,49.5]]);
const missouri=[[-96.45,42.3],[-96.5,42.5],[-97.4,42.87],[-98.5,42.99],[-98.6,43.1],[-99.33,43.81],[-99.5,44.05],[-100.35,44.37],[-100.6,44.8],[-100.43,45.54],[-100.55,45.94],[-100.82,46.8],[-101.03,47.29],[-101.43,47.5],[-102.4,47.95],[-102.77,48.1],[-102.75,49.5]];
const mississippi=[[-91.22,43.4],[-91.22,43.5],[-91.28,43.85],[-92,44.4],[-92.8,44.75],[-93.1,44.93],[-93.26,44.98],[-94.15,45.55],[-94.36,45.98],[-94.2,46.36],[-93.71,46.53],[-93.53,47.24],[-94.88,47.47],[-95.21,47.24],[-95.15,49.6]];
const eastOfMississippi=land([...mississippi,[-88,49.6],[-88,43.4]]);
const arkansas=[[-100,37.75],[-100.87,37.97],[-102.05,38.04],[-102.62,38.09],[-103.54,37.99],[-104.6,38.25],[-105.25,38.45],[-106,38.53],[-106.35,39.3]];
// What Spain, then Mexico, held under the treaty of 1819
const southwest=add(all("CA NV UT AZ NM TX"),and(all("CO WY KS OK"),add(land([[-99.99,36.4],[-99.99,37.75],...arkansas.slice(1),[-106.35,42],[W,42],[W,36.4]]))));
const gila=[[-106.55,32.37],[-107.5,32.37],[-109.05,32.37],[-109.05,32.7],[-109.3,33],[-110,32.95],[-110.8,33.1],[-111.4,33.05],[-112.2,33.35],[-112.7,32.95],[-113.5,32.8],[-114.72,32.72]];
const gadsden=and(all("AZ NM"),land([...gila,[-116,32.5],[-116,31],[-106.55,31]]));
const redRiver=and(all("MN ND SD"),cut(land([[-95.15,49.6],[-95.21,47.24],[-95.9,46.6],[-96.1,45.9],[-96.8,45.6],[-97.4,45.7],[-98,46.6],[-99.2,47.4],[-100.2,47.7],[-101.2,48],[-102.3,48.6],[-102.9,49.6]]),eastOfMississippi));
const rioGrande=[[-106.53,31.78],[-106.8,32.3],[-107.25,33.13],[-106.9,34.06],[-106.68,35.08],[-106.07,35.99],[-105.75,36.5],[-105.85,37.47],[-106.35,37.68],[-106.93,37.85],[-107.5,37.78],[-107.5,42]];
const whole=all(Object.keys(S).filter(k=>k&&k!=="AK"&&k!=="HI").join(" "));
const panhandle=and(S.OK,box(-103.2,36.4,-100,37.1)),platte=and(S.MO,land([[-97,39.13],[-94.61,39.13],[-94.61,41],[-97,41]]));
const west=(u,p)=>and(all(u),p),snv=and(S.NV,box(W,34,-110,37)),nnv=e=>and(S.NV,box(W,37,e,43));
const wyBox=and(S.WY,box(-112,40.9,-110.05,42));
const names=Object.fromEntries(Object.entries(states).map(([n,i])=>[i,n]));
const L=s=>s.split(" ").filter(Boolean);
/* u: every shape on the map. ask: the ones to place. drawn: shown without a name */
function snapshot(o){
  const u={};for(const i of L(o.states))u[names[i]]=i==="MD"?all("MD DC"):S[i];
  Object.assign(u,o.more);const used=add(...Object.values(u)),rest=cut(whole,used);if(rest.length)u["(rest)"]=rest;
  return{...o,shapes:u};
}
const EAST26="ME NH VT MA RI CT NY NJ PA DE MD NC SC GA FL KY TN AL MS OH IN IL";
const T=(n,a)=>[n+" Territory",a];
const maps=[
  {id:"1790",name:"1790: states and territories",when:"the end of 1790",year:1790,states:"NH RI CT NY NJ PA DE MD NC SC",
    more:{Massachusetts:all("MA ME"),Virginia:all("VA WV KY"),Georgia:cut(all("GA AL MS"),box(-92,29,-84.9,31)),"Vermont Republic":S.VT,"Northwest Territory":add(all("OH IN IL MI WI"),and(S.MN,eastOfMississippi)),"Southwest Territory":S.TN,
      "Spanish Florida":add(S.FL,and(all("AL MS"),box(-92,29,-84.9,31)),and(S.LA,land([[-91.6,31],[-91.1,30.3],[-90.3,30.3],[-89.5,30.1],[-89.5,31]])))},
    ask:["Massachusetts","New Hampshire","Vermont Republic","Rhode Island","Connecticut","New York","New Jersey","Pennsylvania","Delaware","Maryland","Virginia","North Carolina","South Carolina","Georgia","Northwest Territory","Southwest Territory","Spanish Florida"]},
  {id:"1803",name:"1803: the Louisiana Purchase",when:"the end of 1803",year:1803,states:"NH VT RI CT NY NJ PA DE MD NC SC GA KY TN OH",
    more:{Massachusetts:all("MA ME"),Virginia:all("VA WV"),"Indiana Territory":add(all("IN IL MI WI"),and(S.MN,eastOfMississippi)),"Mississippi Territory":and(all("AL MS"),box(-92,31,-84.5,32.47)),
      "Spanish Florida":add(S.FL,and(all("AL MS"),box(-92,29,-84.9,31)),and(S.LA,land([[-91.6,31],[-91.1,30.3],[-90.3,30.3],[-89.5,30.1],[-89.5,31]]))),
      "New Spain":southwest,"Oregon Country":cut(and(all("WA OR ID MT WY"),westOfDivide),southwest)},
    after:u=>{u["Louisiana Purchase"]=cut(and(whole,add(land([[W,24],[-88.5,24],[-88.5,29.9],[-90.3,30.3],[-91.1,30.3],[-91.6,31],[-91.6,33],[-90,34.9],[-89,36.4],[-89,37],[-90,38.7],[-91.6,40.4],[-90,41.8],[-91,43.3],...mississippi,[W,49.6]]))),add(...Object.values(u),redRiver,and(all("AL MS"),box(-92,30,-84,36))))},
    ask:["Louisiana Purchase","Indiana Territory","Mississippi Territory","Spanish Florida","New Spain","Oregon Country","Ohio","Kentucky","Tennessee","Georgia","Virginia"]},
  {id:"1822",name:"1822: after the Missouri Compromise",when:"the end of 1822",year:1822,states:EAST26.replace(" FL","")+" LA",
    more:{Virginia:all("VA WV"),Missouri:cut(S.MO,platte),...Object.fromEntries([T("Michigan",add(all("MI WI"),and(S.MN,eastOfMississippi))),T("Arkansas",add(S.AR,and(S.OK,box(-100,33,-94,36.5)))),T("Florida",S.FL)]),
      Mexico:southwest,"Oregon Country":cut(and(all("WA OR ID MT WY"),westOfDivide),southwest)},rest:"Unorganized territory",
    ask:["Missouri","Maine","Illinois","Alabama","Louisiana","Michigan Territory","Arkansas Territory","Florida Territory","Unorganized territory","Oregon Country","Mexico"]},
  {id:"1850",name:"1850: after the Compromise of 1850",when:"the end of 1850",year:1850,states:EAST26+" LA MO AR MI WI IA TX CA",
    more:{Virginia:all("VA WV"),...Object.fromEntries([T("Oregon",cut(and(all("WA OR ID MT WY"),westOfDivide),southwest)),T("Utah",and(and(and(all("NV UT CO WY"),westOfDivide),southwest),box(W,37,-100,43))),
      T("New Mexico",cut(add(all("NM AZ"),snv,cut(and(S.CO,box(-109.2,36.9,-103,38)),westOfDivide)),gadsden)),T("Minnesota",add(S.MN,and(all("ND SD"),land([...missouri,[-94,49.5],[-94,42.3]]))))]),Mexico:gadsden,"(strip)":panhandle},rest:"Unorganized territory",
    ask:["California","Texas","Iowa","Wisconsin","Florida","Oregon Territory","Utah Territory","New Mexico Territory","Minnesota Territory","Unorganized territory"]},
  {id:"growth",name:"How the country grew, 1783 to 1853",label:"How the country grew",when:"1853",states:"",growth:true,
    more:{"Florida (1819)":add(S.FL,and(all("AL MS"),box(-92,29,-84.9,31)),and(S.LA,land([[-91.6,31],[-91.1,30.3],[-90.3,30.3],[-89.5,30.1],[-89.5,31]]))),
      "Oregon Country (1846)":cut(and(all("WA OR ID MT WY"),westOfDivide),southwest),"Gadsden Purchase (1853)":gadsden,"Texas Annexation (1845)":and(southwest,land([[-93,31.78],[-93,24],[-107,24],...rioGrande,[-93,42]]))},
    after:u=>{u["Mexican Cession (1848)"]=cut(southwest,add(u["Texas Annexation (1845)"],gadsden));
      u["United States in 1783"]=cut(add(all("ME NH VT MA RI CT NY NJ PA DE MD DC VA WV NC SC GA KY TN OH IN IL MI WI AL MS"),and(S.MN,eastOfMississippi)),u["Florida (1819)"]);
      u["Louisiana Purchase (1803)"]=cut(whole,add(...Object.values(u),redRiver))},
    ask:["United States in 1783","Louisiana Purchase (1803)","Florida (1819)","Texas Annexation (1845)","Oregon Country (1846)","Mexican Cession (1848)","Gadsden Purchase (1853)"]},
  {id:"1861",name:"1861: the first year of the Civil War",when:"the end of 1861",year:1861,states:EAST26+" LA MO AR MI WI IA TX CA MN OR KS",
    more:{Virginia:all("VA WV"),...Object.fromEntries([T("Washington",add(all("WA ID"),cut(and(all("MT WY"),westOfDivide),add(wyBox,box(-110.05,40.9,-100,43))))),
      T("Dakota",add(all("ND SD"),cut(all("MT WY"),add(westOfDivide,box(-112,40.9,-100,43))))),T("Nebraska",add(S.NE,and(S.WY,box(-110.05,40.9,-104,43)))),T("Colorado",S.CO),T("New Mexico",add(all("NM AZ"),snv)),
      T("Nevada",nnv(-116.05)),T("Utah",add(S.UT,cut(cut(S.NV,snv),nnv(-116.05)),wyBox)),T("Indian",cut(S.OK,panhandle))]),"(strip)":panhandle},
    ask:["Washington Territory","Dakota Territory","Nebraska Territory","Colorado Territory","New Mexico Territory","Nevada Territory","Utah Territory","Indian Territory","Kansas","Virginia","Minnesota","Oregon"]},
  {id:"1863",name:"1863: territories in the middle of the Civil War",when:"the end of 1863",year:1863,states:EAST26+" LA MO AR MI WI IA TX CA MN OR KS VA WV",
    more:Object.fromEntries([T("Washington",S.WA),T("Idaho",cut(all("ID MT WY"),wyBox)),T("Dakota",all("ND SD")),T("Nebraska",S.NE),T("Colorado",S.CO),T("New Mexico",S.NM),T("Arizona",add(S.AZ,snv)),
      T("Nevada",nnv(-115.05)),T("Utah",add(S.UT,cut(cut(S.NV,snv),nnv(-115.05)),wyBox)),T("Indian",cut(S.OK,panhandle)),["(strip)",panhandle]]),
    ask:["Washington Territory","Idaho Territory","Dakota Territory","Nebraska Territory","Colorado Territory","New Mexico Territory","Arizona Territory","Nevada Territory","Utah Territory","Indian Territory","Kansas","West Virginia"]},
  {id:"1868",name:"1868: territories after the Civil War",when:"the end of 1868",year:1868,states:EAST26+" LA MO AR MI WI IA TX CA MN OR KS VA WV NV NE",
    more:Object.fromEntries([T("Washington",S.WA),T("Idaho",S.ID),T("Montana",S.MT),T("Wyoming",S.WY),T("Dakota",all("ND SD")),T("Colorado",S.CO),T("New Mexico",S.NM),T("Arizona",S.AZ),T("Utah",S.UT),T("Indian",cut(S.OK,panhandle)),["(strip)",panhandle]]),
    ask:["Washington Territory","Idaho Territory","Montana Territory","Wyoming Territory","Dakota Territory","Colorado Territory","New Mexico Territory","Arizona Territory","Utah Territory","Indian Territory","Nevada","Nebraska"]},
  {id:"1889",name:"1889: four new states in the West",when:"the end of 1889",year:1889,states:EAST26+" LA MO AR MI WI IA TX CA MN OR KS VA WV NV NE CO ND SD MT WA",
    more:Object.fromEntries([T("Idaho",S.ID),T("Wyoming",S.WY),T("New Mexico",S.NM),T("Arizona",S.AZ),T("Utah",S.UT),T("Indian",cut(S.OK,panhandle)),["(strip)",panhandle]]),
    ask:["North Dakota","South Dakota","Montana","Washington","Colorado","Nebraska","Nevada","Idaho Territory","Wyoming Territory","Utah Territory","Arizona Territory","New Mexico Territory","Indian Territory"]}
].map(o=>{const s=snapshot(o);
  if(o.after){delete s.shapes["(rest)"];o.after(s.shapes);const r=cut(whole,add(...Object.values(s.shapes)));if(r.length)s.shapes["(rest)"]=r}
  if(o.rest){s.shapes[o.rest]=s.shapes["(rest)"];delete s.shapes["(rest)"]}
  return s});
module.exports=maps;
