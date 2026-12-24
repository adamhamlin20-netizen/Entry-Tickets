# Draws the charts, diagrams and maps in content/sources. Needs Python with shapely.
# Run: python3 tools/draw-sources.py path/to/ne_50m_admin_0_countries.geojson path/to/ne_110m_admin_1_states_provinces.geojson
# The map files are from Natural Earth (public domain): github.com/nvkelso/natural-earth-vector, geojson folder.
import json,sys,math,os
from shapely.geometry import shape,box
from shapely.ops import transform
import warnings;warnings.simplefilter('ignore')
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","content","sources")
INK,SOFT,GRID,BLUE,ORANGE,SEA,LAND,EDGE="#191919","#595959","#dcdcdc","#257de0","#f47230","#dcebf3","#efe9dc","#8a8273"
W=480
def T(x,y,s,size=16,anchor="start",fill=INK,weight=400,extra=""):
    s=str(s).replace("&","&amp;")
    return f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" text-anchor="{anchor}" fill="{fill}" font-weight="{weight}" {extra}>{s}</text>'
HALO='paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round"'
def save(name,h,parts):
    open(os.path.join(OUT,name),"w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {h}" width="{W}" height="{h}" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif"><rect width="{W}" height="{h}" fill="#fff"/>{"".join(parts)}</svg>\n')
def bar(x,y,w,h,c):  # column with a rounded top
    r=min(4,h/2,w/2);return f'<path fill="{c}" d="M{x:.1f} {y+h:.1f}V{y+r:.1f}q0-{r} {r}-{r}h{w-2*r:.1f}q{r} 0 {r} {r}V{y+h:.1f}z"/>'
def columns(name,title,sub,data,fmt=str,h=330):
    top,base=96,h-44;m=max(v for _,v in data);step=(W-40)/len(data);bw=min(58,step-14);p=[T(20,30,title,19,weight=700),T(20,54,sub,15,fill=SOFT)]
    for i,(k,v) in enumerate(data):
        x=20+step*i+(step-bw)/2;H=(base-top)*v/m
        p+=[bar(x,base-H,bw,H,BLUE),T(x+bw/2,base-H-8,fmt(v),15,"middle",weight=600),T(x+bw/2,base+22,k,15,"middle",SOFT)]
    save(name,h,p+[f'<path d="M20 {base}H{W-20}" stroke="{SOFT}"/>'])
def rows(name,title,sub,data,maxv,mark=None,note=None,unit="%"):
    y=84 if not mark else 104;p=[T(20,30,title,19,weight=700),T(20,54,sub,15,fill=SOFT)];x0,x1=160,W-70;f=lambda v:x0+(x1-x0)*v/maxv
    h=y+44*len(data)+(34 if note else 12)
    for i,(k,v) in enumerate(data):
        yy=y+44*i;p+=[T(x0-10,yy+20,k,15,"end"),f'<path fill="{BLUE}" d="M{x0} {yy}H{f(v)-4:.1f}q4 0 4 4v20q0 4-4 4H{x0}z"/>',T(W-62 if mark else f(v)+8,yy+20,f"{v:.1f}%" if mark else f"{v:g}{unit}",15,weight=600)]
    if mark:p+=[f'<path d="M{f(mark[0]):.1f} {y-8}V{y+44*len(data)-10}" stroke="{INK}" stroke-width="2" stroke-dasharray="5 4"/>',T(f(mark[0]),y-14,mark[1],14,"middle",SOFT)]
    if note:p.append(T(20,h-12,note,13,fill=SOFT))
    save(name,h,p)

# ---- Charts
columns("us-railroad-miles.svg","Miles of railroad in the United States","Thousands of miles in operation",[("1860",31),("1870",53),("1880",93),("1890",167)])
columns("un-members.svg","Member countries of the United Nations","Number of members at the end of each year",[("1945",51),("1960",99),("1980",154),("1990",159),("2000",189),("2011",193)])
rows("uk-2016-vote.svg","2016 vote on leaving the European Union","Share voting Leave in each part of the UK",[("England",53.4),("Wales",52.5),("Northern Ireland",44.2),("Scotland",38.0)],65,(50,"Half"),"Whole United Kingdom: 51.9% Leave")
rows("largest-ethnic-group.svg","Share of people in the largest ethnic group","Percent of each country’s population",[("Japan",98.1),("Poland",96.9),("Kazakhstan",68),("Bosnia and Herz.",50.1),("Nigeria",30)],100,None,"Japan’s figure counts people by nationality.")
def immigration():
    d=[("1871–80",1.70,.17),("1881–90",2.92,.87),("1891–1900",1.17,1.75)];top,base=136,330
    p=[T(20,30,"Immigrants to the United States",19,weight=700),T(20,54,"Millions of people in each decade",15,fill=SOFT)]
    for y,c,t in((68,BLUE,"From Germany, Ireland and the United Kingdom"),(92,ORANGE,"From Italy, Russia and Austria-Hungary")):p+=[f'<rect x="20" y="{y}" width="14" height="14" rx="3" fill="{c}"/>',T(42,y+12,t,15)]
    for i,(k,a,b) in enumerate(d):
        cx=20+(W-40)/3*(i+.5)
        for v,x,c in((a,cx-53,BLUE),(b,cx+1,ORANGE)):H=(base-top)*v/2.92;p+=[bar(x,base-H,52,H,c),T(x+26,base-H-8,f"{v:.1f}",15,"middle",weight=600)]
        p.append(T(cx,base+22,k,15,"middle",SOFT))
    save("us-immigration-by-origin.svg",364,p+[f'<path d="M20 {base}H{W-20}" stroke="{SOFT}"/>'])
immigration()

columns("us-urban-share.svg","Americans living in cities and towns","Percent of the US population in urban areas",[("1890",35.1),("1900",39.6),("1910",45.6),("1920",51.2),("1930",56.1),("1940",56.5)],lambda v:f"{v:.1f}%")
columns("us-black-population-south.svg","Black Americans living in the South","Percent of all Black Americans",[("1900",89.7),("1910",89.0),("1920",85.2),("1930",78.7),("1940",77.0)],lambda v:f"{v:.0f}%")
columns("us-cars.svg","Cars registered in the United States","Millions of cars",[("1910",.458),("1915",2.332),("1920",8.132),("1925",17.481),("1930",23.035)],lambda v:f"{v:.1f}")
columns("us-unemployment.svg","Unemployment in the United States","Percent of workers without a job",[("1929",3.2),("1931",15.9),("1933",24.9),("1935",20.1),("1937",14.3),("1939",17.2),("1941",9.9),("1943",1.9)],lambda v:f"{v:.0f}%")
# US History Period 8
columns("us-births.svg","Births in the United States","For every 1,000 women aged 15 to 44",[("1940",80),("1945",86),("1950",106),("1955",118),("1960",118),("1965",96),("1970",88),("1975",66),("1980",68)])
columns("us-homes-tv.svg","American homes with a television","Percent of all homes",[("1950",9),("1955",64.5),("1960",87.1),("1965",92.6),("1970",95.3)],lambda v:f"{v+1e-9:.0f}%")
columns("us-troops-vietnam.svg","US troops in Vietnam","Thousands of troops",[("1964",23.3),("1965",184.3),("1966",385.3),("1967",485.6),("1968",536.1),("1969",475.2),("1970",334.6),("1971",156.8),("1972",24.2)],lambda v:f"{v:.0f}")
columns("us-poverty.svg","Americans living in poverty","Percent of all people",[("1959",22.4),("1964",19.0),("1966",14.7),("1969",12.1),("1973",11.1),("1980",13.0)],lambda v:f"{v:.1f}%")
columns("us-trust-government.svg","Trust in the federal government","Percent who trusted it always or most of the time",[("1958",73),("1964",77),("1974",36)],lambda v:f"{v}%")
# US History Period 9
columns("us-defense-1980s.svg","US spending on defense and veterans","Billions of dollars",[("1976",108.1),("1980",155.2),("1984",253.0),("1988",319.8)],lambda v:f"{v:.0f}")
columns("us-union-members.svg","Workers who belong to a union","Percent of all workers",[("1983",20.1),("1990",16.0),("2000",13.4),("2010",11.9),("2024",9.9)],lambda v:f"{v:.1f}%")
columns("us-internet-homes.svg","American homes with internet","Percent of all homes",[("1997",18.0),("2000",41.5),("2003",54.7),("2007",61.7),("2011",71.7)],lambda v:f"{v+1e-9:.0f}%")
columns("us-foreign-born-share.svg","People in the US born in another country","Percent of the population",[("1960",5.4),("1970",4.7),("1980",6.2),("1990",7.9),("2000",11.1),("2010",12.9)],lambda v:f"{v:.1f}%")
columns("carbon-dioxide.svg","Carbon dioxide in the air","Parts per million, measured in Hawaii",[("1960",316.9),("1980",338.8),("2000",369.7),("2010",390.1),("2024",424.6)],lambda v:f"{v:.0f}")
def quotas():
    d=[("Germany",51227),("Great Britain",34007),("Ireland",28567),("Poland",5982),("Italy",3845),("Russia",2248),("Greece",100)];x0,x1,y=130,W-80,84
    p=[T(20,30,"Yearly immigration limits, 1925 to 1927",19,weight=700),T(20,54,"Most people allowed to move to the US each year",15,fill=SOFT)]
    for i,(k,v) in enumerate(d):
        yy=y+40*i;w=max(3,(x1-x0)*v/51227);p+=[T(x0-10,yy+19,k,15,"end"),f'<rect x="{x0}" y="{yy}" width="{w:.1f}" height="26" rx="{min(4,w/2):.1f}" fill="{BLUE}"/>',T(x0+w+8,yy+19,f"{v:,}",15,weight=600)]
    save("us-immigration-quotas.svg",y+40*len(d)+6,p)
quotas()

# ---- Voting districts: the same 15 voters, two sets of lines
def districts():
    A=[[r]*5 for r in range(3)];B=[[0,0,0,2,2],[1,0,0,2,2],[1,1,1,1,2]];c=40;p=[]
    for m,(name,g,res) in enumerate((("Map A",A,"Circles win 3 seats"),("Map B",B,"Squares win 2 seats, Circles win 1"))):
        x0=20;y0=48+m*200;p.append(T(x0,y0-14,name,19,weight=700))
        for r in range(3):
            for k in range(5):
                x,y=x0+k*c,y0+r*c;p.append(f'<rect x="{x}" y="{y}" width="{c}" height="{c}" fill="{["#f1f1f1","#dfe7ee","#f6ecd9"][g[r][k]]}"/>')
                p.append(f'<rect x="{x+12}" y="{y+12}" width="16" height="16" rx="2" fill="{ORANGE}"/>' if k<2 else f'<circle cx="{x+20}" cy="{y+20}" r="9" fill="{BLUE}"/>')
        d=""
        for r in range(3):
            for k in range(5):
                x,y=x0+k*c,y0+r*c
                if k==0 or g[r][k-1]!=g[r][k]:d+=f"M{x} {y}v{c}"
                if r==0 or g[r-1][k]!=g[r][k]:d+=f"M{x} {y}h{c}"
        p.append(f'<path d="{d}M{x0+200} {y0}v{c*3}M{x0} {y0+c*3}h200" stroke="{INK}" stroke-width="4" stroke-linecap="square" fill="none"/>')
        p+=[T(240,y0+30,"3 districts",15,fill=SOFT)]
        a,_,b=res.partition(", ");p+=[T(240,y0+62,a,17,weight=700)]+([T(240,y0+86,b,17,weight=700)] if b else [])
    p+=[f'<rect x="20" y="394" width="14" height="14" rx="2" fill="{ORANGE}"/>',T(42,406,"6 voters for the Square Party",15),f'<circle cx="27" cy="425" r="8" fill="{BLUE}"/>',T(42,430,"9 voters for the Circle Party",15)]
    save("voting-districts.svg",446,p)
districts()

# ---- Sea zones
def zones():
    f=lambda nm:90+nm*1.55;y=90;h=150;p=[T(20,30,"Sea zones off a country’s coast",19,weight=700),T(20,54,"Distances in nautical miles from the shore",15,fill=SOFT),
      f'<rect x="{f(0)}" y="{y}" width="{W-f(0)}" height="{h}" fill="#eef6fa"/>',f'<rect x="{f(0)}" y="{y}" width="{f(200)-f(0)}" height="{h}" fill="#b9d9ea"/>',f'<rect x="{f(0)-12}" y="{y}" width="{f(12)-f(0)+12}" height="{h}" fill="#4f93bd"/>',
      f'<path d="M0 {y}H{f(0)}q-8 40 0 75t0 75H0z" fill="#d8c79e"/>',T(12,y+80,"Country A",15,weight=700)]
    for nm in(12,200):p+=[f'<path d="M{f(nm)} {y}v{h+10}" stroke="{INK}" stroke-width="2" stroke-dasharray="5 4"/>',T(f(nm),y+h+28,nm,16,"middle",weight=700)]
    p+=[T(f(0)-2,y+h+28,"0",16,"middle",weight=700),f'<circle cx="{f(100)}" cy="{y+70}" r="9" fill="{ORANGE}" stroke="#fff" stroke-width="2"/>',T(f(100),y+52,"Ship X",17,"middle",weight=700),T(W-6,y+h-12,"High seas",13,"end",SOFT)]
    save("sea-zones.svg",290,p)
zones()

# ---- Farming (Human Geography Unit 5)
def pairs(name,title,sub,groups,series,h=350,fmt=lambda v:f"{v:.1f}"):  # two columns for each group; series is ((color, label), (color, label))
    top,base=136,h-34;m=max(v for _,*vs in groups for v in vs);n=len(groups);bw=min(48,(W-40)/n/2-8);p=[T(20,30,title,19,weight=700),T(20,54,sub,15,fill=SOFT)]
    for y,(c,t) in zip((68,92),series):p+=[f'<rect x="20" y="{y}" width="14" height="14" rx="3" fill="{c}"/>',T(42,y+12,t,15)]
    for i,(k,*vs) in enumerate(groups):
        cx=20+(W-40)/n*(i+.5)
        for v,x,(c,_) in zip(vs,(cx-bw-1,cx+1),series):H=(base-top)*v/m;p+=[bar(x,base-H,bw,H,c),T(x+bw/2,base-H-8,fmt(v),15,"middle",weight=600)]
        p.append(T(cx,base+22,k,15,"middle",SOFT))
    save(name,h,p+[f'<path d="M20 {base}H{W-20}" stroke="{SOFT}"/>'])
# US History Period 5
def stack(name,title,panels):  # two small column charts, one above the other
    p=[T(20,30,title,19,weight=700)]
    for m,(sub,data,fmt,c) in enumerate(panels):
        base=206+m*190;top=base-112;mx=max(v for _,v in data);step=(W-40)/len(data);p.append(T(20,base-142,sub,15,fill=SOFT))
        for i,(k,v) in enumerate(data):x=20+step*i+(step-58)/2;H=(base-top)*v/mx;p+=[bar(x,base-H,58,H,c),T(x+29,base-H-7,fmt(v),15,"middle",weight=600),T(x+29,base+20,k,15,"middle",SOFT)]
        p.append(f'<path d="M20 {base}H{W-20}" stroke="{SOFT}"/>')
    save(name,50+190*len(panels),p)
stack("cotton-and-slavery.svg","Cotton and slavery in the United States",(("Cotton grown (thousands of bales)",[("1800",75),("1820",335),("1840",1348),("1860",3841)],lambda v:f"{v:,}",BLUE),("People held in slavery (millions)",[("1800",.894),("1820",1.538),("1840",2.487),("1860",3.954)],lambda v:f"{v:.1f}",ORANGE)))
pairs("north-south-1860.svg","Life in the North and South, 1860","Percent of people",[("Farmed for a living",40,84),("Lived in cities or towns",26,10)],((BLUE,"North"),(ORANGE,"South")),fmt=str)
rows("north-resources-1860.svg","The North’s share of resources, 1860","Percent of the nation’s total",[("Factory goods",90),("Banks",87),("Railroad tracks",71)],100)
# US History Period 1
stack("mexico-population.svg","Native population of central Mexico",(("One estimate, in millions",[("1518",25.2),("1532",16.8),("1548",6.3),("1568",2.7),("1605",1.1)],lambda v:f"{v:.1f}",BLUE),))
# US History Period 2
stack("colonial-population.svg","Growth of the British colonies",(("Thousands of people, without Native people",[("1650",50),("1700",251),("1750",1171)],lambda v:f"{v:,}",BLUE),))
rows("slave-trade-destinations.svg","Where the slave trade took people","Percent of Africans who arrived alive, 1501 to 1866",[("Brazil",45),("Caribbean islands",37),("Spanish mainland",12),("North America",4)],50)
rows("enslaved-share-1750.svg","Black population, 1750","Percent of each colony’s people. Most were enslaved.",[("South Carolina",61),("Virginia",44),("New York",14),("Pennsylvania",2),("Massachusetts",2)],70)
# US History Period 3
rows("state-population-1790.svg","Some of the states in 1790","Thousands of people, free and enslaved",[("Virginia",748),("Pennsylvania",434),("Massachusetts",379),("Rhode Island",69),("Delaware",59)],800,unit="")
pairs("free-enslaved-1790.svg","Free and enslaved people, 1790","Thousands of people",[("Virginia",455,293),("South Carolina",142,107),("Pennsylvania",431,4),("Massachusetts",379,0)],((BLUE,"Free"),(ORANGE,"Enslaved")),fmt=str)
# US History Period 4
stack("railroad-miles.svg","Railroads in the United States",(("Miles of track",[("1830",23),("1840",2818),("1850",9021)],lambda v:f"{v:,}",BLUE),))
stack("immigration-1820-1850.svg","Immigration to the United States",(("Thousands of people",[("1820s",143),("1830s",599),("1840s",1713)],lambda v:f"{v:,}",ORANGE),))
rows("voter-turnout-1824-1840.svg","Voting for president, 1824 to 1840","Percent of eligible voters who voted",[("1824",27),("1828",58),("1832",55),("1836",58),("1840",80)],100)
pairs("slavery-moves-west.svg","Slavery moves west","Thousands of people held in slavery",[("Virginia",425,449),("Alabama",42,254),("Mississippi",33,195)],((BLUE,"1820"),(ORANGE,"1840")),fmt=str)
pairs("us-stagflation.svg","Inflation and unemployment","Percent",[("1965",1.6,4.5),("1970",5.7,4.9),("1975",9.1,8.5),("1980",13.5,7.1)],((BLUE,"How much prices rose that year"),(ORANGE,"Workers without a job")))
pairs("black-voter-registration.svg","Black adults registered to vote","Percent in four southern states",[("Mississippi",6.7,59.8),("Alabama",19.3,51.6),("Georgia",27.4,52.6),("Louisiana",31.6,58.9)],((BLUE,"Before the Voting Rights Act of 1965"),(ORANGE,"In 1967")),fmt=lambda v:f"{v:.0f}")
pairs("us-foreign-born-regions.svg","Where US immigrants were born","Percent of people in the US born in another country",[("1960",75,14.5+1e-9),("1980",39,52.4),("2000",15.8,78.1),("2010",12.1,81.3)],((BLUE,"Europe"),(ORANGE,"Latin America and Asia")),fmt=lambda v:f"{v+.001:.0f}")
pairs("us-house-seats.svg","Seats in the House of Representatives","Four states",[("Texas",27,38),("Florida",19,28),("New York",34,26),("Ohio",21,15)],((BLUE,"After the 1980 census"),(ORANGE,"After the 2020 census")),fmt=str)
columns("britain-farm-workers.svg","Workers in farming in Britain","Percent of all workers whose job was farming",[("1522",58),("1700",39),("1759",37),("1801",32),("1851",24)],lambda v:f"{v}%")
columns("us-farm-workers.svg","Workers in farming in the United States","Percent of all workers whose job was farming",[("1900",41),("1930",21.5),("1945",16),("1970",4),("2000",1.9)],lambda v:f"{v:g}%")
pairs("wheat-yields.svg","Wheat harvests in India and Mexico","Metric tons grown on each hectare of land",[("1961",.851,1.68),("1980",1.44,3.848),("2000",2.78,4.94),("2014",3.15,5.19)],((BLUE,"India"),(ORANGE,"Mexico")))
columns("grain-yield-growth.svg","How much grain harvests grew, 1961–2014","Percent increase in grain from each hectare of land",[("Mexico",224),("India",215),("Sub-Saharan Africa",80)],lambda v:f"{v}%")
rows("wheat-imports.svg","Wheat from Russia and Ukraine, 2019","Share of each country’s imported wheat",[("Lebanon",89),("Turkey",79),("Egypt",72),("Kenya",42),("Indonesia",30)],100)
rows("one-product-exports.svg","Countries that depend on one export","Share of all goods exported, 2019–2021 average",[("Guinea-Bissau",89),("Vanuatu",66),("Malawi",50)],100,None,"Guinea-Bissau: fruits and nuts. Vanuatu: fish. Malawi: tobacco.")
rows("food-insecurity.svg","US households short of food, 2024","Percent without steady access to enough food",[("Large cities",16.0),("Suburbs",11.9),("Rural areas",15.9)],20,None,"All US households: 13.7%. Rural: outside metropolitan areas.")
rows("women-farm-workers.svg","Working women whose job is farming, 2025","Percent of all employed women",[("Burundi",93),("Uganda",71),("India",60),("Vietnam",24),("Brazil",3),("United States",1)],110)
def farms():
    p=[T(20,30,"Farms in the United States",19,weight=700)]
    for x0,t,d,c in((20,"Number (millions)",(6.8,2.1,1.9),BLUE),(250,"Average size (acres)",(155,441,463),ORANGE)):
        p.append(T(x0,60,t,15,fill=SOFT))
        for i,(k,v) in enumerate(zip((1935,2002,2022),d)):x=x0+i*72;H=170*v/max(d);p+=[bar(x,280-H,56,H,c),T(x+28,272-H,v,15,"middle",weight=600),T(x+28,302,k,15,"middle",SOFT)]
        p.append(f'<path d="M{x0} 280h200" stroke="{SOFT}"/>')
    save("us-farms.svg",320,p)
farms()
def climate():
    t=(50,51,55,61,69,78,83,83,76,68,60,53);r=(2.0,1.6,1.6,1.0,.6,.2,.2,.2,.5,1.8,2.4,2.4);X=lambda i:44+i*35.6;Y=lambda v:210-(v-40)*2.4
    p=[T(20,30,"One city’s weather through the year",19,weight=700),T(20,58,"Average temperature (°F)",15,fill=SOFT),T(20,246,"Average rain and snow (inches)",15,fill=SOFT)]
    p.append('<polyline points="'+" ".join(f"{X(i):.0f},{Y(v):.0f}" for i,v in enumerate(t))+f'" fill="none" stroke="{ORANGE}" stroke-width="3" stroke-linejoin="round"/>')
    for i,v in enumerate(t):p+=[f'<circle cx="{X(i):.0f}" cy="{Y(v):.0f}" r="4.5" fill="{ORANGE}" stroke="#fff" stroke-width="1.5"/>']+([T(X(i),Y(v)-12,f"{v}°",15,"middle",weight=600)] if i in(0,3,7,11) else [])
    for i,v in enumerate(r):H=v*36;p+=[bar(X(i)-13,372-H,26,H,BLUE),T(X(i),365-H,f"{v:.1f}".lstrip("0") if v<1 else f"{v:.1f}",13,"middle",weight=600),T(X(i),392,"JFMAMJJASOND"[i],15,"middle",SOFT)]
    save("city-climate.svg",406,p+[f'<path d="M20 372H{W-20}" stroke="{SOFT}"/>'])
climate()
FIELDS=("#e6dfb0","#d3e0b4","#e9d2a6","#c5d6a4","#dfe6c4","#efe3bd")
def house(x,y,s=1):return f'<path d="M{x-7*s:.1f} {y+6*s:.1f}v-{9*s}l{7*s}-{7*s}l{7*s} {7*s}v{9*s}z" fill="#b8472b" stroke="#fff" stroke-width="1.2"/>'
def patterns():
    p=[T(20,30,"Three rural settlement patterns",19,weight=700)]
    for m,(name,spots) in enumerate((("A",[(210+dx,62+dy) for dx,dy in((-34,-2),(-10,-12),(14,-4),(36,-14),(-24,20),(0,14),(24,22),(46,10),(-8,36),(18,40))]),("B",[(48,30),(150,88),(236,28),(330,84),(408,34),(52,100),(268,104),(418,106)]),("C",[(24+i*37.5,(50 if i%2 else 92)) for i in range(12)]))):
        y0=48+m*150;h=132
        for r in range(3):
            for k in range(6):p.append(f'<rect x="{20+k*73.4:.1f}" y="{y0+r*44}" width="73.4" height="44" fill="{FIELDS[(k*2+r*3+m)%6]}" stroke="#fff"/>')
        if name=="C":p.append(f'<path d="M20 {y0+68}h440" stroke="#777" stroke-width="11"/><path d="M24 {y0+68}h432" stroke="#fff" stroke-width="1.5" stroke-dasharray="9 7"/>')
        if name=="A":p.append(f'<path d="M20 {y0+66}h440M230 {y0}v{h}" stroke="#777" stroke-width="5"/>')
        p+=[house(20+x if name!="C" else x+6,y0+y) for x,y in spots]
        p+=[f'<rect x="26" y="{y0+6}" width="26" height="26" rx="5" fill="#fff"/>',T(39,y0+25,name,18,"middle",weight=700)]
    save("settlement-patterns.svg",492,p)
patterns()
def surveys():
    p=[T(20,30,"Three ways to divide farmland",19,weight=700)];h=132
    for m,name in enumerate("ABC"):
        y0=48+m*150;p.append(f'<clipPath id="s{name}"><rect x="20" y="{y0}" width="440" height="{h}"/></clipPath><g clip-path="url(#s{name})"><rect x="20" y="{y0}" width="440" height="{h}" fill="#dfe6c4"/>')
        if name=="A":
            for i in range(15):p.append(f'<rect x="{20+i*29.4:.1f}" y="{y0}" width="29.4" height="{h}" fill="{FIELDS[i%6]}" stroke="{INK}" stroke-width="1.2"/>'+house(35+i*29.4,y0+88,.8))
            p.append(f'<path d="M10 {y0+116}q60 -16 120 0t120 0t120 0t120 0" fill="none" stroke="#4f93bd" stroke-width="22"/>'+T(240,y0+122,"River",15,"middle","#fff",700))
        if name=="B":
            for r in range(3):
                for k in range(10):p.append(f'<rect x="{20+k*44}" y="{y0+r*44}" width="44" height="44" fill="{FIELDS[(k+r*2)%6]}" stroke="{INK}" stroke-width="1.2"/>')
        if name=="C":
            for i,d in enumerate(("M20 0L150 0L128 48L70 76L20 60z","M150 0L290 0L262 30L276 70L196 84L128 48z","M290 0L460 0L460 52L380 40L330 66L276 70L262 30z","M20 60L70 76L128 48L196 84L170 132L20 132z","M196 84L276 70L330 66L346 132L170 132z","M330 66L380 40L460 52L460 132L346 132z")):p.append(f'<path transform="translate(0 {y0})" d="{d}" fill="{FIELDS[i]}" stroke="{INK}" stroke-width="1.6"/>')
            p.append(f'<path transform="translate(0 {y0})" d="M150 0L128 48L196 84L170 132" fill="none" stroke="#4f93bd" stroke-width="5"/>')
            for x,y in((70,76),(276,70),(262,30),(380,40),(330,66)):p.append(f'<circle cx="{x}" cy="{y0+y}" r="8" fill="#4c7a3d" stroke="#fff" stroke-width="1.5"/>')
        p+=["</g>",f'<rect x="26" y="{y0+6}" width="26" height="26" rx="5" fill="#fff"/>',T(39,y0+25,name,18,"middle",weight=700)]
    save("survey-methods.svg",512,p+[f'<circle cx="28" cy="495" r="8" fill="#4c7a3d"/>',T(42,500,"Tree used as a marker",15),f'<path d="M226 495h26" stroke="#4f93bd" stroke-width="5"/>',T(260,500,"Stream",15)])
surveys()
def rent():
    x0,y0,x1,y1=54,84,456,330;L=((ORANGE,"Vegetables",0,.95,.42),(BLUE,"Grain",0,.62,.78),("#4c7a3d","Ranching",0,.34,1));p=[T(20,30,"What farmers can pay for land",19,weight=700),T(20,54,"Three kinds of farming around one city",15,fill=SOFT)]
    X=lambda v:x0+(x1-x0)*v;Y=lambda v:y1-(y1-y0)*v
    for c,n,a,h,z in L:p.append(f'<path d="M{x0} {Y(h):.0f}L{X(z):.0f} {y1}" stroke="{c}" stroke-width="4"/>')
    p+=[T(X(.1)+8,Y(.8),"Vegetables",16,weight=700),T(X(.37),Y(.38),"Grain",16,weight=700),T(X(.76),Y(.13),"Ranching",16,weight=700),f'<path d="M{x0} {y0-6}V{y1}H{x1}" fill="none" stroke="{INK}" stroke-width="2"/>',T(x0,y1+24,"City market",15,fill=SOFT),T(x1,y1+24,"Far from the city",15,"end",SOFT)]
    p.append(f'<text transform="translate(38 {(y0+y1)/2}) rotate(-90)" text-anchor="middle" font-size="15" fill="{SOFT}">Price paid for land</text>')
    save("land-rent.svg",372,p)
rent()
def rings():
    import itertools
    C=("#8fc27e","#4c8a57","#ecd68a","#dcb58a");p=[T(20,30,"Farming around a city",19,weight=700)]
    for m,name in enumerate("AB"):
        cx,cy=(240,190) if not m else (240,496);y=cy-146;p.append(f'<clipPath id="r{name}"><rect x="20" y="{y}" width="440" height="292"/></clipPath><g clip-path="url(#r{name})"><rect x="20" y="{y}" width="440" height="292" fill="#f1efe8"/>')
        for i in(3,2,1,0):
            r=(42,70,106,140)[i];p.append(f'<ellipse cx="{cx}" cy="{cy}" rx="{r+(0,30,62,110)[i]*m}" ry="{r}" fill="{C[i]}" stroke="#fff" stroke-width="2"/>')
        if m:p.append(f'<path d="M10 {cy+8}q60 -16 115 0t115 0t115 0t115 0" fill="none" stroke="#4f93bd" stroke-width="12"/>'+T(424,cy-12,"River",15,"middle",weight=700,extra=HALO))
        p.append(f'<circle cx="{cx}" cy="{cy}" r="16" fill="{INK}"/>'+T(cx,cy+6,"★",17,"middle","#fff"))
        for i,ry in enumerate((29,56,88,123)):p.append(T(cx,cy-ry+6,i+1,17,"middle",weight=700,extra=HALO))
        p+=["</g>",f'<rect x="26" y="{y+6}" width="26" height="26" rx="5" fill="#fff" stroke="{GRID}"/>',T(39,y+25,name,18,"middle",weight=700)]
    save("farm-rings.svg",682,p+[f'<circle cx="32" cy="664" r="10" fill="{INK}"/>',T(32,669,"★",12,"middle","#fff"),T(50,669,"City market. Numbers show the rings of farming.",15)])
rings()

# ---- Cities (Human Geography Unit 6)
def grouped(name,title,sub,data,series,note,maxv,fmt="{:g}"):  # like pairs, but with bars that run across
    y=112;x0=20;p=[T(20,30,title,19,weight=700),T(20,54,sub,15,fill=SOFT)];x=20
    for c,t in series:p+=[f'<rect x="{x}" y="72" width="14" height="14" rx="3" fill="{c}"/>',T(x+22,84,t,15)];x+=44+8.2*len(t)
    for i,(k,*vs) in enumerate(data):
        yy=y+90*i;p.append(T(20,yy+14,k,15,weight=600))
        for j,(v,(c,_)) in enumerate(zip(vs,series)):w=max(3,(W-100)*v/maxv);p+=[f'<rect x="{x0}" y="{yy+22+j*26}" width="{w:.1f}" height="22" rx="{min(4,w/2):.1f}" fill="{c}"/>',T(x0+w+8,yy+38+j*26,fmt.format(v),15,weight=600)]
    h=y+90*len(data)+(24 if note else 0)
    if note:p.append(T(20,h-12,note,13,fill=SOFT))
    save(name,h,p)
columns("world-urban-share.svg","People living in cities and towns","Percent of the world’s population",[("1950",29.6),("1970",36.6),("1990",43),("2018",55.3)],lambda v:f"{v:.0f}%")
grouped("megacity-growth.svg","How four megacities have grown","Millions of people in each urban area",[("Tokyo, Japan",32.5,37.5),("New York, United States",16.1,18.8),("Delhi, India",9.4,28.5),("Lagos, Nigeria",4.8,13.5)],((ORANGE,"1990"),(BLUE,"2018")),None,37.5,"{:.1f}")
def abroad():
    y=70;p=[T(20,30,"People born in another country",19,weight=700),T(20,54,"Percent of the population",15,fill=SOFT)]
    for i,(k,v,c) in enumerate((("London",40.6,BLUE),("All of England and Wales",16.8,"#8f8f8f"),("New York City",37.5,BLUE),("All of the United States",14.3,"#8f8f8f"))):
        yy=y+58*i+(14 if i>1 else 0);w=(W-110)*v/41;p+=[T(20,yy+16,k,15),f'<path fill="{c}" d="M20 {yy+24}h{w-4:.1f}q4 0 4 4v14q0 4-4 4H20z"/>',T(28+w,yy+40,f"{v:g}%",15,weight=600)]
    save("born-abroad.svg",322,p)
abroad()
def network():
    N={"A":(240,190),"B":(80,90),"C":(400,96),"D":(66,250),"E":(414,262),"F":(170,320),"G":(318,324)};p=[T(20,30,"Flights between seven cities",19,weight=700),T(20,54,"Each line is a route with daily flights",15,fill=SOFT)]
    for l in("AB","AC","AD","AE","AF","AG","BC","FG"):(a,b),(c,d)=N[l[0]],N[l[1]];p.append(f'<path d="M{a} {b}L{c} {d}" stroke="{ORANGE}" stroke-width="4"/>')
    for k,(x,y) in N.items():p+=[f'<circle cx="{x}" cy="{y}" r="22" fill="{BLUE}" stroke="#fff" stroke-width="3"/>',T(x,y+7,k,19,"middle","#fff",700)]
    save("city-network.svg",360,p)
network()
def sizes():
    p=[T(20,30,"The three largest urban areas",19,weight=700),T(20,54,"Millions of people",15,fill=SOFT)]
    for x0,t,d,c in((20,"France, 2021",(("Paris",13.2),("Lyon",2.3),("Marseille",1.9)),ORANGE),(250,"United States, 2020",(("New York",20.1),("Los Angeles",13.2),("Chicago",9.6)),BLUE)):
        p.append(T(x0,86,t,16,weight=700))
        for i,(k,v) in enumerate(d):x=x0+i*72;H=180*v/20.1;p+=[bar(x,306-H,54,H,c),T(x+27,298-H,f"{v:g}",15,"middle",weight=600)];[p.append(T(x+27,326+17*j,w,14,"middle",SOFT)) for j,w in enumerate(k.split())]
        p.append(f'<path d="M{x0-4} 306h206" stroke="{SOFT}"/>')
    save("largest-cities.svg",356,p)
sizes()
def hexes():
    R=92;p=[T(20,30,"A pattern of settlements and market areas",19,weight=700),f'<clipPath id="hx"><rect x="20" y="48" width="440" height="330"/></clipPath><g clip-path="url(#hx)"><rect x="20" y="48" width="440" height="330" fill="#f1efe8"/>'];cx,cy=240,213
    def hx(x,y,r,w,c):return '<path d="M'+"L".join(f"{x+r*math.cos(math.radians(60*i+30)):.1f} {y+r*math.sin(math.radians(60*i+30)):.1f}" for i in range(6))+f'z" fill="none" stroke="{c}" stroke-width="{w}"/>'
    pts=[(cx,cy)]+[(cx+R*math.cos(math.radians(60*i)),cy+R*math.sin(math.radians(60*i))) for i in range(6)];s=R/math.sqrt(3)
    outer=[(cx+2*R*math.cos(math.radians(60*i)),cy+2*R*math.sin(math.radians(60*i))) for i in range(6)]+[(cx+math.sqrt(3)*R*math.cos(math.radians(60*i+30)),cy+math.sqrt(3)*R*math.sin(math.radians(60*i+30))) for i in range(6)]
    for x,y in pts+outer:p.append(hx(x,y,s,1.5,"#b5aea0"))
    p.append(f'<path d="M'+"L".join(f"{cx+R*math.cos(math.radians(60*i)):.1f} {cy+R*math.sin(math.radians(60*i)):.1f}" for i in range(6))+f'z" fill="none" stroke="{ORANGE}" stroke-width="4"/>')
    seen=set()
    for x,y in pts+outer:
        for i in range(6):
            a,b=x+s*math.cos(math.radians(60*i+30)),y+s*math.sin(math.radians(60*i+30));k=(round(a),round(b))
            if k in seen:continue
            seen.add(k);p.append(f'<circle cx="{a:.1f}" cy="{b:.1f}" r="4.5" fill="{INK}"/>')
    for x,y in pts[1:]+outer:p.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="10" fill="{BLUE}" stroke="#fff" stroke-width="2"/>')
    p+=[f'<circle cx="{cx}" cy="{cy}" r="20" fill="{ORANGE}" stroke="#fff" stroke-width="2"/>','</g>',f'<circle cx="36" cy="402" r="12" fill="{ORANGE}"/>',T(56,407,"X: 1 place",15),f'<circle cx="180" cy="402" r="9" fill="{BLUE}"/>',T(196,407,"Y: several",15),f'<circle cx="330" cy="402" r="5" fill="{INK}"/>',T(343,407,"Z: many",15),T(cx,cy+7,"X",18,"middle","#fff",700)]
    save("central-places.svg",422,p)
hexes()
def pull():
    p=[T(20,30,"One city and three others",19,weight=700),T(20,54,"Bigger circles are cities with more people",15,fill=SOFT)];x0=70
    for i,(k,pop,mi,r) in enumerate((("A",4,100,26),("B",1,100,13),("C",4,400,26))):
        y=106+i*92;x=x0+mi*.82+(0 if mi>100 else 26);p+=[f'<path d="M{x0} {y}H{x}" stroke="{SOFT}" stroke-width="2" stroke-dasharray="5 4"/>',f'<circle cx="{x0}" cy="{y}" r="36" fill="{BLUE}"/>',T(x0,y-1,"Metro",14,"middle","#fff",700),T(x0,y+16,"8 million",12,"middle","#fff"),f'<circle cx="{x}" cy="{y}" r="{r}" fill="{ORANGE}"/>',T(x,y+6,k,17,"middle",INK,700),T(x+(r+10 if mi<200 else -r-8),y-10,f"{pop} million people",14,"start" if mi<200 else "end",weight=600,extra=HALO),T(x+(r+10 if mi<200 else -r-8),y+20,f"{mi} miles away",14,"start" if mi<200 else "end",SOFT,extra=HALO)]
    save("city-pull.svg",346,p)
pull()
def models():
    C={"d":INK,"f":"#a9a29a","l":"#f4a582","m":"#ffe2a8","h":"#9fc9a3","b":BLUE};p=[T(20,30,"Three models of a city",19,weight=700)]
    def sec(cx,cy,r,a,b,c):
        A,B=math.radians(a),math.radians(b);return f'<path d="M{cx} {cy}L{cx+r*math.cos(A):.1f} {cy+r*math.sin(A):.1f}A{r} {r} 0 {1 if b-a>180 else 0} 1 {cx+r*math.cos(B):.1f} {cy+r*math.sin(B):.1f}z" fill="{c}" stroke="#fff" stroke-width="2"/>'
    cx,cy=126,160
    for r,c in((96,C["h"]),(76,C["m"]),(56,C["l"]),(36,C["f"]),(17,C["d"])):p.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{c}" stroke="#fff" stroke-width="2"/>')
    cx=354
    for a,b,c in((-110,-60,C["h"]),(-60,0,C["m"]),(0,60,C["l"]),(60,95,C["f"]),(95,160,C["l"]),(160,220,C["m"]),(220,250,C["f"])):p.append(sec(cx,cy,96,a,b,c))
    p.append(f'<circle cx="{cx}" cy="{cy}" r="17" fill="{C["d"]}" stroke="#fff" stroke-width="2"/>')
    p.append(f'<g stroke="#fff" stroke-width="2"><path d="M40 330q0-40 40-40h120v80l-50 30H60q-20-20-20-70z" fill="{C["l"]}"/><path d="M200 290q50-8 70 24l-10 70-60 40-50-24 50-30z" fill="{C["m"]}"/><path d="M60 400h90l50 24v36q-80 20-120-10z" fill="{C["f"]}"/><path d="M200 424l60-40 14 40-20 36-54 0z" fill="{C["h"]}"/><rect x="104" y="332" width="44" height="34" rx="5" fill="{C["d"]}"/><rect x="214" y="336" width="28" height="24" rx="5" fill="{C["d"]}"/><rect x="118" y="424" width="28" height="22" rx="5" fill="{C["d"]}"/></g>')
    for x,y,t in((20,72,"A"),(248,72,"B"),(20,300,"C")):p+=[f'<rect x="{x}" y="{y-20}" width="26" height="26" rx="5" fill="#fff" stroke="{GRID}"/>',T(x+13,y-1,t,18,"middle",weight=700)]
    for i,(c,t) in enumerate((("d","Business center"),("f","Factories"),("l","Lower-income homes"),("m","Middle-income homes"),("h","Higher-income homes"))):p+=[f'<rect x="296" y="{316+i*28}" width="16" height="16" rx="3" fill="{C[c]}"/>',T(318,329+i*28,t,14)]
    save("city-models.svg",486,p)
models()
def latin():
    p=[T(20,30,"A model of one kind of city",19,weight=700)];cx,cy=220,230
    for r,c in((170,"#f4a582"),(126,"#ffd9a0"),(84,"#ffeecb")):p.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{c}" stroke="#fff" stroke-width="2"/>')
    p.append(f'<path d="M{cx} {cy-26}H410v-26h40v104h-40v-26H{cx}z" fill="{BLUE}" stroke="#fff" stroke-width="2"/><path d="M{cx} {cy-26}L372 {cy-78}L410 {cy-52}V{cy-26}zM{cx} {cy+26}L372 {cy+78}L410 {cy+52}V{cy+26}z" fill="#9fc9a3" stroke="#fff" stroke-width="2"/><circle cx="{cx}" cy="{cy}" r="36" fill="{INK}" stroke="#fff" stroke-width="2"/>')
    p+=[T(cx,cy+7,"1",19,"middle","#fff",700),T(320,cy+7,"2",19,"middle","#fff",700),T(430,cy+7,"3",19,"middle","#fff",700),T(345,cy-42,"4",19,"middle",weight=700),T(cx-8,cy+72,"5",19,"middle",weight=700),T(cx-8,cy+112,"6",19,"middle",weight=700),T(cx-8,cy+156,"7",19,"middle",weight=700)]
    for i,t in enumerate(("1  Downtown and market","2  Main road with shops and offices","3  Mall","4  Homes of wealthy families","5  Older, well-built homes","6  Mix of homes, some unfinished","7  Homes the residents built themselves")):p.append(T(20,432+i*24,t,15))
    save("latin-american-city.svg",590,p)
latin()
def dens():
    d=[("New York",29298),("San Francisco",18635),("Chicago",12061),("Houston",3599),("Phoenix",3105)];y=80;p=[T(20,30,"How crowded are five US cities?",19,weight=700),T(20,54,"People per square mile, 2020",15,fill=SOFT)]
    for i,(k,v) in enumerate(d):w=250*v/29298;p+=[T(130,y+44*i+20,k,15,"end"),f'<path fill="{BLUE}" d="M140 {y+44*i}h{w-4:.1f}q4 0 4 4v20q0 4-4 4H140z"/>',T(148+w,y+44*i+20,f"{v:,}",15,weight=600)]
    save("us-city-density.svg",y+44*5+4,p)
dens()
def housing():
    p=[T(20,30,"Three ways to build homes",19,weight=700),T(20,54,"On the same amount of land. Not every home is drawn.",15,fill=SOFT)];win=lambda x,y,w=9,h=11:f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#fff" opacity=".85"/>'
    for m,(k,t) in enumerate((("A","6 homes"),("B","24 homes"),("C","200 homes"))):
        g=(130,230,384)[m];p.append(f'<rect x="80" y="{g-6}" width="290" height="14" rx="3" fill="#a9c795"/>')
        p+=[f'<rect x="26" y="{g-60}" width="32" height="32" rx="6" fill="#fff" stroke="{GRID}"/>',T(42,g-37,k,20,"middle",weight=700),T(W-20,g-20,t.split()[0],19,"end",weight=700),T(W-20,g-2,"homes",14,"end",SOFT)]
        if k=="A":
            for x in(104,204,304):p.append(f'<path d="M{x} {g-6}v-28l24-18 24 18v28z" fill="{ORANGE}"/>'+win(x+10,g-28)+win(x+29,g-28)+f'<circle cx="{x+64 if x<300 else x-14}" cy="{g-24}" r="10" fill="#4c7a3d"/>')
        if k=="B":
            for i in range(9):x=92+i*29.6;p.append(f'<path d="M{x:.0f} {g-6}v-52l14-10 14 10v52z" fill="{("#d8653a",ORANGE)[i%2]}" stroke="#fff"/>'+win(round(x)+9,g-48)+win(round(x)+9,g-26))
        if k=="C":
            for x in(112,206,300):p.append(f'<rect x="{x}" y="{g-126}" width="46" height="120" fill="{ORANGE}"/>'+"".join(win(x+6+c*13,g-120+r*16,8,9) for r in range(7) for c in range(3)))
    save("housing-types.svg",406,p)
housing()
def transit():
    p=[T(20,30,"Rail line and four neighborhoods",19,weight=700),f'<rect x="20" y="48" width="440" height="270" fill="#f1efe8"/><path d="M60 240L170 170L290 170L420 90" stroke="{ORANGE}" stroke-width="8" fill="none" stroke-linejoin="round"/>']
    for x,y,k,a in((60,240,"A",0),(290,170,"B",0),(420,90,"C",0)):p+=[f'<circle cx="{x}" cy="{y}" r="11" fill="#fff" stroke="{INK}" stroke-width="4"/>']
    p+=[f'<rect x="146" y="146" width="48" height="48" rx="8" fill="{INK}"/>',T(170,176,"Jobs",15,"middle","#fff",700)]
    for x,y,k,t in((84,276,"A","15 minutes"),(300,206,"B","12 minutes"),(414,68,"C","25 minutes"),):p+=[T(x,y,k,18,"end" if k=="C" else "start",weight=700,extra=HALO),T(x+(20 if k!="C" else -20),y,t,14,"end" if k=="C" else "start",extra=HALO)]
    p+=[f'<circle cx="330" cy="280" r="11" fill="#c0392b"/>',T(350,280,"D",18,weight=700),T(370,280,"70 minutes",14),T(350,300,"No station",14,fill=SOFT),f'<path d="M20 340h30" stroke="{ORANGE}" stroke-width="8"/>',T(60,345,"Rail line. Times are the trip downtown without a car.",14)]
    save("rail-access.svg",362,p)
transit()
def streets():
    p=[T(20,30,"Two neighborhoods",19,weight=700),T(20,54,"The straight-line distance to the store is the same",15,fill=SOFT)];R="#fff"
    for m,k in enumerate("AB"):
        y=72+m*236;p.append(f'<clipPath id="n{k}"><rect x="20" y="{y}" width="440" height="220"/></clipPath><g clip-path="url(#n{k})"><rect x="20" y="{y}" width="440" height="220" fill="#d9e4c6"/>')
        if k=="A":
            p.append('<path d="'+"".join(f"M20 {y+20+i*45}h440" for i in range(5))+"".join(f"M{50+i*63} {y}v220" for i in range(7))+f'" stroke="{R}" stroke-width="13"/>');h,s=(113,y+155),(302,y+65);rt=f"M113 {y+155}H302V{y+65}";t="Walk: 6 minutes"
        else:
            p.append(f'<path d="M20 {y+200}H460M400 {y+200}V{y+20}H200V{y+65}M302 {y+20}v35M80 {y+200}v-70q0-24 24-24h60M160 {y+106}v34M230 {y+200}v-50h50M340 {y+200}v-60h-34" stroke="{R}" stroke-width="13" fill="none" stroke-linecap="round"/>');h,s=(160,y+130),(349,y+40);rt=f"M160 {y+130}V{y+106}H104q-24 0-24 24V{y+200}H400V{y+40}H349";t="Walk: 25 minutes"
        p+=[f'<path d="{rt}" stroke="{ORANGE}" stroke-width="5" fill="none" stroke-dasharray="9 6"/>',house(h[0],h[1],1.9),f'<rect x="{s[0]-15}" y="{s[1]-15}" width="30" height="30" rx="4" fill="{BLUE}" stroke="#fff" stroke-width="2"/>',"</g>",f'<rect x="26" y="{y+6}" width="26" height="26" rx="5" fill="#fff" stroke="{GRID}"/>',T(39,y+25,k,18,"middle",weight=700),f'<rect x="60" y="{y+6}" width="132" height="26" rx="5" fill="#fff" stroke="{GRID}"/>',T(68,y+24,t,15,weight=600)]
    p+=[house(32,556,1.5),T(50,560,"Home",15),f'<rect x="120" y="544" width="20" height="20" rx="4" fill="{BLUE}"/>',T(148,560,"Store",15),f'<path d="M220 554h36" stroke="{ORANGE}" stroke-width="5" stroke-dasharray="9 6"/>',T(264,560,"Shortest walk",15)]
    save("street-patterns.svg",580,p)
streets()
columns("detroit-population.svg","Population of Detroit, Michigan","Thousands of people inside the city limits",[("1950",1850),("1970",1511),("1990",1028),("2010",714),("2020",639)],lambda v:f"{v:,}")
def survey():
    p=[T(20,30,"One neighborhood, 20 years apart",19,weight=700),f'<rect x="20" y="48" width="440" height="40" fill="{BLUE}"/>',T(32,74,"Survey results",16,fill="#fff",weight=700),T(330,74,"Year 1",16,"middle","#fff",700),T(415,74,"Year 20",16,"middle","#fff",700)]
    for i,(k,a,b) in enumerate((("Population","6,200","6,000"),("Typical monthly rent","$700","$2,100"),("Adults with a college degree","18%","64%"),("Lived there 10 years or more","61%","22%"),("Empty buildings","41","3"))):p+=[f'<rect x="20" y="{88+i*42}" width="440" height="42" fill="{("#fff","#eef4fb")[i%2]}"/>',T(32,115+i*42,k,15),T(330,115+i*42,a,16,"middle",weight=600),T(415,115+i*42,b,16,"middle",weight=600)]
    save("neighborhood-survey.svg",312,p+['<rect x="20" y="48" width="440" height="250" fill="none" stroke="#8a8273"/>'])
survey()
def spread():
    p=[T(20,30,"Land used by two urban areas",19,weight=700),T(20,54,"Each has about 5 million people",15,fill=SOFT)];a=math.sqrt(4280/162);r=132
    p+=[f'<circle cx="162" cy="206" r="{r}" fill="{ORANGE}"/>',f'<circle cx="390" cy="{206+r-r/a:.0f}" r="{r/a:.1f}" fill="{BLUE}"/>',T(162,364,"Atlanta",17,"middle",weight=700),T(162,385,"over 4,000 square km",15,"middle",SOFT),T(390,364,"Barcelona",17,"middle",weight=700),T(390,385,"162 square km",15,"middle",SOFT)]
    save("two-city-sizes.svg",400,p)
spread()
def heat():
    d=[("Farms",85),("Suburb",87),("Shops",89),("Downtown",92),("Park",88),("Suburb",87),("Farms",85)];X=lambda i:50+i*63.4;Y=lambda v:250-(v-84)*19;p=[T(20,30,"Air temperature on a summer afternoon",19,weight=700),T(20,54,"Crossing one city, in °F",15,fill=SOFT)]
    p.append(f'<path d="M{X(0)} {Y(85)}'+"".join(f'C{X(i)-30:.0f} {Y(d[i-1][1])} {X(i)-34:.0f} {Y(v)} {X(i):.0f} {Y(v)}' for i,(_,v) in enumerate(d) if i)+f'" fill="none" stroke="{ORANGE}" stroke-width="4"/>')
    for i,(k,v) in enumerate(d):p+=[f'<circle cx="{X(i):.0f}" cy="{Y(v)}" r="5" fill="{ORANGE}"/>',T(X(i),Y(v)-13,f"{v}°",15,"middle",weight=600),T(X(i),344,k,14,"middle",SOFT)]
    p.append(f'<path d="M10 322H470" stroke="{SOFT}" stroke-width="2"/>');B=lambda x,w,h,c="#6f7a86":f'<rect x="{x:.0f}" y="{322-h}" width="{w}" height="{h}" fill="{c}"/>'
    for x,w,h in((156,24,20),(184,20,16),(212,16,40),(230,20,62),(252,16,48)):p.append(B(x,w,h))
    for x in(98,122,352,378):p.append(house(x,315,1.1))
    for x in(290,304,318,26,46,66,412,432,452):p.append(f'<circle cx="{x}" cy="311" r="{9 if 280<x<330 else 4}" fill="#4c7a3d"/><path d="M{x} 311v11" stroke="#4c7a3d" stroke-width="2"/>')
    save("heat-island.svg",360,p)
heat()
def sites():
    p=[T(20,30,"Four places to build a city",19,weight=700),f'<rect x="20" y="48" width="440" height="300" fill="#e7e2c8"/><path d="M20 260C70 262 90 250 120 258C150 266 158 214 186 216C222 218 200 262 236 268C300 278 350 262 460 270V348H20z" fill="{SEA}" stroke="#4f93bd" stroke-width="2"/><path d="M196 218C190 180 230 150 214 110C206 90 220 66 224 48" stroke="#4f93bd" stroke-width="9" fill="none"/>']
    p.append("".join(f'<path d="M{x-24} {y+22}L{x} {y-20}L{x+24} {y+22}z" fill="#a99d86" stroke="#fff"/>' for x,y in((60,90),(92,104),(124,84),(74,130))))
    p.append("".join(f'<circle cx="{x}" cy="{y}" r="2" fill="#b59b52"/>' for x in range(320,456,16) for y in range(64,170,16)))
    for k,x,y in(("A",96,68),("B",206,240),("C",386,110),("D",400,256)):p+=[f'<circle cx="{x}" cy="{y}" r="15" fill="{ORANGE}" stroke="#fff" stroke-width="2"/>',T(x,y+6,k,17,"middle",weight=700)]
    p+=[T(330,322,"Sea",16,weight=700),T(228,140,"River",15,weight=600),T(28,170,"Mountains",15,weight=600),T(350,190,"Desert",15,weight=600)]
    save("city-sites.svg",362,p)
sites()

# ---- Industry and development (Human Geography Unit 7)
columns("uk-coal-smoke.svg","Carbon dioxide from burning coal in Britain","Millions of metric tons released each year",[("1750",9.3),("1800",31.3),("1850",122.3),("1900",416.7)],lambda v:f"{v:.0f}")
def sectors():
    S=((BLUE,"Farming"),(ORANGE,"Industry"),("#8fb996","Services"));p=[T(20,30,"What kinds of jobs do people have?",19,weight=700),T(20,54,"Percent of all workers, 2024",15,fill=SOFT)]
    for i,(c,t) in enumerate(S):p+=[f'<rect x="{20+i*120}" y="72" width="14" height="14" rx="3" fill="{c}"/>',T(42+i*120,84,t,15)]
    for i,(k,*v) in enumerate((("Ethiopia",61,6,33),("China",22,32,46),("United States (farming: 2%)",2,19,79))):
        y=112+i*72;x=20;p.append(T(20,y+14,k,15,weight=600))
        for (c,_),n in zip(S,v):
            w=440*n/100;p.append(f'<rect x="{x:.1f}" y="{y+22}" width="{w-2:.1f}" height="32" rx="3" fill="{c}"/>');p.append(T(x+w/2,y+44,f"{n}%",15,"middle","#fff" if c==BLUE else INK,600) if n>9 else T(x+w/2,y+14,f"{n}%",14,"middle" if n>4 else "start",INK,600) if n>4 else "");x+=w
    save("jobs-by-sector.svg",328,p)
sectors()
def weber():
    p=[T(20,30,"Where should the copper plant go?",19,weight=700),T(20,54,"100 tons of ore make 2 tons of copper",15,fill=SOFT),f'<rect x="20" y="72" width="440" height="210" fill="#f1efe8"/><path d="M70 190H410" stroke="#777" stroke-width="7"/><path d="M70 190H410" stroke="#fff" stroke-width="2" stroke-dasharray="9 7"/>']
    for x,k in((130,"A"),(240,"B"),(350,"C")):p+=[f'<circle cx="{x}" cy="190" r="16" fill="{ORANGE}" stroke="#fff" stroke-width="3"/>',T(x,196,k,17,"middle",weight=700)]
    p+=[f'<path d="M44 176l26-44 26 44z" fill="#8a8273"/>',T(70,226,"Mine",16,"middle",weight=700),f'<path d="M384 176v-50h20v50zM408 176v-34h18v34z" fill="{BLUE}"/>',T(410,226,"Customers",16,"middle",weight=700),T(240,262,"300 miles from the mine to the customers",14,"middle",SOFT)]
    save("copper-plant.svg",296,p)
weber()
def harbor():
    p=[T(20,30,"The trip of one shipping container",19,weight=700)]
    for i,(n,a,b,c) in enumerate((("1","Factory","Truck carries it 40 miles","#e7e2c8"),("2","Port in Asia","Crane lifts it onto a ship","#cfe3ee"),("3","Port in California","Crane moves it from ship to train","#cfe3ee"),("4","Rail yard in Kansas","Crane moves it from train to truck","#e7e2c8"),("5","Store","Workers unpack the goods","#e7e2c8"))):
        y=48+i*66;p+=[f'<rect x="20" y="{y}" width="440" height="54" rx="8" fill="{c}"/>',f'<circle cx="50" cy="{y+27}" r="16" fill="{ORANGE}"/>',T(50,y+33,n,17,"middle",weight=700),T(80,y+23,a,16,weight=700),T(80,y+43,b,15)]+([f'<path d="M50 {y+54}v12" stroke="{SOFT}" stroke-width="3"/>'] if i<4 else [])
    save("container-trip.svg",380,p)
harbor()
def table(name,title,head,data,xs,note=None,rowh=42):
    p=[T(20,30,title,19,weight=700),f'<rect x="20" y="48" width="440" height="58" fill="{BLUE}"/>']
    for x,t in zip(xs,head):
        L=t.split("|");p+=[T(x,72+i*20-(0 if len(L)>1 else -10),l,15,"start" if x<60 else "middle","#fff",700) for i,l in enumerate(L)]
    for i,r in enumerate(data):p+=[f'<rect x="20" y="{106+i*rowh}" width="440" height="{rowh}" fill="{("#fff","#eef4fb")[i%2]}"/>']+[T(x,133+i*rowh,v,16 if x>60 else 15,"start" if x<60 else "middle",weight=600) for x,v in zip(xs,r)]
    h=106+len(data)*rowh;p.append(f'<rect x="20" y="48" width="440" height="{h-48}" fill="none" stroke="#8a8273"/>')
    if note:p.append(T(20,h+24,note,13,fill=SOFT))
    save(name,h+(38 if note else 14),p)
table("three-countries-hdi.svg","Development in three countries, 2023",("Country","Income per|person (GNI)","Life|expectancy","HDI"),(("Kuwait","$56,612","80 years","0.852"),("Costa Rica","$23,417","81 years","0.833"),("Gabon","$18,854","68 years","0.733")),(32,205,320,415),"HDI runs from 0 to 1. A higher number means more development.")
def gini():
    y=84;p=[T(20,30,"How unevenly is income shared?",19,weight=700),T(20,54,"Gini index: a higher number means a bigger gap",15,fill=SOFT)]
    for i,(k,v) in enumerate((("South Africa",54.1),("Brazil",50.3),("United States",41.8),("Norway",26.5),("Slovakia",23.8))):w=230*v/54.1;p+=[T(130,y+44*i+20,k,15,"end"),f'<path fill="{BLUE}" d="M140 {y+44*i}h{w-4:.1f}q4 0 4 4v20q0 4-4 4H140z"/>',T(148+w,y+44*i+20,f"{v:g}",15,weight=600)]
    save("income-gap.svg",y+44*5+4,p)
gini()
columns("infant-mortality.svg","Deaths before a baby’s first birthday, 2023","Number for every 1,000 babies born",[("Niger",67),("India",25),("Brazil",12),("US",5.5),("Norway",2)],lambda v:f"{v:g}")
rows("women-in-parliament.svg","Women in national legislatures, 2025","Percent of seats in the lower or only house",[("Rwanda",64),("Mexico",50),("United States",29),("Japan",16),("Nigeria",4)],80)
def pay():
    p=[T(20,30,"Typical yearly pay in the United States, 2025",19,weight=700),T(20,54,"People who worked full time all year",15,fill=SOFT)]
    for i,(k,v,c) in enumerate((("Men",72380,BLUE),("Women",60760,ORANGE))):y=82+i*56;w=300*v/72380;p+=[T(80,y+26,k,16,"end",weight=600),f'<path fill="{c}" d="M90 {y}h{w-4:.1f}q4 0 4 4v32q0 4-4 4H90z"/>',T(98+w,y+26,f"${v:,}",16,weight=600)]
    save("pay-gap.svg",200,p)
pay()
def loan():
    p=[T(20,30,"How one very small loan was used",19,weight=700)]
    for i,(a,b) in enumerate((("$200 loan","A bank would not lend so little."),("Sewing machine","She makes school uniforms at home."),("$15 a week in new income","She pays back the loan in five months."),("School fees and a second machine","Her daughters stay in school. She hires a neighbor."))):y=48+i*74;p+=[f'<rect x="20" y="{y}" width="440" height="60" rx="8" fill="{("#fbe3d6","#eef4fb")[i%2]}"/>',T(36,y+25,a,17,weight=700),T(36,y+47,b,15)]+([f'<path d="M240 {y+60}v8m-7 -4l7 8 7-8" fill="none" stroke="{INK}" stroke-width="2.5"/>'] if i<3 else [])
    save("small-loan.svg",348,p)
loan()
def rostow():
    p=[T(20,30,"One model of economic growth",19,weight=700),f'<path d="M50 60V300H462" stroke="{INK}" stroke-width="2" fill="none"/><path d="M52 292C150 290 190 286 225 262C262 236 280 190 320 150C360 112 410 92 460 84" stroke="{ORANGE}" stroke-width="5" fill="none"/>']
    for i,(x,y) in enumerate(((90,291),(180,284),(256,238),(330,141),(425,92))):p+=[f'<circle cx="{x}" cy="{y}" r="16" fill="{BLUE}" stroke="#fff" stroke-width="2"/>',T(x,y+6,i+1,17,"middle","#fff",700)]
    p+=[f'<text transform="translate(36 180) rotate(-90)" text-anchor="middle" font-size="15" fill="{SOFT}">Income per person</text>',T(256,324,"Time",15,"middle",SOFT)]
    for i,t in enumerate(("1  Traditional society","2  Preconditions for takeoff","3  Takeoff","4  Drive to maturity","5  High mass consumption")):p.append(T(50+(i>2)*215,352+(i%3)*24,t,15))
    save("growth-stages.svg",416,p)
rostow()
def world():
    p=[T(20,30,"Trade between three groups of countries",19,weight=700)]
    for y,k,t,c in((52,"Group 1","Banks, new technology, high wages",BLUE),(172,"Group 2","Growing factories, middle incomes","#8fb996"),(292,"Group 3","Mines and farms, low wages",ORANGE)):p+=[f'<rect x="90" y="{y}" width="300" height="60" rx="8" fill="{c}"/>',T(240,y+26,k,17,"middle","#fff" if c==BLUE else INK,700),T(240,y+47,t,15,"middle","#fff" if c==BLUE else INK)]
    A=lambda d:f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="3"/>'
    for y in(112,232):p+=[A(f"M150 {y+58}v-50m-6 9l6-10 6 10"),T(164,y+28,"Raw materials" if y>200 else "Cheap goods",14),T(164,y+45,"and cheap labor" if y>200 else "and parts",14),A(f"M320 {y+2}v50m-6-9l6 10 6-10"),T(334,y+36,"Expensive goods",14)]
    save("trade-groups.svg",368,p)
world()
table("two-countries-output.svg","What one worker can make in a day",("Country","Phones","or|bags of coffee"),(("Country A","10","5"),("Country B","2","4")),(32,240,370),"The countries are made up.")
columns("world-exports.svg","Exports in the world economy","Value of exports, as a percent of the world’s total output",[("1970",12.8),("1990",18.8),("2008",30.7),("2020",26),("2024",29.1)],lambda v:f"{v:.0f}%")
columns("us-factory-jobs.svg","Factory jobs in the United States","Millions of workers",[("1979",19.6),("1990",17.8),("2000",17.3),("2010",11.5),("2019",12.8)],lambda v:f"{v:g}")
columns("shenzhen-growth.svg","Population of Shenzhen, China","Millions of people",[("1982",.352),("1990",1.67),("2000",7.01),("2010",10.42),("2020",17.56)],lambda v:f"{v:.1f}")
def phone():
    p=[T(20,30,"Who does the work to make one phone?",19,weight=700),T(20,54,"An example, for a phone that sells for $800",15,fill=SOFT)]
    for i,(a,b,c,w) in enumerate((("Design and marketing","United States and other core countries","$430",430),("Screens, chips and other parts","Japan, South Korea, Taiwan and others","$330",330),("Final assembly","China, India and Vietnam","$40",40))):y=74+i*92;p+=[T(20,y+16,a,16,weight=700),T(20,y+36,b,15,fill=SOFT),f'<path fill="{(BLUE,"#8fb996",ORANGE)[i]}" d="M20 {y+46}h{360*w/430-4:.0f}q4 0 4 4v18q0 4-4 4H20z"/>',T(28+360*w/430,y+64,c,16,weight=600)]
    save("phone-chain.svg",350,p)
phone()
columns("carbon-per-person.svg","Carbon dioxide for each person, 2024","Metric tons from fossil fuels and industry",[("US",14.2),("China",8.7),("India",2.2),("Nigeria",.6)],lambda v:f"{v:g}")
def denmark():
    p=[T(20,30,"Electricity in Denmark",19,weight=700),T(20,54,"Percent of all electricity made",15,fill=SOFT)];X=lambda y:60+(y-2000)*15.4;Y=lambda v:300-v*2.2
    for v in(0,25,50,75,100):p+=[f'<path d="M50 {Y(v)}H440" stroke="{GRID if v else SOFT}"/>',T(44,Y(v)+5,v,13,"end",SOFT)]
    for c,d,t,ty in((ORANGE,((2000,46),(2002,47),(2004,46),(2006,54),(2008,48),(2010,44),(2012,34),(2014,35),(2016,29),(2018,22),(2020,11),(2022,13),(2024,5)),"Coal",14),(BLUE,((2000,16),(2002,17),(2004,24),(2006,20),(2008,28),(2010,32),(2012,49),(2014,56),(2016,60),(2018,69),(2020,82),(2022,81),(2024,89)),"Renewable sources",-14)):
        p.append(f'<polyline points="{" ".join(f"{X(y):.0f},{Y(v):.0f}" for y,v in d)}" fill="none" stroke="{c}" stroke-width="4" stroke-linejoin="round"/>')
        for y,v in(d[0],d[-1]):p+=[f'<circle cx="{X(y):.0f}" cy="{Y(v):.0f}" r="5" fill="{c}"/>',T(X(y)+(4 if y<2010 else 6),Y(v)-11,f"{v:.0f}%",15,"start" if y<2010 else "middle",weight=600,extra=HALO)]
    p+=[T(X(2015),Y(82),"Renewable",15,"end",weight=700,extra=HALO),T(X(2017),Y(33),"Coal",15,weight=700,extra=HALO)]+[T(X(y),322,y,15,"middle",SOFT) for y in(2000,2008,2016,2024)]
    save("denmark-electricity.svg",336,p)
denmark()

# ---- Maps and spatial thinking (Human Geography Unit 1)
def tag(x,y,k):return f'<rect x="{x}" y="{y}" width="26" height="26" rx="5" fill="#fff" stroke="{GRID}"/>'+T(x+13,y+19,k,18,"middle",weight=700)
def maptypes():
    import random;R=random.Random(4);p=[T(20,30,"Four thematic maps of one area",19,weight=700)];sh=("#dbe9fb","#8dbcf0","#257de0","#0d3f7d")
    cells=[(0,0,70,60),(70,0,75,60),(145,0,65,60),(0,60,90,65),(90,60,55,65),(145,60,65,65),(0,125,70,55),(70,125,75,55),(145,125,65,55)];v=(0,1,3,1,2,3,0,0,1)
    for m,k in enumerate("ABCD"):
        ox,oy=20+230*(m%2),48+m//2*200;p.append(f'<clipPath id="mt{k}"><rect x="{ox}" y="{oy}" width="210" height="180"/></clipPath><g clip-path="url(#mt{k})"><rect x="{ox}" y="{oy}" width="210" height="180" fill="#fff"/>')
        if k=="D":
            for (x,y,w,h),c in zip(((40,40,20,18),(60,36,30,24),(90,14,84,62),(36,60,28,28),(66,62,40,40),(108,78,76,66),(48,92,16,14),(50,108,22,18),(76,110,30,26)),v):p.append(f'<rect x="{ox+x}" y="{oy+y}" width="{w}" height="{h}" fill="{ORANGE}" stroke="#fff" stroke-width="2"/>')
        else:
            for (x,y,w,h),c in zip(cells,v):p.append(f'<rect x="{ox+x}" y="{oy+y}" width="{w}" height="{h}" fill="{sh[c] if k=="A" else "#f4f1ea"}" stroke="{"#fff" if k=="A" else "#b5aea0"}" stroke-width="{2 if k=="A" else 1}"/>')
        if k=="B":
            for (x,y,w,h),c in zip(cells,v):
                for _ in range((2,6,12,26)[c]):p.append(f'<circle cx="{ox+x+R.uniform(5,w-5):.0f}" cy="{oy+y+R.uniform(5,h-5):.0f}" r="3" fill="{INK}"/>')
        if k=="C":
            for i,r in enumerate((26,54,86,124,166)):p.append(f'<ellipse cx="{ox+160}" cy="{oy+66}" rx="{r}" ry="{r*.8:.0f}" fill="none" stroke="{ORANGE}" stroke-width="2.5"/>'+T(ox+160-r,oy+71,50-i*10,14,"middle",weight=700,extra=HALO))
        p.append(f'</g><rect x="{ox}" y="{oy}" width="210" height="180" fill="none" stroke="{EDGE}"/>'+tag(ox+4,oy+4,k))
    save("map-types.svg",440,p)
maptypes()
def patterns1():
    import random;R=random.Random(9);p=[T(20,30,"Where the stores are in three towns",19,weight=700),T(20,54,"Each dot is one store",15,fill=SOFT)]
    P=([(60+R.gauss(0,11),105+R.gauss(0,13)) for _ in range(16)],[(18+i%4*33+R.uniform(-6,6),22+i//4*42+R.uniform(-7,7)) for i in range(16)],[(12+i*7.4,150-i*7.6+R.uniform(-3,3)) for i in range(16)])
    for m,k in enumerate("ABC"):
        x0=20+m*150;p.append(f'<rect x="{x0}" y="70" width="140" height="180" fill="#f1efe8" stroke="{EDGE}"/>')
        if k=="C":p.append(f'<path d="M{x0} 228V244L{x0+140} 100V84z" fill="#fff"/>')
        p+=[f'<circle cx="{x0+x+(8 if k=="B" else 5):.0f}" cy="{74+y+(14 if k!="C" else 8):.0f}" r="5" fill="{BLUE}"/>' for x,y in P[m]]+[tag(x0+4,74,k)]
    save("store-patterns.svg",264,p)
patterns1()
def contour():
    p=[T(20,30,"Elevation map of a hill",19,weight=700),T(20,54,"Lines join places of equal height, in feet",15,fill=SOFT),'<rect x="20" y="70" width="440" height="250" fill="#e4ecd6"/>']
    for i,(l,r,h) in enumerate(((60,430,112),(76,372,92),(92,312,72),(108,254,50),(124,196,28))):
        cx=(l+r)/2;p.append(f'<ellipse cx="{cx}" cy="195" rx="{(r-l)/2}" ry="{h}" fill="{("#d9e3c2","#d6d9ae","#d9cd9d","#d0b98a","#bd9f73")[i]}" stroke="#7a5c3a" stroke-width="2"/>'+T(cx+20,195+h+4,500+i*100,13,"middle",weight=600,extra=HALO))
    p+=[f'<path d="M34 182L118 182M446 182L200 182" stroke="{INK}" stroke-width="3" stroke-dasharray="7 5"/>',f'<circle cx="160" cy="182" r="5" fill="{INK}"/>',T(160,172,"Top",14,"middle",weight=700,extra=HALO)]
    for x,k in((36,"A"),(444,"B")):p+=[f'<circle cx="{x}" cy="182" r="14" fill="{ORANGE}" stroke="#fff" stroke-width="2"/>',T(x,188,k,16,"middle",weight=700)]
    save("hill-elevation.svg",334,p)
contour()
def layers():
    c=46;p=[T(20,30,"Three map layers of one town",19,weight=700),T(20,54,"The squares in each layer show the same places",15,fill=SOFT)];F={(0,0),(1,0),(2,0),(0,1)};C={(1,0):3,(2,0):3,(1,1):1,(3,1):3,(3,2):3,(2,2):2,(0,3):1,(3,3):1,(0,1):2};B={(0,2),(1,2),(2,2),(3,2),(2,0),(2,1),(2,3)}
    for m,(t,k) in enumerate((("Flood zone","f"),("Children","c"),("Bus line","b"))):
        x0=20+m*152;y0=100;p.append(T(x0,90,t,16,weight=700))
        for j in range(4):
            p.append(T(x0-2 if 0 else x0+16+j*33+.5,y0+4*33+18,"ABCD"[j],14,"middle",SOFT))
            for i in range(4):
                x,y=x0+j*33,y0+i*33;q=(j,i);col="#f4f1ea"
                if k=="f" and q in F:col="#7fb4de"
                p.append(f'<rect x="{x}" y="{y}" width="33" height="33" fill="{col}" stroke="#b5aea0"/>')
                if k=="c":p+=[f'<circle cx="{x+9+7.5*n}" cy="{y+17}" r="3.4" fill="{ORANGE}"/>' for n in range(C.get(q,0))]
        if k=="b":p.append(f'<path d="M{x0} {y0+82}h132M{x0+82} {y0}v132" stroke="{INK}" stroke-width="5"/>')
        for i in range(4):p.append(T(x0-5,y0+21+i*33,i+1,13,"end",SOFT)) if m else p.append(T(x0-5,y0+21+i*33,i+1,13,"end",SOFT))
    p+=[f'<rect x="20" y="266" width="14" height="14" fill="#7fb4de"/>',T(42,278,"Floods often",14),f'<circle cx="150" cy="273" r="4" fill="{ORANGE}"/>',T(161,278,"100 children",14),f'<path d="M272 273h26" stroke="{INK}" stroke-width="5"/>',T(306,278,"Bus line",14)]
    save("map-layers.svg",294,p)
layers()
def decay():
    d=((1,410),(2,260),(4,140),(6,80),(8,45),(10,25));X=lambda v:66+v*37;Y=lambda v:290-v*.5;p=[T(20,30,"Who shops at one store?",19,weight=700),T(20,54,"Shoppers each day, by how far away they live",15,fill=SOFT)]
    for v in(0,100,200,300,400):p+=[f'<path d="M58 {Y(v)}H452" stroke="{GRID if v else SOFT}"/>',T(50,Y(v)+5,v,13,"end",SOFT)]
    p.append(f'<polyline points="{" ".join(f"{X(a):.0f},{Y(b):.0f}" for a,b in d)}" fill="none" stroke="{BLUE}" stroke-width="4" stroke-linejoin="round"/>')
    for a,b in d:p+=[f'<circle cx="{X(a):.0f}" cy="{Y(b):.0f}" r="5.5" fill="{BLUE}" stroke="#fff" stroke-width="1.5"/>',T(X(a)+6,Y(b)-11,b,15,weight=600),T(X(a),312,a,15,"middle",SOFT)]
    save("store-distance.svg",350,p+[T(255,336,"Miles from the store",15,"middle",SOFT)])
decay()
columns("atlantic-crossing.svg","Crossing the Atlantic Ocean","Days between Britain and New York on fast ships and planes",[("1838",15.5),("1907",4.5),("1952",3.5),("1958",.3)],lambda v:"7 hours" if v<1 else f"{v:g} days")
def scales():
    G=((82,74,51),(66,95,38),(41,58,35));sh=lambda v:"#dbe9fb" if v<45 else "#8dbcf0" if v<62 else "#257de0" if v<80 else "#0d3f7d";p=[T(20,30,"Average income in one state",19,weight=700),T(20,54,"Thousands of dollars for each household",15,fill=SOFT)]
    for m in(0,1):
        x0=20+m*232;p.append(T(x0,84,("Map A: whole state","Map B: by county")[m],15,weight=700))
        for i in range(3):
            for j in range(3):v=G[i][j] if m else 60;x,y=x0+j*70,96+i*56;p.append(f'<rect x="{x}" y="{y}" width="70" height="56" fill="{sh(v)}" stroke="{"#fff" if m else sh(v)}" stroke-width="1.5"/>'+(T(x+35,y+34,f"${v}",16,"middle","#fff" if v>61 else INK,600) if m else ""))
        if not m:p.append(T(x0+105,186,"$60",24,"middle",weight=700))
    save("income-scales.svg",282,p)
scales()
def regions():
    p=[T(20,30,"Three kinds of regions",19,weight=700)];L=(("A","Every county where most","people speak Spanish at home"),("B","Homes that get one","city’s newspaper"),("C","Where four people say","that “the South” begins"))
    for m,(k,a,b) in enumerate(L):
        y=48+m*142;p.append(f'<rect x="20" y="{y}" width="210" height="130" fill="#f1efe8" stroke="{EDGE}"/>')
        if k=="A":
            for i in range(3):
                for j in range(5):p.append(f'<rect x="{20+j*42}" y="{y+i*43.3:.0f}" width="42" height="43.3" fill="{BLUE if (j,i) in {(0,1),(1,1),(0,2),(1,2),(2,2),(3,2),(2,1)} else "#f1efe8"}" stroke="#b5aea0"/>')
        if k=="B":
            for i in range(12):q=i*math.pi/6;r=(50,38)[i%2];X,Y=125+r*1.5*math.cos(q),y+65+r*math.sin(q);p+=[f'<path d="M125 {y+65}L{X:.0f} {Y:.0f}" stroke="{ORANGE}" stroke-width="2.5"/>',house(X,Y,.8)]
            p.append(f'<rect x="113" y="{y+53}" width="24" height="24" rx="4" fill="{INK}"/>')
        if k=="C":
            for i,c in enumerate((BLUE,ORANGE,"#4c7a3d","#8a4fbf")):h=(34,56,76,48)[i];p.append(f'<path d="M20 {y+h}Q{80+i*18} {y+h+(24,-20,16,-6)[i]} 125 {y+h-6}T230 {y+h+(10,-14,-26,30)[i]}" fill="none" stroke="{c}" stroke-width="4" stroke-dasharray="{(0,"9 6","3 5","14 5")[i]}"/>')
            p.append(T(125,y+120,"South",14,"middle",SOFT))
        p+=[tag(24,y+4,k),T(246,y+58,a,15),T(246,y+80,b,15)]
    save("region-types.svg",482,p)
regions()
def town():
    X=lambda v:60+v*60;Y=lambda v:70+v*55;p=[T(20,30,"Map of a small town",19,weight=700),'<rect x="20" y="48" width="440" height="262" fill="#e9eedd"/><path d="'+"".join(f"M{X(i)} 48v262" for i in range(7))+"".join(f"M20 {Y(i)}h440" for i in range(5))+'" stroke="#fff" stroke-width="12"/>']
    for x,y,t,c in((1,1,"Library",BLUE),(1,3,"School",ORANGE),(5,1,"Park","#4c7a3d"),(4,3,"Station",INK)):p+=[f'<circle cx="{X(x)}" cy="{Y(y)}" r="12" fill="{c}" stroke="#fff" stroke-width="3"/>',T(X(x)+18,Y(y)+6,t,16,weight=700,extra=HALO)]
    p+=[f'<path d="M430 104V66m-9 12l9-14 9 14" fill="none" stroke="{INK}" stroke-width="3"/>',T(430,122,"N",16,"middle",weight=700,extra=HALO),f'<path d="M60 330v10h120v-10M120 340v-7" fill="none" stroke="{INK}" stroke-width="2.5"/>',T(60,358,"0",14,"middle"),T(120,358,"1",14,"middle"),T(180,358,"2 miles",14,"middle")]
    save("town-map.svg",370,p)
town()

# ---- Population and migration (Human Geography Unit 2)
def lines2(name,title,sub,series,xs,ys,xl,yl,fy=str,note=None,h=350):  # series: (color, label, points, dash); xs, ys: the range; xl, yl: grid labels
    t=74+24*len(series);b=h-(58 if note else 34);X=lambda v:58+(v-xs[0])*(W-88)/(xs[1]-xs[0]);Y=lambda v:b-(v-ys[0])*(b-t-8)/(ys[1]-ys[0]);p=[T(20,30,title,19,weight=700),T(20,54,sub,15,fill=SOFT)]
    for v in yl:p+=[f'<path d="M58 {Y(v):.1f}H{W-20}" stroke="{SOFT if v==ys[0] else GRID}"/>',T(50,Y(v)+5,fy(v),13,"end",SOFT)]
    for v in xl:p.append(T(X(v),b+20,v,14,"middle",SOFT))
    for i,(c,l,q,d) in enumerate(series):p+=[f'<path d="M20 {77+24*i}h22" stroke="{c}" stroke-width="4"{d and chr(32)+"stroke-dasharray="+chr(34)+"6 4"+chr(34)}/>',T(50,82+24*i,l,15),f'<polyline points="{" ".join(f"{X(a):.1f},{Y(v):.1f}" for a,v in q)}" fill="none" stroke="{c}" stroke-width="3.5" stroke-linejoin="round"{d and chr(32)+"stroke-dasharray="+chr(34)+"6 4"+chr(34)}/>']+[f'<circle cx="{X(a):.1f}" cy="{Y(v):.1f}" r="4" fill="{c}"/>' for a,v in q if not d]
    if note:p.append(T(20,h-12,note,13,fill=SOFT))
    save(name,h,p)
lines2("mexico-births-deaths.svg","Births and deaths in Mexico","For every 1,000 people, each year",((BLUE,"Births",((1950,49.2),(1960,46.9),(1970,44.5),(1980,35),(1990,29.4),(2000,24.2),(2010,20.3),(2023,15.7)),""),(ORANGE,"Deaths",((1950,21.6),(1960,14),(1970,10),(1980,6.9),(1990,6.2),(2000,5.5),(2010,5.7),(2023,6.2)),"")),(1950,2023),(0,50),(1950,1970,1990,2010),(0,10,20,30,40,50))
lines2("fertility-china-korea.svg","Children per woman","Average number a woman is expected to have",((BLUE,"China",((1970,6.08),(1975,3.57),(1980,2.74),(1985,2.63),(1990,2.51),(1995,1.59),(2000,1.63),(2010,1.69),(2015,1.67),(2023,1)),""),(ORANGE,"South Korea",((1970,4.46),(1975,3.31),(1980,2.73),(1985,1.71),(1990,1.6),(1995,1.65),(2000,1.47),(2010,1.23),(2015,1.2),(2023,.72)),"")),(1970,2023),(0,6),(1970,1980,1990,2000,2010,2020),(0,1,2,3,4,5,6),note="China limited most families to one child from about 1980 to 2015.")
lines2("malthus-model.svg","What Malthus expected","Amount compared with the start",((ORANGE,"People",((0,1),(25,2),(50,4),(75,8),(100,16)),""),(BLUE,"Food",((0,1),(25,2),(50,3),(75,4),(100,5)),"")),(0,100),(0,16),(0,25,50,75,100),(0,4,8,12,16),note="Years from the start")
lines2("valley-water.svg","People and water in one valley","Thousands of people",((BLUE,"People living in the valley",((1980,20),(1990,28),(2000,40),(2010,56),(2020,75)),""),(ORANGE,"People the water supply can support",((1980,50),(2020,50)),"dash")),(1980,2020),(0,80),(1980,1990,2000,2010,2020),(0,20,40,60,80),note="The valley is made up.")
table("density-two-ways.svg","People per square kilometer, 2022",("Country","Of all|land","Of|farmland"),(("Egypt","113","3,630"),("Japan","343","3,080"),("Netherlands","526","1,760"),("United States","37","220")),(32,255,390),"Farmland here means land used for crops. Numbers are rounded.")
table("two-counties.svg","Two counties in one state",("","County A","County B"),(("People per square mile","4","900"),("Miles to a hospital","71","3"),("Bus lines","0","14"),("People per doctor","3,900","410")),(32,285,395),"The counties are made up.")
table("causes-of-death.svg","Leading causes of death in the US",("Rank","1900","2023"),(("1","Pneumonia and flu","Heart disease"),("2","Tuberculosis","Cancer"),("3","Diarrhea","Accidents")),(32,195,370))
table("girls-school-births.svg","Girls in school and family size, 2023",("Country","Girls enrolled in|secondary school","Children|per woman"),(("Chad","19%","6.1"),("Mali","37%","5.6"),("Bangladesh","72%","2.2"),("South Korea","96%","0.7")),(32,240,395))
columns("japan-workers.svg","Fewer workers for each older person in Japan","People aged 15 to 64 for each person 65 or older",[("1950",12.2),("1970",9.8),("1990",5.6),("2010",2.7),("2023",2.0)],lambda v:f"{v:.1f}")
columns("grain-per-person.svg","Grain grown for each person in the world","Kilograms each year",[("1961",242),("1980",304),("2000",333),("2022",381)])
rows("remittances-2023.svg","Money sent home by migrants, 2023","As a share of the whole economy (GDP)",[("Tajikistan",37.8),("Nepal",26.2),("Honduras",26.1),("Philippines",8.9),("Mexico",3.7),("United States",.03)],40)
grouped("displaced-2025.svg","People forced from their homes, end of 2025","Millions of people, by where they came from",[("Sudan",9.1,2.8),("Syria",5.5,4.9),("Ukraine",3.7,5.2)],((BLUE,"Still in their country"),(ORANGE,"In another country")),None,9.1,"{:.1f}")
def pyramids():
    A={"NER":((9,8.7),(7.9,7.6),(6.9,6.6),(5.8,5.6),(4.7,4.5),(3.7,3.5),(2.9,2.7),(2.3,2.2),(1.9,1.8),(1.6,1.5),(1.2,1.2),(1,1),(.8,.8),(.6,.6),(.4,.4),(.2,.2),(.1,.1)),"JPN":((1.7,1.6),(2,1.9),(2.2,2.1),(2.3,2.2),(2.5,2.4),(2.5,2.4),(2.5,2.4),(2.8,2.7),(3.1,3),(3.7,3.6),(4,3.9),(3.4,3.3),(3.1,3),(2.9,3),(3.3,3.6),(2.9,3.5),(3.9,6.6)),
      "ARE":((2.7,2.6),(2.9,2.8),(2.7,2.6),(2.5,2.2),(5,3.3),(9,4.1),(10.6,4.4),(9.2,4.4),(6.8,3.2),(4.8,2),(3.4,1.5),(2.3,1.3),(1.2,.7),(.5,.3),(.3,.2),(.1,.1),(.1,.1))}
    ages=[f"{a}–{a+4}" for a in range(0,80,5)]+["80+"]
    def draw(k,x0,w,m,y0,rh):  # one pyramid between x0 and x0+w; m: the widest bar in percent
        c=x0+w/2;g=24;s=(w/2-g)/m;p=[]
        for i,(a,b) in enumerate(A[k]):
            y=y0+(16-i)*rh;p+=[f'<rect x="{c-g-a*s:.1f}" y="{y}" width="{a*s:.1f}" height="{rh-2}" fill="{BLUE}"/>',f'<rect x="{c+g}" y="{y}" width="{b*s:.1f}" height="{rh-2}" fill="{ORANGE}"/>',T(c,y+rh-5,ages[i],12,"middle",SOFT)]
        return p
    key=lambda y:[f'<rect x="20" y="{y}" width="14" height="14" rx="3" fill="{BLUE}"/>',T(42,y+12,"Males",15),f'<rect x="110" y="{y}" width="14" height="14" rx="3" fill="{ORANGE}"/>',T(132,y+12,"Females",15)]
    save("pyramids-niger-japan.svg",416,[T(20,30,"Age and sex in two countries, 2023",19,weight=700),T(20,54,"Longer bars mean a larger share of the people",15,fill=SOFT)]+key(68)+[T(126,112,"Niger",17,"middle",weight=700),T(354,112,"Japan",17,"middle",weight=700)]+draw("NER",20,212,9,122,17)+draw("JPN",248,212,9,122,17))
    save("pyramid-emirates.svg",400,[T(20,30,"The United Arab Emirates, 2023",19,weight=700),T(20,54,"Share of the people, by age and sex",15,fill=SOFT)]+key(68)+draw("ARE",20,440,10.6,94,17.5))
pyramids()
def dtm():
    X=lambda v:20+v*88;Y=lambda v:320-v*4.6;c=lambda q:"M"+" ".join(("C" if i%3==1 else "")+f"{X(a):.0f} {Y(b):.0f}" for i,(a,b) in enumerate(q));p=[T(20,30,"The demographic transition model",19,weight=700)]
    for i in range(5):p+=[f'<rect x="{X(i):.0f}" y="96" width="88" height="224" fill="{("#f1f5fa","#e2ebf6")[i%2]}"/>',T(X(i+.5),116,f"Stage {i+1}",15,"middle",weight=600)]
    p.append(f'<path d="{c(((0,6),(1,6),(1.4,8),(2,19),(2.5,28),(3.1,37),(4,38),(4.4,38.5),(4.8,37),(5,35)))}" fill="none" stroke="#2c8a57" stroke-width="3.5" stroke-dasharray="7 5"/>')
    p.append(f'<path d="{c(((0,40),(1,40),(1.6,41),(2,39),(2.5,34),(2.6,14),(3.2,12),(4,11),(4.4,9),(5,8)))}" fill="none" stroke="{BLUE}" stroke-width="3.5"/>')
    p.append(f'<path d="{c(((0,38.5),(.9,38.5),(1.1,37),(1.4,24),(1.7,14),(2.2,12),(3,10.5),(3.6,9.5),(4.4,10),(5,13)))}" fill="none" stroke="{ORANGE}" stroke-width="3.5"/>')
    x=20
    for col,t,d in((BLUE,"Birth rate",""),(ORANGE,"Death rate",""),("#2c8a57","Total population",' stroke-dasharray="7 5"')):p+=[f'<path d="M{x} 66h24" stroke="{col}" stroke-width="4"{d}/>',T(x+31,71,t,15)];x+=136
    save("demographic-transition.svg",334,p+[f'<path d="M20 96V320H460" fill="none" stroke="{SOFT}"/>'])
dtm()
def route():
    p=[T(20,30,"One family’s move",19,weight=700),T(20,54,"They leave the farm and hope to reach the city",15,fill=SOFT),'<rect x="20" y="70" width="440" height="236" fill="#e8eeda"/>',f'<path d="M196 70C178 130 216 180 190 306" fill="none" stroke="#9cc3e6" stroke-width="22"/>',f'<path d="M70 232C130 232 150 190 196 176S280 190 316 214" fill="none" stroke="{INK}" stroke-width="4"/>',f'<path d="M316 214C360 226 372 150 408 124" fill="none" stroke="{INK}" stroke-width="4" stroke-dasharray="3 8" stroke-linecap="round"/>']
    p+=[house(70,214,1.4)]+[house(x,y,1.1) for x,y in((300,196),(318,192),(336,198))]+[f'<rect x="{x}" y="{118-h}" width="13" height="{h}" fill="#5b6675"/>' for x,h in((388,26),(403,40),(418,32),(433,20))]
    for n,x,y,l in((1,70,250,("Three years","of drought")),(2,196,176,("Bridge washed out","for six months")),(3,316,236,("New factory","is hiring")),(4,410,140,("Good schools","and an aunt"))):p+=[f'<circle cx="{x}" cy="{y}" r="13" fill="{ORANGE}" stroke="#fff" stroke-width="2"/>',T(x,y+5.5,n,16,"middle",weight=700)]+[T(x if n!=2 else x-6,y+(30 if n!=2 else -40)+18*i,t,14,"middle",weight=600,extra=HALO) for i,t in enumerate(l)]
    save("family-move.svg",344,p+[f'<path d="M20 326h26" stroke="{INK}" stroke-width="4"/>',T(54,331,"Where they went",14),f'<path d="M190 326h26" stroke="{INK}" stroke-width="4" stroke-dasharray="3 8" stroke-linecap="round"/>',T(224,331,"The rest of their plan",14)])
route()

# ---- Culture (Human Geography Unit 3)
rows("french-in-canada.svg","French in five Canadian provinces","Share whose first official language is French, 2021",[("Quebec",82),("New Brunswick",30),("Ontario",3),("Alberta",2),("British Columbia",1)],100)
columns("welsh-speakers.svg","People in Wales who can speak Welsh","Percent of people aged 3 and older",[("1901",49.9),("1931",36.8),("1961",26),("1981",19),("2021",17.8)],lambda v:f"{v:.0f}%")
columns("other-languages-at-home.svg","A language other than English at home","Percent of people in the US aged 5 and older",[("1980",11),("1990",13.8),("2000",17.9),("2019",21.6)],lambda v:f"{v:.0f}%")
columns("internet-users-world.svg","People in the world who use the internet","Percent of the population",[("2005",15.7),("2010",28.6),("2015",40),("2020",60.3),("2023",70.2)],lambda v:f"{v:.0f}%")
columns("women-in-labor-force.svg","US women who work or are looking for work","Percent of women aged 16 and older",[("1950",33.9),("1975",46.3),("2000",59.9),("2023",57.3)],lambda v:f"{v:.0f}%")
columns("religion-countries.svg","How many countries hold half the followers?","The fewest countries that are home to half of each group, 2020",[("Hindus",1),("Jews",2),("Buddhists",3),("Muslims",6),("Christians",12)])
columns("family-language.svg","One immigrant group in a new country","Percent who speak their first language at home",[("Grandparents",94),("Parents",58),("Children",21),("Grandchildren",4)],lambda v:f"{v}%",h=310)
def diffusion():
    p=[T(20,30,"Four ways that an idea can spread",19,weight=700)];dot=lambda x,y,r,c:f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="{c}"/>';ln=lambda a,b,c,d,w=2:f'<path d="M{a:.0f} {b:.0f}L{c:.0f} {d:.0f}" stroke="{SOFT}" stroke-width="{w}"/>';G="#c9c2b4"
    for m,k in enumerate("ABCD"):x,y=20+230*(m%2),46+190*(m//2);p+=[f'<rect x="{x}" y="{y}" width="210" height="180" fill="#f7f5ef" stroke="{EDGE}"/>',tag(x+4,y+4,k)]
    c=(125,136);ring=[(c[0]+r*math.cos(math.radians(a)),c[1]+r*.82*math.sin(math.radians(a))) for r,n,o in((40,6,15),(82,12,0)) for a in range(o,360+o,360//n) if not(r==82 and a==210)]
    p+=[ln(*c,*q) for q in ring[:6]]+[ln(*min(ring[:6],key=lambda z:math.dist(z,q)),*q) for q in ring[6:]]+[dot(*c,11,ORANGE)]+[dot(*q,7,ORANGE) for q in ring]
    a=(355,76);b=[(300,132),(410,132)];d=[(268,196),(300,196),(332,196),(378,196),(410,196),(442,196)];p+=[ln(*a,*q) for q in b]+[ln(*b[i//3],*q) for i,q in enumerate(d)]+[dot(*a,20,ORANGE)]+[dot(*q,13,ORANGE) for q in b]+[dot(*q,7,ORANGE) for q in d]
    for x in(66,184):p.append(f'<ellipse cx="{x}" cy="332" rx="42" ry="58" fill="#e6e0d2"/>')
    for x,y in((52,304),(80,312),(50,338),(78,350),(62,370)):p.append(dot(x,y,7,G));
    for x,y in((174,308),(198,326),(176,348)):p.append(dot(x,y,7,ORANGE))
    p+=[f'<path d="M112 330h20" stroke="{INK}" stroke-width="4"/>',f'<path d="M130 321l14 9-14 9z" fill="{INK}"/>']
    q=((282,330),(355,330),(428,330));p+=[f'<path d="M{u+22} 330h22" stroke="{INK}" stroke-width="4"/><path d="M{u+42} 321l12 9-12 9z" fill="{INK}"/>' for u,_ in q[:2]]+[dot(282,330,19,ORANGE),f'<rect x="336" y="311" width="38" height="38" rx="4" fill="{ORANGE}"/>',f'<path d="M428 308l22 40h-44z" fill="{ORANGE}"/>']
    p+=[dot(29,434,7,ORANGE),T(44,439,"Uses the idea",14),dot(161,434,7,G),T(176,439,"Does not use it",14),T(300,439,"New shape: idea changed",14)]
    save("diffusion-types.svg",452,p)
diffusion()
def homes():
    p=[T(20,30,"Traditional homes in three places",19,weight=700)]
    for i,(k,sky,gr) in enumerate((("A","#fbe9c6","#e3c58c"),("B","#d9e6f2","#eaf0f6"),("C","#dcefe6","#7fb4de"))):
        x=20+150*i;p+=[f'<rect x="{x}" y="46" width="140" height="190" fill="{sky}"/>',f'<rect x="{x}" y="{186 if k!="C" else 196}" width="140" height="{50 if k!="C" else 40}" fill="{gr}"/>',tag(x+4,50,k)]
    p+=['<circle cx="134" cy="74" r="13" fill="#f2a93b"/><rect x="42" y="136" width="98" height="58" fill="#c88a55"/><rect x="58" y="110" width="60" height="28" fill="#b97a47"/><rect x="82" y="162" width="17" height="32" fill="#5a3a22"/><rect x="54" y="152" width="9" height="10" fill="#5a3a22"/><rect x="118" y="152" width="9" height="10" fill="#5a3a22"/><path d="M46 142h-9M62 142v0M136 142h9" stroke="#5a3a22" stroke-width="3"/>']
    p+=['<rect x="200" y="152" width="80" height="44" fill="#8a5a36"/><path d="M184 158L240 72L296 158z" fill="#6e4527"/><path d="M190 149L240 72L290 149L280 149L240 90L200 149z" fill="#fff"/><rect x="232" y="164" width="17" height="32" fill="#3f2715"/>']+[f'<circle cx="{x}" cy="{y}" r="2.6" fill="#fff"/>' for x,y in((196,96),(212,72),(276,84),(292,112),(182,128),(262,62),(300,140))]
    p+=['<path d="M346 158v52M368 158v52M412 158v52M434 158v52" stroke="#6e4527" stroke-width="5"/><rect x="340" y="116" width="100" height="44" fill="#a8743f"/><path d="M328 120L352 84H428L452 120z" fill="#c8a24e"/><rect x="382" y="128" width="16" height="32" fill="#4a2f18"/><path d="M390 160v48M400 160v48M390 172h10M390 184h10M390 196h10" stroke="#4a2f18" stroke-width="2.5"/><path d="M324 214q8-6 16 0t16 0M414 224q8-6 16 0t16 0" fill="none" stroke="#fff" stroke-width="2"/>']
    for i,L in enumerate((("Hot, dry land","Thick mud walls"),("Cold, snowy land","Steep wood roof"),("Rainy river land","Raised on posts"))):p+=[T(90+150*i,258+20*j,t,14,"middle",INK if j else SOFT,600 if j else 400) for j,t in enumerate(L)]
    save("traditional-homes.svg",292,p)
homes()
def square():
    p=[T(20,30,"One city square, built by three groups",19,weight=700),'<rect x="20" y="46" width="440" height="230" fill="#dfeaf3"/><rect x="20" y="256" width="440" height="20" fill="#cbbf9f"/>','<path d="M36 256v-24h14v-20h14v-20h14v-20h44v20h14v20h14v20h14v24z" fill="#a89878" stroke="#7d6f55" stroke-width="1.5"/><path d="M88 256v-84h24v84" fill="#8f8062"/><path d="M88 240h24M88 224h24M88 208h24M88 192h24" stroke="#c9bb99" stroke-width="2"/>']
    p+=['<rect x="196" y="158" width="94" height="98" fill="#d8b98a"/><rect x="190" y="118" width="28" height="138" fill="#cda873"/><rect x="268" y="118" width="28" height="138" fill="#cda873"/><path d="M190 118a14 14 0 0 1 28 0zM268 118a14 14 0 0 1 28 0z" fill="#9c5b3a"/><path d="M204 104V82M197 90h14M282 104V82M275 90h14" stroke="#5a3a22" stroke-width="3"/><path d="M230 256v-34a13 13 0 0 1 26 0v34z" fill="#5a3a22"/><circle cx="243" cy="184" r="9" fill="#7a4a2a"/>']
    p+=['<rect x="344" y="66" width="76" height="190" fill="#5d86ad"/>']+[f'<rect x="{352+16*i}" y="{76+18*j}" width="11" height="11" fill="#cfe1f0"/>' for i in range(4) for j in range(9)]
    for x,a,b in((100,"Stone temple","about 1400"),(243,"Catholic church","1609"),(382,"Glass offices","1972")):p+=[T(x,298,a,15,"middle",weight=600),T(x,318,b,14,"middle",SOFT)]
    save("city-square-layers.svg",332,p)
square()
def shops():
    p=[T(20,30,"A street in a US city",19,weight=700),'<rect x="20" y="46" width="440" height="214" fill="#dfeaf3"/><rect x="20" y="236" width="440" height="24" fill="#b9b9b4"/>']
    for x,c,t,a in((30,"#c9563c","PANADERÍA","#f6d9a8"),(163,"#2f7d5b","FARMACIA","#e7efe2"),(296,"#7a4a9c","MÚSICA LATINA","#efe2f2")):
        p+=[f'<rect x="{x}" y="86" width="126" height="150" fill="{a}" stroke="#8a8273"/>',f'<rect x="{x}" y="98" width="126" height="32" fill="{c}"/>',T(x+63,120,t,15 if len(t)<12 else 14,"middle","#fff",700),f'<rect x="{x+12}" y="146" width="56" height="50" fill="#9fc0da" stroke="#fff" stroke-width="3"/>',f'<rect x="{x+80}" y="146" width="32" height="90" fill="#6b5744"/>']
    p+=['<path d="M438 236v-90" stroke="#666" stroke-width="4"/><path d="M430 118h16l11 11v16l-11 11h-16l-11-11v-16z" fill="#c62f2f" stroke="#fff" stroke-width="2"/>',T(438,141,"STOP",11,"middle","#fff",700)]
    save("street-signs.svg",274,p)
shops()

# ---- Political geography, second set (Human Geography Unit 4)
def governments():
    p=[T(20,30,"Who makes the decisions?",19,weight=700)]
    for m,(k,t) in enumerate((("A","Country A"),("B","Country B"))):
        x=20+230*m;c=x+105;p+=[f'<rect x="{x}" y="46" width="210" height="246" fill="#f7f5ef" stroke="{EDGE}"/>',T(c,70,t,16,"middle",weight=700),f'<rect x="{c-62}" y="84" width="124" height="46" rx="6" fill="{BLUE}"/>',T(c,112,"National capital",14,"middle","#fff",700)]
        for i in range(3):
            u=x+38+67*i;p+=[f'<path d="M{c+(i-1)*36} 130L{u} 196" stroke="{INK}" stroke-width="3"/>',f'<path d="M{u} 200l{-7 if i<2 else -9} -11l{12 if i!=1 else 14} {0 if i==1 else (-3 if i==2 else 3)}z" fill="{INK}"/>' if k=="A" else "",f'<rect x="{u-30}" y="200" width="60" height="42" rx="6" fill="{ORANGE if k=="B" else "#d8d2c4"}"/>',T(u,226,"Region",13,"middle",weight=700)]
        for i,l in enumerate((("Carries out orders","from the capital") if k=="A" else ("Makes its own laws on","schools and police"))):p.append(T(c,264+17*i,l,14,"middle",weight=600))
    save("two-governments.svg",306,p)
governments()
def overlap():
    p=[T(20,30,"Two coasts, 300 nautical miles apart",19,weight=700),T(20,54,"Each country claims 200 nautical miles of sea",15,fill=SOFT),'<rect x="20" y="70" width="440" height="190" fill="#eef6fa"/>'];f=lambda v:80+v*320/300
    p+=[f'<rect x="{f(0)}" y="70" width="{f(200)-f(0):.0f}" height="190" fill="{BLUE}" opacity=".32"/>',f'<rect x="{f(100):.0f}" y="70" width="{f(300)-f(100):.0f}" height="190" fill="{ORANGE}" opacity=".32"/>','<path d="M20 70h60v190H20zM400 70h60v190h-60z" fill="#d8c79e"/>']
    p+=[T(50,170,"East",15,"middle",weight=700) if 0 else T(50,170,"P",22,"middle",weight=700),T(430,170,"Q",22,"middle",weight=700),f'<circle cx="240" cy="150" r="13" fill="{INK}"/>',T(240,155.5,"1",16,"middle","#fff",700),T(240,186,"Natural gas",14,"middle",weight=600),T(240,204,"field",14,"middle",weight=600)]
    for v in(0,100,200,300):p+=[f'<path d="M{f(v):.0f} 260v8" stroke="{INK}" stroke-width="2"/>',T(f(v),286,v,14,"middle",SOFT)]
    save("overlapping-sea-claims.svg",300,p)
overlap()
grouped("oil-choke-points.svg","Oil shipped along three sea routes","Millions of barrels each day",[("Strait of Malacca, in Southeast Asia",23.7,23.2),("Bab el-Mandeb, into the Red Sea",8.6,4.2),("Cape of Good Hope, around Africa",6,9.1)],((BLUE,"2023"),(ORANGE,"Early 2025")),None,23.7,"{:.1f}")
rows("catalonia-share.svg","Catalonia’s share of Spain","Percent of the total for the country",[("People, 2024",16.5),("Economy, 2024",19),("Exports, 2025",26)],30)
table("uneven-country.svg","Two regions of one country",("","Capital|region","Northern|region"),(("Homes with power","96%","22%"),("Roads that are paved","81%","9%"),("Doctors per 10,000","24","2"),("Seats in the cabinet","17 of 20","0 of 20")),(32,285,395),"The country is made up.")
table("district-populations.svg","Three voting districts in one state",("District","2010|census","2020|census"),(("1","710,000","905,000"),("2","710,000","698,000"),("3","710,000","584,000")),(32,245,385),"The state is made up.")
table("belgium-regions.svg","The three regions of Belgium",("Region","Share of|people","Official|language"),(("Flanders","58%","Dutch"),("Wallonia","31%","French"),("Brussels","11%","Dutch and French")),(32,220,370),"A small area in Wallonia also uses German.")

# ---- Maps
feats=[(f["properties"],shape(f["geometry"]).buffer(0)) for f in json.load(open(sys.argv[1]))["features"]]
# Natural Earth draws Crimea with Russia. Most countries, the US included, count it as Ukraine's.
crimea=box(32.2,44.2,36.68,46.2);ru=next(i for i,(p,_) in enumerate(feats) if p["ADM0_A3"]=="RUS");ua=next(i for i,(p,_) in enumerate(feats) if p["ADM0_A3"]=="UKR")
piece=feats[ru][1].intersection(crimea);feats[ru]=(feats[ru][0],feats[ru][1].difference(crimea));feats[ua]=(feats[ua][0],feats[ua][1].union(piece.buffer(.02)))
def lcc(lon0,lat0,a,b):
    r=math.radians;F=lambda t:math.tan(math.pi/4+r(t)/2);n=math.log(math.cos(r(a))/math.cos(r(b)))/math.log(F(b)/F(a));k=math.cos(r(a))*F(a)**n/n;q=k/F(lat0)**n
    return lambda x,y:(k/F(y)**n*math.sin(n*r((x-lon0+540)%360-180)),q-k/F(y)**n*math.cos(n*r((x-lon0+540)%360-180)))
def flat(lat):c=math.cos(math.radians(lat));return lambda x,y:(x*c,y)
def geomap(name,title,sub,clip,proj,view,on=(),labels=(),marks=(),fill=BLUE,legend=None,tol=.6,room=0):
    # view: lon/lat corners used to set the scale
    g=lambda G:transform(lambda xs,ys,zs=None:tuple(zip(*[proj(x,y) for x,y in zip(xs,ys)])) if hasattr(xs,"__iter__") else proj(xs,ys),G)
    pts=[proj(*q) for q in view];x0,x1=min(p[0] for p in pts),max(p[0] for p in pts);y0,y1=min(p[1] for p in pts),max(p[1] for p in pts);s=W/(x1-x0);top=68 if sub else 44;H=(y1-y0)*s
    X=lambda x,y:((x-x0)*s,top+(y1-y)*s);frame=box(0,top,W,top+H);out=[f'<rect y="{top}" width="{W}" height="{H:.0f}" fill="{SEA}"/>']
    for hot in(0,1):
        d=""
        for p,G in feats:
            if (p["ADM0_A3"] in on)!=bool(hot):continue
            G=G.intersection(box(*clip)).segmentize(1)
            if G.is_empty:continue
            G=transform(lambda x,y:X(x,y),g(G)).simplify(tol).buffer(0).intersection(frame)
            for q in getattr(G,"geoms",[G]):
                if q.geom_type!="Polygon" or q.area<1.5:continue
                for ring in[q.exterior,*q.interiors]:d+="M"+"L".join(f"{a:.1f} {b:.1f}" for a,b in list(ring.coords)[:-1])+"z"
        out.append(f'<path d="{d}" fill="{fill if hot else LAND}" stroke="{"#fff" if hot else EDGE}" stroke-width="{1.2 if hot else .8}" stroke-linejoin="round"/>')
    out+=[T(20,30,title,19,weight=700)]+([T(20,54,sub,15,fill=SOFT)] if sub else [])
    for lon,lat,t,*o in labels:
        a,b=X(*proj(lon,lat));out.append(T(a,b,t,o[0] if o else 14,"middle",weight=600,extra=HALO))
    for m in marks:out.append(m(lambda lon,lat:X(*proj(lon,lat))))
    h=top+H
    if legend:out+=[f'<rect x="20" y="{h+12:.0f}" width="14" height="14" rx="3" fill="{fill}"/>',T(42,h+24,legend,15)];h+=36
    save(name,round(h+room),out)
geomap("africa-borders.svg","Countries of northern Africa today","",(-25,-2,55,40),flat(18),[(-19,2),(42,38)],labels=[(2.6,27.5,"Algeria"),(18,26.5,"Libya"),(29.6,26.5,"Egypt"),(-3.5,18.5,"Mali"),(9.5,17,"Niger"),(18.6,15.5,"Chad"),(30,15.5,"Sudan")])
def crops(P):
    out=[]
    for (a,b),(c,d),k,t,ty in(((-78,14),(-4,41),-70,"Arrow 1",-46),((2,20),(-62,-8),62,"Arrow 2",40)):
        x,y=P(a,b);X,Y=P(c,d);mx,my=(x+X)/2,(y+Y)/2+k;q=math.atan2(Y-my,X-mx);tip=lambda r,e:f"{X-r*math.cos(q+e):.0f} {Y-r*math.sin(q+e):.0f}"
        out.append(f'<path d="M{x:.0f} {y:.0f}Q{mx:.0f} {my:.0f} {X-8*math.cos(q):.0f} {Y-8*math.sin(q):.0f}" fill="none" stroke="{ORANGE}" stroke-width="7"/><path d="M{X:.0f} {Y:.0f}L{tip(24,.5)}L{tip(24,-.5)}z" fill="{ORANGE}"/>'+T(mx,(y+Y)/2+ty,t,17,"middle",weight=700,extra=HALO))
    return "".join(out)
def hearths(P):
    return "".join(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="13" fill="{ORANGE}" stroke="#fff" stroke-width="2"/>'+T(x,y+6,i+1,16,"middle",weight=700) for i,(x,y) in enumerate(P(*q) for q in((-97,18.5),(41,35.5),(71,28),(104,18))))
geomap("crop-exchange.svg","Crops and animals crossing the Atlantic","After 1492",(-130,-40,60,66),flat(15),[(-118,-36),(48,60)],marks=[crops])
geomap("farming-hearths.svg","Four places where farming began early","",(-130,-40,155,66),flat(10),[(-122,-34),(150,60)],marks=[hearths])
geomap("olive-oil.svg","Top producers of olive oil, 2022","",(-20,20,50,56),flat(37),[(-13,26),(44,48)],on=("ESP","ITA","GRC","TUR","TUN","SYR","MAR","PRT"),legend="The eight countries that made the most",labels=[(-4,39.6,"Spain",13),(12.8,42.6,"Italy",13),(34,38.8,"Turkey",13),(9.6,34.2,"Tunisia",13)])
def lane(P):
    a=" ".join(f"{x:.0f},{y:.0f}" for x,y in(P(*q) for q in[(88,6.2),(95,6.1),(98.5,4.3),(101.3,2.45),(103.5,1.18),(105,2.2),(108,7),(112,14)]));return f'<polyline points="{a}" fill="none" stroke="{ORANGE}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="1 9"/>'
geomap("sea-route-asia.svg","A busy sea route in Southeast Asia","Dots show the main path for ships",(80,-15,130,28),flat(5),[(88,-7),(118,17)],labels=[(102,4.6,"Malaysia"),(101.2,-1.4,"Indonesia"),(101.5,15.2,"Thailand"),(92.2,1.2,"Indian Ocean"),(113.9,8.6,"South China Sea")],marks=[lane])
geomap("indonesia.svg","Indonesia and its neighbors","More than 270 million people live here",(90,-15,145,12),flat(0),[(94,-12),(143,9)],on=("IDN",),legend="Indonesia",labels=[(106.8,-8.3,"Jakarta")],marks=[lambda P:'<circle cx="%.1f" cy="%.1f" r="4.5" fill="#191919" stroke="#fff" stroke-width="1.5"/>'%P(106.8,-6.2)])
USSR="RUS EST LVA LTU BLR UKR MDA GEO ARM AZE KAZ UZB TKM KGZ TJK".split()
geomap("eurasia.svg","Northern Europe and Asia today","",(0,20,180,82),lcc(95,50,45,68),[(14,50),(30,34),(95,33),(150,40),(180,62),(100,80),(150,77),(172,72)],on=USSR,legend="15 countries that used to be one country",labels=[(95,63,"Russia"),(67,48.3,"Kazakhstan",12),(31,49.2,"Ukraine",12)])
EU="AUT BEL BGR HRV CYP CZE DNK EST FIN FRA DEU GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE".split()
geomap("europe-members.svg","Members of one organization, 2026","",(-30,25,60,75),lcc(12,52,40,62),[(-11,35),(34,34.5),(-12,58),(20,71),(38,60)],on=EU,legend="Member countries",labels=[(2.4,46.6,"France",13),(10.3,50.9,"Germany",13),(19.3,52,"Poland",13),(-3.6,40,"Spain",13),(9.3,61.3,"Norway",13),(-1.5,52.6,"UK",13)])

# Human Geography Unit 6
MEGA=((139.7,35.7),(77.1,28.6),(121.5,31.2),(-46.6,-23.5),(-99.1,19.4),(31.2,30),(72.8,19),(116.4,39.9),(90.4,23.7),(135.5,34.7),(-74,40.7),(67,24.9),(-58.4,-34.6),(106.5,29.5),(29,41),(88.4,22.6),(121,14.6),(3.4,6.5),(-43.2,-22.9),(117.2,39.1),(15.3,-4.3),(113.3,23.1),(-118.2,34),(37.6,55.7),(114.1,22.5),(74.3,31.5),(77.6,13),(2.35,48.9),(-74.1,4.7),(106.8,-6.2),(80.3,13.1),(-77,-12),(100.5,13.8))
geomap("megacities.svg","Megacities in 2018","Each dot is an urban area of more than 10 million people",(-130,-45,155,68),flat(10),[(-124,-40),(150,63)],marks=[lambda P:"".join(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="6" fill="{ORANGE}" stroke="#fff" stroke-width="1.5"/>' for x,y in(P(*q) for q in MEGA))])

# US History Periods 1 and 2
GREEN="#4c9a5a"
def flows(*paths):  # each path: (color, [(lon, lat), ...]), a smooth line with an arrowhead at the end
    def f(P):
        o=""
        for c,pts in paths:
            q=[P(*p) for p in pts];(ax,ay),(bx,by)=q[-2],q[-1];g=math.atan2(by-ay,bx-ax);e=(bx-9*math.cos(g),by-9*math.sin(g))
            d=f"M{q[0][0]:.1f} {q[0][1]:.1f}"+(f"Q{q[1][0]:.1f} {q[1][1]:.1f} {e[0]:.1f} {e[1]:.1f}" if len(q)==3 else "L"+"L".join(f"{x:.1f} {y:.1f}" for x,y in [*q[1:-1],e]))
            o+=f'<path d="{d}" fill="none" stroke="{c}" stroke-width="4" stroke-linejoin="round"/><path d="M{bx:.1f} {by:.1f}'+"".join(f"L{bx-15*math.cos(g+s):.1f} {by-15*math.sin(g+s):.1f}" for s in(.45,-.45))+f'z" fill="{c}"/>'
        return o
    return f
def keys(y,*items):return lambda P:"".join(f'<rect x="20" y="{y+24*i}" width="14" height="14" rx="3" fill="{c}"/>'+T(42,y+24*i+12,s,15) for i,(c,s) in enumerate(items))
ATL=((-130,-45,60,75),flat(10),[(-100,-37),(32,60)])
geomap("atlantic-trade.svg","Atlantic trade in the 1700s","Shown with today’s borders",*ATL,room=84,labels=[(-84,46,"Colonies",14),(-62,8,"Caribbean",13),(11,51,"Europe",14),(9,14,"Africa",15)],marks=[flows((BLUE,[(-70,40),(-38,56),(-9,50)]),(GREEN,[(-7,46),(-38,40),(-72,36)]),(GREEN,[(-9,40),(-26,24),(-16,13)]),(ORANGE,[(-8,3),(-34,4),(-58,15)])),keys(436,(BLUE,"Tobacco, sugar, rice, fish and wood"),(GREEN,"Cloth, tools, guns and other factory goods"),(ORANGE,"Enslaved people"))])
geomap("columbian-exchange.svg","The Columbian Exchange","Shown with today’s borders",*ATL,room=60,labels=[(-88,44,"Americas",15),(13,51,"Europe",14),(9,14,"Africa",15)],marks=[flows((BLUE,[(-68,33),(-38,52),(-9,46)]),(ORANGE,[(-9,38),(-38,34),(-66,20)])),keys(436,(BLUE,"Maize, potatoes, tomatoes, cacao, tobacco"),(ORANGE,"Horses, cattle, wheat, sugar, smallpox"))])
def cut(P):x,y0=P(-46.6,60);_,y1=P(-46.6,-37);return f'<path d="M{x:.1f} {y0:.1f}V{y1:.1f}" stroke="{ORANGE}" stroke-width="5" stroke-dasharray="12 7"/>'
geomap("tordesillas.svg","The Treaty of Tordesillas, 1494","Shown with today’s borders. The line is approximate.",*ATL,on=("ESP","PRT"),labels=[(-75,24,"Claimed by Spain",14),(-14,-20,"Claimed by Portugal",14),(-4,45.5,"Spain",13),(-17,38,"Portugal",13),(17,4,"Africa",14),(-59,-9,"Brazil",14)],marks=[cut])
geomap("native-regions.svg","How people lived before 1492","Shown with today’s borders",(-170,5,-50,75),lcc(-97,38,25,50),[(-119,17),(-75,17),(-127,50),(-66,49),(-97,54)],labels=[(-120.5,49.5,"Fish and",13),(-120.5,47.7,"cedar",13),(-109.5,36,"Irrigated",13),(-109.5,34.2,"maize",13),(-101,43.5,"Bison",13),(-101,41.7,"hunting",13),(-114.5,41.5,"Seeds, small",12),(-114.5,39.8,"game",12),(-79,43,"Farming",13),(-79,41.2,"and hunting",13),(-100,20.5,"Aztec cities",13),(-88.7,36.6,"Mound",13),(-88.7,34.8,"towns",13)])

geomap("nato-growth.svg","Countries that joined NATO after 1991","Members added from 1999 to 2024",(-30,25,60,75),lcc(12,52,40,62),[(-11,35),(34,34.5),(-12,58),(20,71),(38,60)],on="POL CZE HUN SVK ROU BGR EST LVA LTU SVN HRV ALB MNE MKD FIN SWE".split(),legend="Joined after the Cold War",labels=[(2.4,46.6,"France",13),(9.6,50.6,"Germany",13),(19.3,52,"Poland",13),(-3.6,40,"Spain",13),(36,56.5,"Russia",13),(31,49,"Ukraine",13),(-1.5,52.6,"UK",13)])

# Human Geography Unit 7
geomap("mercosur.svg","Full members of one trade group, 2026","",(-95,-60,-25,16),flat(-20),[(-88,-56),(-28,13)],on=("ARG","BRA","PRY","URY","BOL"),legend="Full members. Venezuela is suspended.",labels=[(-52,-10,"Brazil"),(-65.5,-35,"Argentina",13),(-64.6,-16.6,"Bolivia",12),(-71.5,-31,"Chile",12)])

# Human Geography Unit 1
def projections():
    AF="DZA AGO BEN BWA BFA BDI CMR CPV CAF TCD COM COG COD CIV DJI EGY GNQ ERI SWZ ETH GAB GMB GHA GIN GNB KEN LSO LBR LBY MDG MWI MLI MRT MAR MOZ NAM NER NGA RWA SAH SEN SLE SOM SOL ZAF SDS SDN TZA TGO TUN UGA ZMB ZWE".split();r=math.radians
    P={"A":lambda x,y:(r(x),math.log(math.tan(math.pi/4+r(y)/2))),"B":lambda x,y:(r(x)*.78,math.sin(r(y))/.78)};out=[T(20,30,"Two ways to draw the world",19,weight=700)];top=48
    for k,f in P.items():
        s=440/(f(180,0)[0]*2);y1=f(0,83)[1];y0=f(0,-57)[1];H=(y1-y0)*s;out.append(f'<rect x="20" y="{top}" width="440" height="{H:.0f}" fill="{SEA}"/>')
        for on,c in((None,LAND),(AF,BLUE),(["GRL"],ORANGE)):
            d=""
            for p,G in feats:
                a=p["ADM0_A3"]
                if (on is None and (a in AF or a=="GRL")) or (on is not None and a not in on):continue
                for q in getattr(G.intersection(box(-180,-57,180,83)),"geoms",[G.intersection(box(-180,-57,180,83))]):
                    if q.geom_type!="Polygon":continue
                    g=transform(lambda xs,ys,zs=None:tuple(zip(*[(20+(f(x,y)[0]+f(180,0)[0])*s,top+(y1-f(x,y)[1])*s) for x,y in zip(xs,ys)])),q).simplify(.5)
                    if g.is_empty or g.area<1.2:continue
                    d+="M"+"L".join(f"{u:.0f} {v:.0f}" for u,v in list(g.exterior.coords)[:-1])+"z"
            out.append(f'<path d="{d}" fill="{c}" stroke="{c if on else EDGE}" stroke-width=".6"/>')
        out.append(f'<rect x="24" y="{top+4}" width="26" height="26" rx="5" fill="#fff" stroke="{GRID}"/>'+T(37,top+23,k,18,"middle",weight=700));top+=round(H)+12
    save("two-projections.svg",top+26,out+[f'<rect x="20" y="{top+2}" width="14" height="14" fill="{ORANGE}"/>',T(42,top+14,"Greenland",15),f'<rect x="150" y="{top+2}" width="14" height="14" fill="{BLUE}"/>',T(172,top+14,"Africa",15)])
projections()
def grid(P):
    o=""
    for v in(-60,-30,0,30,60):
        (a,b),(c,d)=P(-170,v),P(180,v);o+=f'<path d="M{a:.0f} {b:.0f}H{c:.0f}" stroke="{INK}" stroke-width="{2 if v==0 else .7}" opacity=".6"/>'+T(4,b-4,"0°" if v==0 else f"{abs(v)}° {'N' if v>0 else 'S'}",12,weight=600,extra=HALO)
    for v in range(-150,180,30):(a,b),(c,d)=P(v,78),P(v,-62);o+=f'<path d="M{a:.0f} {b:.0f}V{d:.0f}" stroke="{INK}" stroke-width="{2 if v==0 else .7}" opacity=".6"/>'+(T(a,d-4,"0°" if v==0 else f"{abs(v)}° {'E' if v>0 else 'W'}",12,"middle",weight=600,extra=HALO) if v%60==0 else "")
    for k,x,y in(("W",-90,30),("X",30,30),("Y",-60,-30),("Z",150,-30)):a,b=P(x,y);o+=f'<circle cx="{a:.0f}" cy="{b:.0f}" r="11" fill="{ORANGE}" stroke="#fff" stroke-width="2"/>'+T(a,b+5,k,14,"middle",weight=700)
    return o
geomap("world-coordinates.svg","Latitude and longitude","",(-179,-62,179,78),flat(0),[(-175,-62),(180,78)],marks=[grid])
def states(name,title,sub,kinds,note=None):  # kinds: (color, label, "states")
    f=lcc(-96,38,29.5,45.5);S=[(q["properties"]["postal"],shape(q["geometry"]).buffer(0)) for q in json.load(open(sys.argv[2]))["features"] if q["properties"]["adm0_a3"]=="USA" and q["properties"]["postal"] not in("AK","HI")]
    G=[(c,transform(lambda x,y,z=None:tuple(zip(*[f(a,b) for a,b in zip(x,y)])),g.segmentize(1))) for c,g in S]
    x0=min(g.bounds[0] for _,g in G);x1=max(g.bounds[2] for _,g in G);y1=max(g.bounds[3] for _,g in G);y0=min(g.bounds[1] for _,g in G);s=(W-20)/(x1-x0);top=72;h=top+(y1-y0)*s;p=[T(20,30,title,19,weight=700),T(20,54,sub,15,fill=SOFT)]
    for col,_,on in((LAND,"",""),*kinds):
        d=""
        for c,g in G:
            if (c not in on.split()) if on else any(c in k[2].split() for k in kinds):continue
            for q in getattr(g,"geoms",[g]):d+="M"+"L".join(f"{10+(a-x0)*s:.1f} {top+(y1-b)*s:.1f}" for a,b in list(q.simplify(.0005).exterior.coords)[:-1])+"z"
        p.append(f'<path d="{d}" fill="{col}" stroke="{"#fff" if on else EDGE}" stroke-width="{1.2 if on else .8}" stroke-linejoin="round"/>')
    for i,(c,t,_) in enumerate(kinds):p+=[f'<rect x="20" y="{h+14+i*24:.0f}" width="14" height="14" rx="3" fill="{c}"/>',T(42,h+26+i*24,t,15)]
    save(name,round(h+16+24*len(kinds)),p)
states("house-seats-2020.svg","Seats in the US House after the 2020 census","A state’s share depends on its population",((BLUE,"Gained seats","TX CO FL MT NC OR"),(ORANGE,"Lost a seat","CA IL MI NY OH PA WV")))
states("census-midwest.svg","One map of the Midwest","As the US Census Bureau draws it",((BLUE,"Midwest","OH MI IN WI IL MN IA MO ND SD NE KS"),))

# Human Geography Unit 2
def classes(name,title,sub,kinds,rest,view=(-172,-58,180,80),tall=1.12):  # world map in several colors; kinds: (color, label, "countries"); rest: the label for the others
    s=W/(view[2]-view[0]);top=68;P=lambda x,y:((x-view[0])*s,top+(view[3]-y)*s*tall);H=(view[3]-view[1])*s*tall;out=[T(20,30,title,19,weight=700),T(20,54,sub,15,fill=SOFT),f'<rect y="{top}" width="{W}" height="{H:.0f}" fill="{SEA}"/>'];cl=box(*view)
    for col,_,on in((LAND,"",""),*kinds):
        d=""
        for p,G in feats:
            if (p["ADM0_A3"] not in on.split()) if on else any(p["ADM0_A3"] in k[2].split() for k in kinds):continue
            G=G.intersection(cl)
            if G.is_empty:continue
            for q in getattr(transform(lambda x,y,z=None:tuple(zip(*[P(a,b) for a,b in zip(x,y)])),G).simplify(.5).buffer(0),"geoms",None) or [transform(lambda x,y,z=None:tuple(zip(*[P(a,b) for a,b in zip(x,y)])),G).simplify(.5).buffer(0)]:
                if q.geom_type=="Polygon" and q.area>.8:d+="M"+"L".join(f"{a:.1f} {b:.1f}" for a,b in list(q.exterior.coords)[:-1])+"z"
        out.append(f'<path d="{d}" fill="{col}" stroke="#fff" stroke-width=".5" stroke-linejoin="round"/>')
    h=top+H
    for i,(c,t) in enumerate([(k[0],k[1]) for k in kinds]+([(LAND,rest)] if rest else [])):x,y=20+230*(i%2),h+12+24*(i//2);out+=[f'<rect x="{x}" y="{y:.0f}" width="14" height="14" rx="3" fill="{c}" stroke="{EDGE}" stroke-width=".6"/>',T(x+22,y+12,t,15)]
    save(name,round(h+16+24*((len(kinds)+bool(rest)+1)//2)),out)
SHADES=("#cfe1f7","#8dbcf0","#257de0","#0d3f7d")
classes("natural-increase-2023.svg","Rate of natural increase, 2023","Births minus deaths, as a percent of the people",(("#e8a04a","Below 0%","ABW AUT BEL BGR BIH BLM BLR BMU CHN CUB CUW CZE DEU DMA ESP EST FIN GEO GRC HKG HRV HUN ITA JPN KOR LTU LVA MCO MDA MKD MNE PLW POL PRI PRT ROU RUS SMR SRB SVK SVN THA TWN UKR VIR"),
    (SHADES[0],"0% to 1%","ALB AND ARE ARG ARM ATG AUS AZE BHS BRA BRB BRN BTN CAN CHE CHL COL CPV CRI CYP CYN DNK ECU FJI FLK FRA FRO GBR GRD GRL IDN IND IRL IRN ISL JAM KNA KWT LCA LIE LKA LUX MAC MDV MEX MLT MMR MUS MYS NCL NLD NOR NZL PHL PRK PYF QAT SAH SGP SLV SWE SYC TTO TUN TUR URY USA VCT VEN VNM ZAF"),
    (SHADES[2],"1% to 2%","BGD BHR BLZ BOL BWA DJI DOM DZA EGY FSM GHA GTM GUM GUY HND HTI ISR JOR KAZ KEN KGZ KHM KIR LAO LBN LBY LSO MAR MHL MNG NAM NIC NPL OMN PAN PER PNG PRY PSX SAU SDS SUR SWZ SYR TKM TLS TON TUV WSM"),
    (SHADES[3],"2% or more","AFG AGO BDI BEN BFA CAF CIV CMR COD COG COM ERI ETH GAB GIN GMB GNB GNQ IRQ LBR MDG MLI MOZ MRT MWI NER NGA PAK RWA SDN SEN SLB SLE SOM SOL STP TCD TGO TJK TZA UGA UZB VUT YEM ZMB ZWE")),None)
def density():
    km=lambda G:transform(lambda x,y,z=None:([math.radians(a)*6371 for a in x],[math.sin(math.radians(b))*6371 for b in y]),G.segmentize(1)).area;K=[[],[],[],[]]
    for p,G in feats:
        if p["ADM0_A3"]=="ATA" or not p["POP_EST"]:continue
        v=p["POP_EST"]/km(G);K[0 if v<25 else 1 if v<100 else 2 if v<300 else 3].append(p["ADM0_A3"])
    classes("population-density-world.svg","Population density by country","People per square kilometer of land",tuple((c,t," ".join(k)) for c,t,k in zip(SHADES,("Under 25","25 to 100","100 to 300","300 or more"),K)),None)
density()

# Human Geography Unit 3
classes("colonial-languages.svg","European languages used by governments","Main one in each country, 2022",((ORANGE,"Spanish","ESP MEX GTM SLV HND NIC CRI PAN COL VEN ECU PER BOL PRY URY ARG CHL CUB DOM PRI GNQ"),("#8a5cc2","French","FRA SEN MLI BFA NER TCD CAF GIN CIV TGO BEN CMR GAB COG COD DJI MDG HTI BDI NCL"),
    (BLUE,"English","GBR IRL USA CAN AUS NZL IND PAK PHL SGP PNG FJI SLB VUT GMB SLE LBR GHA NGA SSD SDS UGA KEN TZA ZMB ZWE MWI BWA NAM ZAF LSO SWZ BLZ GUY JAM BHS TTO"),("#2c8a57","Portuguese","PRT BRA AGO MOZ GNB CPV STP TLS")),"Others")
classes("europe-languages.svg","Main language of each country in Europe","Four colors show languages from one family, Indo-European",((ORANGE,"Romance","PRT ESP FRA ITA ROU MDA AND SMR MCO VAT"),(BLUE,"Germanic","GBR IRL DEU AUT NLD BEL DNK NOR SWE LUX LIE IMN CHE JEY GGY FRO ALD"),("#2c8a57","Slavic","RUS UKR BLR POL CZE SVK SVN HRV BIH SRB MNE MKD BGR"),("#8a5cc2","Other Indo-European","GRC ALB KOS LTU LVA CYP"),
    ("#6b6257","Not Indo-European","FIN EST HUN TUR CYN MLT")),"Not on this map",(-11,35,41,70.5),1.4)
def buddhism(P):
    o=""
    for q in(((83,25.5),(82,18),(80.8,9)),((84,25.5),(91,24),(96.5,20),(101,16)),((83.5,28),(74,34),(78,40),(92,41),(103,36.5)),((106,35),(115,35.5),(124,38.5)),((127.5,36.8),(131,35),(135,35))):
        z=[P(*v) for v in q];o+=f'<path d="M'+"L".join(f"{a:.0f} {b:.0f}" for a,b in z)+f'" fill="none" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>';(a,b),(c,d)=z[-2:];t=math.atan2(d-b,c-a);o+='<path d="M'+"L".join(f"{c+r*math.cos(t+u):.0f} {d+r*math.sin(t+u):.0f}" for r,u in((9,0),(8,2.4),(8,-2.4)))+f'z" fill="{INK}"/>'
    a,b=P(83.5,26.8);return o+f'<circle cx="{a:.0f}" cy="{b:.0f}" r="10" fill="{ORANGE}" stroke="#fff" stroke-width="2"/>'
geomap("buddhism-spread.svg","How Buddhism spread","About 500 BCE to 600 CE",(55,-5,150,55),flat(25),[(64,3),(144,48)],labels=[(77.5,22,"India"),(110,30.5,"China"),(103,19.5,"Thailand",12),(86.5,6,"Sri Lanka",12),(139,40.5,"Japan",13),(127.5,41.5,"Korea",12)],marks=[buddhism],legend=None)
def names(P):
    o=""
    for c,L in((ORANGE,(("San Francisco",-122.4,37.8,1),("Los Angeles",-118.2,34,0),("Santa Fe",-105.9,35.7,0),("San Antonio",-98.5,29.4,-1),("El Paso",-106.5,31.8,-1))),("#8a5cc2",(("Baton Rouge",-91.2,30.4,0),("Des Moines",-93.6,41.6,0),("Detroit",-83,42.3,0),("St. Louis",-90.2,38.6,0))),(BLUE,(("New York",-74,40.7,1),("Boston",-71,42.4,1),("Richmond",-77.4,37.5,1)))):
        for t,x,y,k in L:a,b=P(x,y);o+=f'<circle cx="{a:.0f}" cy="{b:.0f}" r="5.5" fill="{c}" stroke="#fff" stroke-width="1.5"/>'+T(a+(9 if k>0 else -9 if k<0 else 0),b+(5 if k else -10),t,13,"start" if k>0 else "end" if k<0 else "middle",weight=600,extra=HALO)
    return o+"".join(f'<rect x="{x}" y="287" width="14" height="14" rx="3" fill="{c}"/>'+T(x+22,299,t,15) for x,c,t in((168,"#8a5cc2","French name"),(306,BLUE,"English name")))
geomap("city-names.svg","Where some US city names come from","",(-128,22,-60,52),flat(38),[(-125,25),(-63,48.5)],marks=[names],fill=ORANGE,legend="Spanish name")

# Human Geography Unit 4
def kurds(P):
    q=[P(*v) for v in((37.2,37.2),(39,38.9),(41.5,39.6),(44,39.4),(45.2,38),(46.6,36),(46.8,34.4),(45.6,34.3),(44.3,35.6),(42.8,36.7),(41,36.6),(39,36.8))];n=len(q);d=""
    for i in range(n):(a,b),(c,e)=q[i],q[(i+1)%n];d+=f"{'M' if i==0 else 'Q'}"+(f"{(a+c)/2:.0f} {(b+e)/2:.0f}" if i==0 else f"{a:.0f} {b:.0f} {(a+c)/2:.0f} {(b+e)/2:.0f}")
    (a,b),(c,e)=q[0],q[1];d+=f"Q{a:.0f} {b:.0f} {(a+c)/2:.0f} {(b+e)/2:.0f}z";x,y=P(42.6,38.1);return f'<path d="{d}" fill="{ORANGE}" fill-opacity=".55" stroke="{ORANGE}" stroke-width="2.5"/>'
geomap("kurdish-area.svg","Where many Kurds live","",(24,24,66,46),flat(36),[(31,30.5),(54,42)],marks=[kurds],fill=ORANGE,legend="Area is approximate",labels=[(35,39.6,"Turkey",16),(38.6,34.6,"Syria",15),(43,32.4,"Iraq",16),(51,34.6,"Iran",16)])
def dmz(P):
    a,b=P(124.3,38),P(129.2,38);x,y=P(127,37.57);u,v=P(125.75,39.02);z=[P(*q) for q in((126.6,37.75),(126.7,37.95),(127.1,38.25),(127.8,38.33),(128.35,38.6))]
    return f'<path d="M{a[0]:.0f} {a[1]:.0f}H{b[0]:.0f}" stroke="{INK}" stroke-width="2.5" stroke-dasharray="7 6"/>'+T(b[0]+6,a[1]+5,"38° N",14,weight=600,extra=HALO)+'<path d="M'+"L".join(f"{c:.0f} {d:.0f}" for c,d in z)+f'" fill="none" stroke="{ORANGE}" stroke-width="6" stroke-linejoin="round"/>'+"".join(f'<circle cx="{c:.0f}" cy="{d:.0f}" r="5" fill="{INK}" stroke="#fff" stroke-width="1.5"/>'+T(c+w,d+e,t,14,an,weight=600,extra=HALO) for c,d,t,w,e,an in((x,y,"Seoul",9,14,"start"),(u,v,"Pyongyang",9,-5,"start")))
geomap("korea-border.svg","The border on the Korean Peninsula","",(120,30,136,46),flat(38),[(121.5,34),(132.5,42.7)],marks=[dmz],labels=[(127.4,40.4,"North Korea",15),(128,36.2,"South Korea",15)],fill=ORANGE,legend="Demilitarized zone, since 1953")
geomap("nato-members.svg","Members of a military alliance in Europe, 2026","",(-30,25,60,75),lcc(12,52,40,62),[(-11,35),(34,34.5),(-12,58),(20,71),(38,60)],on="ALB BEL BGR HRV CZE DNK EST FIN FRA DEU GRC HUN ISL ITA LVA LTU LUX MNE NLD MKD NOR POL PRT ROU SVK SVN ESP SWE TUR GBR".split(),legend="Members. The US and Canada also belong.",labels=[(26.5,63,"Finland",13),(15,60.4,"Sweden",13),(32,49.3,"Ukraine",13),(35,57,"Russia",13),(30.5,39,"Turkey",13)])

# ---- US states where women had full voting rights before the 19th Amendment. Drawn from the states file.
def suffrage():
    f=lcc(-96,38,29.5,45.5);YES="WY CO UT ID WA CA AZ KS OR MT NV NY MI OK SD".split()
    S=[(q["properties"]["postal"],shape(q["geometry"]).buffer(0)) for q in json.load(open(sys.argv[2]))["features"] if q["properties"]["adm0_a3"]=="USA" and q["properties"]["postal"] not in("AK","HI")]
    G=[(c,transform(lambda x,y,z=None:tuple(zip(*[f(a,b) for a,b in zip(x,y)])),g.segmentize(1))) for c,g in S]
    x0=min(g.bounds[0] for _,g in G);x1=max(g.bounds[2] for _,g in G);y1=max(g.bounds[3] for _,g in G);y0=min(g.bounds[1] for _,g in G);s=(W-20)/(x1-x0);top=72;h=top+(y1-y0)*s
    p=[T(20,30,"Women’s voting rights by state, 1918",19,weight=700),T(20,54,"Before a national amendment",15,fill=SOFT)]
    for hot in(0,1):
        d=""
        for c,g in G:
            if (c in YES)!=bool(hot):continue
            for q in getattr(g,"geoms",[g]):
                d+="M"+"L".join(f"{10+(a-x0)*s:.1f} {top+(y1-b)*s:.1f}" for a,b in list(q.simplify(.0005).exterior.coords)[:-1])+"z"
        p.append(f'<path d="{d}" fill="{BLUE if hot else LAND}" stroke="{"#fff" if hot else EDGE}" stroke-width="{1.2 if hot else .8}" stroke-linejoin="round"/>')
    p+=[f'<rect x="20" y="{h+14:.0f}" width="14" height="14" rx="3" fill="{BLUE}"/>',T(42,h+26,"Women could vote in all elections",15),f'<rect x="20" y="{h+38:.0f}" width="14" height="14" rx="3" fill="{LAND}" stroke="{EDGE}"/>',T(42,h+50,"Women could not vote in all elections",15)]
    save("womens-suffrage-1918.svg",round(h+64),p)
suffrage()

# ---- Allied landings in the Pacific, 1942 to 1945
def landings(P):
    o="";q=[(160.1,-9.5,"Guadalcanal","Aug. 1942",0,26,"middle"),(173,1.4,"Tarawa","Nov. 1943",0,-28,"middle"),(145.75,15.2,"Saipan","June 1944",12,4,"start"),(141.3,24.8,"Iwo Jima","Feb. 1945",12,4,"start"),(127.9,26.4,"Okinawa","Apr. 1945",-10,24,"end")]
    pts=[P(a,b) for a,b,*_ in q];o+=f'<polyline points="{" ".join(f"{x:.0f},{y:.0f}" for x,y in pts)}" fill="none" stroke="{ORANGE}" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 8"/>'
    for i,((x,y),(_,_,n,w,dx,dy,an)) in enumerate(zip(pts,q)):o+=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="6" fill="{ORANGE}" stroke="#fff" stroke-width="2"/>'+T(x+dx,y+dy,n,15,an,weight=700,extra=HALO)+T(x+dx,y+dy+16,w,14,an,SOFT,extra=HALO)
    return o
geomap("pacific-landings.svg","US landings in the Pacific, 1942 to 1945","Selected islands, with the month each landing began",(95,-25,180,55),flat(10),[(112,-17),(179.5,45)],on=("JPN",),legend="Japan",labels=[(116.5,31,"China"),(134,-15.6,"Australia"),(122.2,12.5,"Philippines",12)],marks=[landings])

# ---- US History Period 8: how far missiles in Cuba could reach in 1962
def reach(P):
    o='<clipPath id="m"><rect y="68" width="480" height="900"/></clipPath><g clip-path="url(#m)">'
    for nm,c in((2200,BLUE),(1100,ORANGE)):
        a=math.radians(22.7);b=math.radians(-83.3);d=nm/3440.07;pts=[]
        for i in range(181):
            q=math.radians(i*2);la=math.asin(math.sin(a)*math.cos(d)+math.cos(a)*math.sin(d)*math.cos(q));lo=b+math.atan2(math.sin(q)*math.sin(d)*math.cos(a),math.cos(d)-math.sin(a)*math.sin(la));pts.append(P(math.degrees(lo),math.degrees(la)))
        o+=f'<path d="M{"L".join(f"{x:.1f} {y:.1f}" for x,y in pts)}z" fill="{c}" fill-opacity=".14" stroke="{c}" stroke-width="3"/>'
    o+='</g>'
    for lon,lat,n,dx,dy,an in((-80.2,25.8,"Miami",8,5,"start"),(-95.4,29.8,"Houston",0,-9,"middle"),(-77,38.9,"Washington, DC",7,12,"start"),(-74,40.7,"New York",8,1,"start"),(-87.6,41.9,"Chicago",0,-9,"middle"),(-105,39.7,"Denver",0,-9,"middle"),(-118.2,34.1,"Los Angeles",6,-8,"middle"),(-122.3,47.6,"Seattle",2,-9,"middle")):
        x,y=P(lon,lat);o+=f'<circle cx="{x:.1f}" cy="{y:.1f}" r="4" fill="{INK}" stroke="#fff" stroke-width="1.5"/>'+T(x+dx,y+dy,n,14,an,weight=600,extra=HALO)
    x,y=P(-83.3,22.7);return o+T(x+16,y+20,"Cuba",15,"middle",weight=700,extra=HALO)
geomap("cuba-missile-range.svg","Soviet missiles in Cuba, 1962","Circles: ranges of 1,100 and 2,200 nautical miles",(-170,-5,-30,75),lcc(-92,35,20,50),[(-121,10),(-62,10),(-128,49),(-58,49),(-92,56)],on=("CUB",),fill=INK,marks=[reach])
