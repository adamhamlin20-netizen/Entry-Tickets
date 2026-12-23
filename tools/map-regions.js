// Which places each map asks about, for tools/build-maps.js
const states={Alabama:"AL",Alaska:"AK",Arizona:"AZ",Arkansas:"AR",California:"CA",Colorado:"CO",Connecticut:"CT",Delaware:"DE",Florida:"FL",Georgia:"GA",Hawaii:"HI",Idaho:"ID",Illinois:"IL",Indiana:"IN",Iowa:"IA",Kansas:"KS",Kentucky:"KY",Louisiana:"LA",Maine:"ME",Maryland:"MD",Massachusetts:"MA",Michigan:"MI",Minnesota:"MN",Mississippi:"MS",Missouri:"MO",Montana:"MT",Nebraska:"NE",Nevada:"NV","New Hampshire":"NH","New Jersey":"NJ","New Mexico":"NM","New York":"NY","North Carolina":"NC","North Dakota":"ND",Ohio:"OH",Oklahoma:"OK",Oregon:"OR",Pennsylvania:"PA","Rhode Island":"RI","South Carolina":"SC","South Dakota":"SD",Tennessee:"TN",Texas:"TX",Utah:"UT",Vermont:"VT",Virginia:"VA",Washington:"WA","West Virginia":"WV",Wisconsin:"WI",Wyoming:"WY"};
// Census Bureau regions
const L=s=>s.split(" "),usSets=[
  {id:"northeast",name:"The Northeast",view:"states",ask:L("ME NH VT MA RI CT NY NJ PA")},
  {id:"midwest",name:"The Midwest",view:"states",ask:L("OH MI IN IL WI MN IA MO ND SD NE KS")},
  {id:"south",name:"The South",view:"states",ask:L("DE MD VA WV NC SC GA FL KY TN AL MS AR LA OK TX")},
  {id:"west",name:"The West",view:"states",ask:L("MT WY CO NM AZ UT ID NV WA OR CA AK HI")}];
// Touch only at a corner or across water, so the games never ask about them either way
const notNearStates=["AZ-CO","NM-UT","IL-MI","MI-MN","NY-RI","DE-NJ","NH-RI"].map(x=>x.split("-"));

const C=s=>s.split(", ");
const regions={
  "North Africa":["africa",C("Morocco, Algeria, Tunisia, Libya, Egypt, Sudan")],
  "West Africa":["africa",C("Mauritania, Mali, Niger, Senegal, Guinea, Sierra Leone, Liberia, Ivory Coast, Burkina Faso, Ghana, Togo, Benin, Nigeria")],
  "Central Africa":["africa",C("Chad, Cameroon, Central African Republic, Gabon, Republic of the Congo, Democratic Republic of the Congo, Angola")],
  "East Africa":["africa",C("Ethiopia, Eritrea, Djibouti, Somalia, Kenya, Uganda, Rwanda, Burundi, Tanzania, South Sudan")],
  "Southern Africa":["africa",C("Namibia, Botswana, South Africa, Zimbabwe, Zambia, Mozambique, Malawi, Lesotho, Eswatini, Madagascar")],
  "Southwest Asia (Middle East)":["asia",C("Turkey, Syria, Lebanon, Israel, Jordan, Iraq, Iran, Kuwait, Saudi Arabia, Qatar, United Arab Emirates, Oman, Yemen")],
  "Central Asia and the Caucasus":["asia",C("Kazakhstan, Uzbekistan, Turkmenistan, Kyrgyzstan, Tajikistan, Georgia, Armenia, Azerbaijan")],
  "South Asia":["asia",C("Afghanistan, Pakistan, India, Nepal, Bhutan, Bangladesh, Sri Lanka")],
  "East Asia":["asia",C("China, Mongolia, North Korea, South Korea, Japan")],
  "Southeast Asia":["asia",C("Myanmar, Thailand, Laos, Cambodia, Vietnam, Malaysia, Singapore, Brunei, Indonesia, Philippines, Timor-Leste")],
  "Northern Europe":["europe",C("Iceland, Norway, Sweden, Finland, Denmark, Estonia, Latvia, Lithuania")],
  "Western Europe":["europe",C("Ireland, United Kingdom, France, Belgium, Netherlands, Luxembourg, Germany, Switzerland, Austria")],
  "Southern Europe":["europe",C("Portugal, Spain, Italy, Slovenia, Croatia, Bosnia and Herzegovina, Serbia, Montenegro, Albania, North Macedonia, Greece")],
  "Eastern Europe":["europe",C("Poland, Czechia, Slovakia, Hungary, Romania, Bulgaria, Moldova, Ukraine, Belarus")],
  "Mexico and Central America":["northamerica",C("Mexico, Guatemala, Belize, Honduras, El Salvador, Nicaragua, Costa Rica, Panama")],
  "The Caribbean":["northamerica",C("Cuba, Jamaica, Haiti, Dominican Republic, Bahamas, Barbados, Trinidad and Tobago")]};
