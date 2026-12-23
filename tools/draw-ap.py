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
