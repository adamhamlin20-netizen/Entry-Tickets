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