// The places in a mixed ticket, when the teacher picks nothing
const known={africa:C("Egypt, Libya, Algeria, Morocco, Nigeria, Ghana, Ethiopia, Kenya, Tanzania, Somalia, Sudan, Democratic Republic of the Congo, Angola, South Africa, Madagascar, Mali"),
  asia:C("Turkey, Iraq, Iran, Saudi Arabia, Kazakhstan, Afghanistan, Pakistan, India, Bangladesh, China, Mongolia, Japan, South Korea, North Korea, Vietnam, Thailand, Indonesia, Philippines"),
  europe:C("United Kingdom, Ireland, France, Spain, Portugal, Italy, Germany, Poland, Ukraine, Norway, Sweden, Finland, Greece, Romania, Switzerland, Iceland"),
  northamerica:C("Canada, United States, Mexico, Guatemala, Honduras, Nicaragua, Costa Rica, Panama, Cuba, Haiti, Dominican Republic, Jamaica"),
  southamerica:C("Brazil, Argentina, Chile, Peru, Bolivia, Colombia, Venezuela, Ecuador, Paraguay, Uruguay")};
const slug=s=>s.toLowerCase().replace(/\(.*\)/,"").replace(/^the /,"").trim().replace(/[^a-z]+/g,"-");
const group={africa:"Africa",asia:"Asia",europe:"Europe",northamerica:"North America",southamerica:"South America"};
// Where each ocean's circle goes: longitude, latitude and a nudge in map units, picked to stay off the land
const oceans={"Pacific Ocean":[-142,8],"Atlantic Ocean":[-35,27],"Indian Ocean":[78,-22],"Southern Ocean":[38,-56],"Arctic Ocean":[2,84,-24]};
const continents=C("North America, South America, Europe, Africa, Asia, Australia, Antarctica");
const worldSets=[{id:"continents",name:"Continents",group:"The world",view:"world",ask:continents},{id:"oceans",name:"Oceans",group:"The world",view:"world",ask:Object.keys(oceans)},
  ...Object.entries(group).flatMap(([v,g])=>{const rs=Object.entries(regions).filter(r=>r[1][0]===v),own=v==="northamerica"?["Canada","United States"]:v==="southamerica"?C("Brazil, Argentina, Chile, Peru, Bolivia, Colombia, Venezuela, Ecuador, Paraguay, Uruguay, Guyana, Suriname"):[];
    return[{id:slug(g),name:rs.length?"All of "+g:g,label:g,group:g,view:v,ask:[...own,...rs.flatMap(r=>r[1][1])],known:known[v]},...rs.map(([n,[,ask]])=>({id:slug(n),name:n,group:g,view:v,ask}))]}),
  {id:"oceania",name:"Australia and Oceania",group:"Oceania",view:"oceania",ask:C("Australia, New Zealand, Papua New Guinea, Solomon Islands, Vanuatu, Fiji")}];
const asked=new Set(worldSets.flatMap(s=>s.ask));

// Natural Earth's short names to ours
const same={"Côte d'Ivoire":"Ivory Coast","Dem. Rep. Congo":"Democratic Republic of the Congo",Congo:"Republic of the Congo","Central African Rep.":"Central African Republic","S. Sudan":"South Sudan",eSwatini:"Eswatini",Somaliland:"Somalia","N. Cyprus":"Cyprus",Macedonia:"North Macedonia","Bosnia and Herz.":"Bosnia and Herzegovina","Dominican Rep.":"Dominican Republic","United States of America":"United States","Solomon Is.":"Solomon Islands","Eq. Guinea":"Equatorial Guinea","W. Sahara":"Western Sahara","Åland":"Finland"};
// Drawn without a name and never asked about: disputed or without general recognition
const quiet=["Western Sahara","Palestine","Kosovo","Taiwan","Siachen Glacier","(islands)","French Guiana","Falkland Is.","Macao","Hong Kong"];
// Never on a Road Trip
const noRoad=["Israel","Lebanon","Russia","North Korea","Singapore"];
// Borders in the data that would make an unfair question: tiny, disputed, or closed over water
const notReally=[["Pakistan","China"],["Zambia","Botswana"],["Spain","Morocco"],["Morocco","Mauritania"],["Turkey","Azerbaijan"],["Poland","Russia"],["Lithuania","Russia"],["Ukraine","Russia"],["North Korea","South Korea"],["Afghanistan","China"],["Brazil","France"],["Suriname","France"]];
const notNearCountries=[["Namibia","Zimbabwe"],["India","Afghanistan"],["Denmark","Sweden"],["France","United Kingdom"],["Malaysia","Singapore"],["Saudi Arabia","Bahrain"],["Turkey","Cyprus"],["Egypt","Saudi Arabia"],["Egypt","Jordan"],["Yemen","Djibouti"],["Serbia","Albania"],["Malaysia","Philippines"],["Tajikistan","Pakistan"],["Italy","Croatia"],["Hungary","Czechia"],["Bangladesh","Nepal"],["Bangladesh","Bhutan"],["Iran","Kuwait"],["Qatar","United Arab Emirates"],["Croatia","Montenegro"],["Finland","Estonia"],["Italy","Albania"],["Greece","Italy"]];
// Where a place without land neighbors is, for the results
const hints={Iceland:"An island in the North Atlantic, northwest of the United Kingdom",Madagascar:"A large island off the southeast coast of Africa","Sri Lanka":"An island off the southern tip of India",Japan:"A chain of islands east of the Koreas",Philippines:"Islands east of Vietnam",Singapore:"A small island at the southern tip of mainland Malaysia",Cuba:"The largest Caribbean island, south of Florida",Jamaica:"An island south of Cuba",Bahamas:"Islands north of Cuba and southeast of Florida",Barbados:"The easternmost Caribbean island","Trinidad and Tobago":"Islands just off the coast of Venezuela",Australia:"The large island continent southeast of Asia","New Zealand":"Two main islands southeast of Australia","Solomon Islands":"Islands east of Papua New Guinea",Vanuatu:"Islands west of Fiji and southeast of the Solomon Islands",Fiji:"Islands east of Vanuatu","South Korea":"The southern half of the Korean Peninsula","North Korea":"The northern half of the Korean Peninsula, next to China",
  "North America":"Northwest, between the Pacific and the Atlantic","South America":"South of North America, between the Pacific and the Atlantic",Europe:"West of Asia and north of Africa",Africa:"South of Europe, between the Atlantic and the Indian Ocean",Asia:"The largest continent, east of Europe",Antarctica:"Around the South Pole",
  "Pacific Ocean":"The largest ocean, between the Americas and Asia","Atlantic Ocean":"Between the Americas and Europe and Africa","Indian Ocean":"Between Africa and Australia, south of Asia","Southern Ocean":"Around Antarctica","Arctic Ocean":"Around the North Pole"};
