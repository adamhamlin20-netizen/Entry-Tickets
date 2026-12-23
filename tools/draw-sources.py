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
