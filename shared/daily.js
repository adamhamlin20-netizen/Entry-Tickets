// Works out the daily ticket. Everyone in a class gets the same game on a given school day.
// The page opens the game with a set number, and loadUnit in unit.js uses that numbered set of the unit's questions.
{
const {enough,query,content}=EntryTicket.site,ZONE="America/Denver",DAY=864e5;
const START=Date.UTC(2026,7,3);   // a Monday. Changing it changes every day's ticket.
const ORDER=["timeline-express","sorting-office","crack-the-term","quick-check","stepping-stones","four-corners","jump-start","switchboard"];
// The daily ticket leaves a game out of units where it would soon repeat itself
const PLENTY={puzzles:3,events:10};
const name=g=>g.page.replace(/^.*\/|\.html$/g,""),place=g=>(ORDER.indexOf(name(g))+99)%99;   // games not listed go last

// Today in Denver as "2026-12-22", whatever the device's own time zone is
const today=()=>new Intl.DateTimeFormat("en-CA",{timeZone:ZONE,year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
const valid=d=>/^\d{4}-\d\d-\d\d$/.test(d||"")&&!isNaN(Date.parse(d));
// School days since START. Saturday and Sunday keep Friday's ticket.
function schoolDay(date){const n=Math.round((Date.parse(date)-START)/DAY),week=Math.floor(n/7);return week*5+Math.min(n-week*7,4)}

// The game and set number for a class's unit on a date, or null when the unit has no games
async function ticket(course,unit,date){
  const key=course.id+"-"+unit.id,c=await content(key),fits=GAMES.filter(g=>enough(c,g.needs));
  const roomy=fits.filter(g=>Object.keys(g.needs).every(k=>c[k].length>=(PLENTY[k]||0))),games=(roomy.length?roomy:fits).sort((a,b)=>place(a)-place(b));
  if(!games.length)return null;
  // Classes start at different places in the list, so a student in two of them gets two games
  const n=schoolDay(date)+COURSES.indexOf(course)*2,at=((n%games.length)+games.length)%games.length,game=games[at];
  // Count earlier days that used the same kind of question, so each one gets the next set
  const kind=Object.keys(game.needs)[0],same=g=>Object.keys(g.needs)[0]===kind,round=Math.floor(n/games.length);
  const set=Math.max(0,round*games.filter(same).length+games.slice(0,at).filter(same).length);
  return{game,set,address:game.page+query(key)+"&set="+set};
}
EntryTicket.daily={today,valid,ticket};
}