const usHints={"United States in 1783":"East of the Mississippi River and north of Florida","Louisiana Purchase (1803)":"From the Mississippi River to the Rocky Mountains","Florida (1819)":"Florida and the Gulf Coast next to it","Texas Annexation (1845)":"Texas, with land it claimed up to today’s Wyoming","Oregon Country (1846)":"The Pacific Northwest","Mexican Cession (1848)":"California and the Southwest","Gadsden Purchase (1853)":"The strip along the border of southern Arizona and New Mexico"};
// The earlier map that a mixed US History ticket opens with, by AP period
const usUnits={3:["1790"],4:["1803","1822"],5:["1850","growth","1861","1863"],6:["1868","1889"]};
const by=(k,s)=>C(s).map(n=>[n,k]);
const continentOf=Object.fromEntries([...Object.entries(regions).flatMap(([,[v,a]])=>a.map(n=>[n,group[v]])),...worldSets.find(s=>s.id==="south-america").ask.map(n=>[n,"South America"]),
  ...by("Africa","Western Sahara, Gambia, Guinea-Bissau, Equatorial Guinea, São Tomé and Principe, Comoros, Cabo Verde, Mauritius"),...by("Asia","Palestine, Bahrain, Taiwan, Siachen Glacier, Cyprus, Hong Kong, Macao"),
  ...by("Europe","Kosovo, Andorra, Liechtenstein, Monaco, San Marino, Vatican, Malta, Svalbard, Faeroe Is., Isle of Man"),...by("North America","Canada, United States, Greenland, Puerto Rico"),...by("South America","French Guiana, Falkland Is."),...by("Australia","Australia, Papua New Guinea, New Zealand, New Caledonia, Solomon Islands, Vanuatu, Fiji"),["Antarctica","Antarctica"]]);
// Each map's projection, and the corners it must show
const laea=(lon,lat)=>d=>d.geoAzimuthalEqualArea().rotate([-lon,-lat]).precision(.1);
const views={africa:{size:[760,800],projection:laea(18,2),fit:[[-17.5,15],[51.4,11],[10,37.4],[20,-35],[50.5,-15]]},
  asia:{size:[1000,760],projection:laea(88,30),fit:[[26,39],[36,14],[146,43],[141,-8],[95,-10],[60,55],[120,54]]},
  europe:{size:[800,760],projection:laea(14,52),fit:[[-24,65],[-10,37],[24,34.8],[40,48],[30,71],[25,71.2]]},
  northamerica:{size:[900,820],projection:laea(-95,38),fit:[[-168,60],[-56,48],[-59,11],[-83,7],[-95,74],[-125,40]]},
  southamerica:{size:[600,800],more:400,projection:laea(-60,-20),fit:[[-81.5,-5],[-34.5,-8],[-72,12.5],[-69,-55.5]]},
  oceania:{size:[900,680],projection:d=>laea(148,-24)(d),fit:[[112.5,-26],[180,-17],[178.6,-38],[168,-47.5],[141,-1.5]]}};
const world={size:[1000,490],projection:d=>d.geoEqualEarth().rotate([-11,0]).precision(.1),oceans};
module.exports={states,usHints,usUnits,usSets,notNearStates,worldSets,asked,same,names:{Bahamas:"The Bahamas"},quiet,noRoad,notReally,notNearCountries,hints,continentOf,views,world};
