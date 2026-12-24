# Draws the charts and diagrams that only the AP practice sets use. Their names start with ap-. Run: python3 tools/draw-ap.py
# It borrows the drawing helpers at the top of draw-sources.py and needs no map files.
import os
here=os.path.dirname(os.path.abspath(__file__))
top=open(os.path.join(here,"draw-sources.py")).read().split("# ---- Charts")[0]
exec("\n".join(l for l in top.split("\n") if "shapely" not in l))
percent=lambda v:f"{v}%"

# US History
columns("ap-us-foreign-born.svg","People in the US born in another country","Percent of the US population",[("1960",5.4),("1970",4.7),("1980",6.2),("1990",7.9),("2000",11.1),("2010",12.9)],percent)
columns("ap-us-union-members.svg","US workers who belong to a union","Percent of people paid by an employer",[("1983",20.1),("2000",13.5),("2010",11.9),("2023",10.0)],percent)
columns("ap-us-enslaved.svg","Enslaved people in the United States","Millions of people",[("1790",.698),("1820",1.538),("1840",2.487),("1860",3.954)],lambda v:f"{v:.1f}")

# Human Geography
def sectors(name,title,sub,data):  # one bar per place, split into farming, industry and services
    key=((BLUE,"Farming"),(ORANGE,"Industry"),("#5b3d8f","Services"));p=[T(20,30,title,19,weight=700),T(20,54,sub,15,fill=SOFT)];x0,x1=130,W-20
    for i,(c,t) in enumerate(key):p+=[f'<rect x="{20+120*i}" y="70" width="14" height="14" rx="3" fill="{c}"/>',T(40+120*i,82,t,15)]
    for i,(k,*v) in enumerate(data):
        y=104+58*i;x=x0;p.append(T(x0-10,y+23,k,15,"end"))
        for (c,_),n in zip(key,v):
            w=(x1-x0)*n/sum(v);p.append(f'<rect x="{x:.1f}" y="{y}" width="{max(2,w-2):.1f}" height="36" fill="{c}"/>')
            p.append(T(x+w/2-1,y+24,f"{n}%",15,"middle",INK if c==ORANGE else "#fff",700) if w>30 else T(x+w/2-1,y+50,f"{n}%",13,"middle",INK,600))
            x+=w
    save(name,104+58*len(data),p)
sectors("ap-jobs-by-sector.svg","Where people work","Percent of workers in each kind of job, 2024",[("Ethiopia",62,6,32),("Vietnam",27,33,40),("United States",2,19,79)])
columns("ap-store-visits.svg","How often people visit one grocery store","Visits a year, by miles from home to the store",[("1 mile",62),("3 miles",40),("6 miles",18),("10 miles",7),("20 miles",1)])
columns("ap-japan-65.svg","Older people in Japan","Percent of the population aged 65 or older",[("1970",7.1),("1994",14.1),("2014",25.9),("2022",29.1)],percent)
def pyramids(name,places):  # youngest group at the bottom, men on the left and women on the right
    ages=["0–14","15–29","30–44","45–59","60–74","75+"];p=[T(20,30,"Population by age in two countries",19,weight=700),T(20,54,"Percent of the population in each age group",15,fill=SOFT)]
    for x,c,t in((20,BLUE,"Men"),(100,ORANGE,"Women")):p+=[f'<rect x="{x}" y="70" width="14" height="14" rx="3" fill="{c}"/>',T(x+20,82,t,15)]
    for j,a in enumerate(ages):p.append(T(W/2,300-34*j+19,a,14,"middle",SOFT))
    for cx,(title,vals) in zip((122,W-122),places):
        p.append(T(cx,118,title,17,"middle",weight=700))
        for j,v in enumerate(vals):
            w=v*3.4;y=300-34*j;p+=[f'<rect x="{cx-w-1:.1f}" y="{y}" width="{w:.1f}" height="28" fill="{BLUE}"/>',f'<rect x="{cx+1}" y="{y}" width="{w:.1f}" height="28" fill="{ORANGE}"/>']
            p.append(T(cx-w-6 if cx<W/2 else cx+w+6,y+19,f"{2*v:.0f}%",13,"end" if cx<W/2 else "start",weight=600))
    save(name,340,p)
pyramids("ap-two-pyramids.svg",[("Country A",[21,14,8,4.5,2,.5]),("Country B",[6,7.5,9.5,11,9.5,6.5])])
