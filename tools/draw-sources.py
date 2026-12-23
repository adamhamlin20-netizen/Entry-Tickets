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
def rows(name,title,sub,data,maxv,mark=None,note=None):
    y=84 if not mark else 104;p=[T(20,30,title,19,weight=700),T(20,54,sub,15,fill=SOFT)];x0,x1=160,W-70;f=lambda v:x0+(x1-x0)*v/maxv
    h=y+44*len(data)+(34 if note else 12)
    for i,(k,v) in enumerate(data):
        yy=y+44*i;p+=[T(x0-10,yy+20,k,15,"end"),f'<path fill="{BLUE}" d="M{x0} {yy}H{f(v)-4:.1f}q4 0 4 4v20q0 4-4 4H{x0}z"/>',T(W-62 if mark else f(v)+8,yy+20,f"{v:.1f}%" if mark else f"{v:g}%",15,weight=600)]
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
pairs("us-stagflation.svg","Inflation and unemployment","Percent",[("1965",1.6,4.5),("1970",5.7,4.9),("1975",9.1,8.5),("1980",13.5,7.1)],((BLUE,"How much prices rose that year"),(ORANGE,"Workers without a job")))
pairs("black-voter-registration.svg","Black adults registered to vote","Percent in four southern states",[("Mississippi",6.7,59.8),("Alabama",19.3,51.6),("Georgia",27.4,52.6),("Louisiana",31.6,58.9)],((BLUE,"Before the Voting Rights Act of 1965"),(ORANGE,"In 1967")),fmt=lambda v:f"{v:.0f}")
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

# ---- Maps
feats=[(f["properties"],shape(f["geometry"]).buffer(0)) for f in json.load(open(sys.argv[1]))["features"]]
# Natural Earth draws Crimea with Russia. Most countries, the US included, count it as Ukraine's.
crimea=box(32.2,44.2,36.68,46.2);ru=next(i for i,(p,_) in enumerate(feats) if p["ADM0_A3"]=="RUS");ua=next(i for i,(p,_) in enumerate(feats) if p["ADM0_A3"]=="UKR")
piece=feats[ru][1].intersection(crimea);feats[ru]=(feats[ru][0],feats[ru][1].difference(crimea));feats[ua]=(feats[ua][0],feats[ua][1].union(piece.buffer(.02)))
def lcc(lon0,lat0,a,b):
    r=math.radians;F=lambda t:math.tan(math.pi/4+r(t)/2);n=math.log(math.cos(r(a))/math.cos(r(b)))/math.log(F(b)/F(a));k=math.cos(r(a))*F(a)**n/n;q=k/F(lat0)**n
    return lambda x,y:(k/F(y)**n*math.sin(n*r((x-lon0+540)%360-180)),q-k/F(y)**n*math.cos(n*r((x-lon0+540)%360-180)))
def flat(lat):c=math.cos(math.radians(lat));return lambda x,y:(x*c,y)
def geomap(name,title,sub,clip,proj,view,on=(),labels=(),marks=(),fill=BLUE,legend=None,tol=.6):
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
    save(name,round(h),out)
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
