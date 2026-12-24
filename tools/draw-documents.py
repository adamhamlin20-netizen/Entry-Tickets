# Draws the sample money documents in content/sources for Personal Finance. Run: python3 tools/draw-documents.py
# Every person, bank and lender in them is made up. The payments, interest and payoff times are worked out here, so they agree with each other.
import os
from datetime import date,timedelta
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","content","sources")
INK,SOFT,LINE,BAND,PALE="#191919","#595959","#d5d5d5","#5b2a72","#f4eef7"
W=480
def T(x,y,s,size=17,anchor="start",fill=INK,weight=400):
    return f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}" fill="{fill}" font-weight="{weight}">{str(s).replace("&","&amp;")}</text>'
def money(v):return f"${v:,.2f}"
def rule(y):return f'<path d="M20 {y}H{W-20}" stroke="{LINE}"/>'
def save(name,h,title,sub,parts):
    head=f'<rect width="{W}" height="{h}" fill="#fff"/><rect width="{W}" height="66" fill="{BAND}"/>'+T(20,30,title,21,fill="#fff",weight=700)+T(20,54,sub,15,fill="#fff")
    open(os.path.join(OUT,name),"w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {h}" width="{W}" height="{h}" font-family="system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif">{head}{"".join(parts)}<rect x=".5" y=".5" width="{W-1}" height="{h-1}" fill="none" stroke="{SOFT}"/></svg>\n')
def pairs(rows,y=94,step=31):   # label on the left, amount on the right. A third value makes the row bold
    p=[]
    for i,(k,v,*b) in enumerate(rows):
        yy=y+i*step;w=700 if b else 400
        if b:p.append(f'<rect x="8" y="{yy-21}" width="{W-16}" height="{step-1}" rx="4" fill="{PALE}"/>')
        elif i and len(rows[i-1])<3:p.append(rule(yy-21))
        p+=[T(20,yy,k,weight=w),T(W-20,yy,v,anchor="end",weight=w)]
    return p
def table(heads,rows,xs,y=94,step=36,size=17):
    p=[T(x,y,h,16,weight=700) for x,h in zip(xs,heads)]
    for i,r in enumerate(rows):
        yy=y+step*(i+1);p.append(rule(yy-24));p+=[T(x,yy,v,size) for x,v in zip(xs,r)]
    return p

# ---- Credit card statement: interest on the average daily balance, then the time to pay it off with only minimum payments
def statement():
    apr=.2499;start=date(2027,2,6);moves={date(2027,2,20):-100,date(2027,2,11):42.50,date(2027,2,18):61.25,date(2027,2,27):36.25}
    b=2400;days=0
    for i in range(28):b+=moves.get(start+timedelta(i),0);days+=b
    interest=round(days*apr/365,2);new=round(b+interest,2);least=lambda b:round(max(35,b*.01+b*apr/12),2)
    left,months,paid=new,0,0
    while left>0:
        if months:left=round(left*(1+apr/12),2)
        p=min(left,least(left));left=round(left-p,2);paid+=p;months+=1
    print("statement: interest",interest,"new balance",new,"minimum",least(new),"months",months,"paid",round(paid,2))
    p=pairs([("Balance from last month",money(2400)),("Payment on February 20","−"+money(100)),("New purchases","+"+money(140)),("Interest charged (24.99% APR)","+"+money(interest)),("New balance",money(new),1),("Minimum payment due",money(least(new))),("Payment due date","March 30")])
    y=304;p+=[f'<rect x="8" y="{y}" width="{W-16}" height="76" rx="4" fill="none" stroke="{INK}" stroke-width="2"/>',T(20,y+24,"Minimum payment warning",16,weight=700),
      T(20,y+46,"If you pay only the minimum each month, it will take",16),T(20,y+66,f"more than {months//12} years and cost about ${round(paid,-1):,.0f} in total.",16)]
    save("card-statement.svg",392,"Juniper Bank credit card","Statement for February 6 to March 5",p)
statement()

# ---- Loans
def loan(amount,apr,n):r=apr/12;p=round(amount*r/(1-(1+r)**-n),2);return p,round(p*n,2)
a,b=loan(12000,.06,36),loan(12000,.09,72);print("car loans",a,b)
save("car-loan-offers.svg",290,"Two offers for the same car","Both loans have a fixed rate",table(["","Offer A","Offer B"],[("Amount borrowed","$12,000","$12,000"),("APR","6%","9%"),("Length","36 months","72 months"),("Monthly payment",money(a[0]),money(b[0])),("Total of payments",money(a[1]),money(b[1]))],(20,210,350)))
p,t=loan(3000,.12,24);print("disclosure",p,t,"finance charge",round(t-3000,2))
save("loan-disclosure.svg",270,"What this loan costs","Loan papers from Maple Credit Union",pairs([("APR","12%"),("Finance charge",money(t-3000)),("Amount financed","$3,000.00"),("Total of payments",money(t)),("Payment schedule",f"24 payments of {money(p)}")],98,35))
print("payday APR",45/300*365/14*100)
save("payday-loan.svg",268,"QuickDay Cash loan agreement","Get cash today. No credit check.",pairs([("You receive","$300.00"),("Fee","$45.00"),("You owe in 14 days","$345.00"),("APR",f"{45/300*365/14*100:.0f}%"),("Fee to renew for 14 more days","$45.00")],98,35))

# ---- Cards, accounts and a credit report
save("card-offers.svg",290,"Two credit card offers","Rates and fees",table(["","Campus Card","Summit Card"],[("APR on purchases","19.99%","29.99%"),("First 6 months","19.99%","0%"),("Annual fee","$0","$95"),("Cash back","1%","3%"),("Late fee","Up to $30","Up to $40")],(20,190,335)))
save("accounts-owed.svg",236,"What Dana owes","Accounts on March 1",table(["Account","Balance","Payments","Backed by"],[("Car loan","$9,800","$310 until 2030","The car"),("Store card","$240","Varies","Nothing"),("Home loan","$182,000","$1,240 until 2054","The house")],(20,118,212,374),94,40,16))
save("credit-report.svg",300,"Credit report: Maya Torres","Born 2006. Report date: March 1, 2027",table(["Account","Opened","Balance","Payment history"],[("Northside card","2025","$150","On time"),("Valley Auto loan","2019","$8,400","60 days late"),("Student loan","2024","$5,500","Not due yet")],(20,166,240,328),94,40,16)
  +[T(20,258,"Companies that looked at this report",16,weight=700),T(20,282,"Northside Bank, 2025. Lakeview Apartments, 2026.",16)])

# ---- College: two aid offers and a student loan bill
a,b=(28000,9000,5500,2500),(52000,34000,5500,0);d=lambda v:f"${v:,}"
save("aid-offers.svg",326,"Two college aid offers","Costs and aid for one school year",table(["","Ridgeway State","Linden College"],
  [(k,d(x),d(y)) for k,x,y in zip(("Cost of attendance","Grants, scholarships","Federal loans","Work-study"),a,b)]+[("Total aid offered",d(sum(a[1:])),d(sum(b[1:]))),("Left to pay",d(a[0]-sum(a[1:])),d(b[0]-sum(b[1:])))],(20,200,336)))
p,t=loan(20000,.06,120);i=20000*.06/12;print("student loan",p,t,"interest",i,"to balance",round(p-i,2))
save("student-loan-bill.svg",318,"Beacon Loan Servicing","Your monthly student loan bill",pairs([("Loan balance",money(20000)),("Interest rate","6%, fixed"),("Payment due April 5",money(p),1),("Part that goes to interest",money(i)),("Part that goes to the balance",money(p-i)),("Repayment plan","120 payments"),("Total of all payments",f"about ${t:,.0f}")])+[T(20,306,"Sign up for automatic payments and get 0.25% off your rate.",15,weight=700)])

# ---- Career: pay by education (real data), two job offers and a resume
EDU=[("No high school diploma",770,6.1),("High school diploma",966,4.3),("Some college, no degree",1062,3.8),("Associate's degree",1135,3.0),("Bachelor's degree",1578,2.8),("Master's degree",1876,2.6)]   # bls.gov/careeroutlook/2026/data-on-display/education-pays.htm
p=[T(20,92,"Education",15,weight=700),T(W-20,92,"Unemployed",15,"end",weight=700)]
for i,(k,v,u) in enumerate(EDU):
    y=118+i*50;w=round(v/1876*300)
    p+=[T(20,y,k,16),T(W-20,y,f"{u}%",16,"end"),f'<rect x="20" y="{y+7}" width="{w}" height="18" rx="2" fill="{BAND}"/>',T(28+w,y+22,f"${v:,}",16,weight=700)]
save("education-pay.svg",412,"Typical weekly pay by education","US workers age 25 and over, 2025",p)
print("job offers, year:",19*40*52,17.5*40*52)
save("job-offers.svg",320,"Two job offers","Both are full time, 40 hours a week",table(["","Harbor Market","Pine Street Clinic"],[("Hourly pay","$19.00","$17.50"),("Hours a week","40","40"),("Health insurance*","$220","$60"),("401(k) match","None","Up to $1,500"),("Paid days off","5","10")],(20,186,324))+[T(20,304,"*What you pay each month. The match is per year.",14,fill=SOFT)])
save("sample-resume.svg",380,"Jordan Kim","partyking09@example.com",[T(20,94,"Work",16,weight=700),T(20,120,"Cashier, Elm Street Grocery, 2026 to now"),T(36,146,"Rang up 150 customers per shift",16),T(36,170,"Trained 3 new cashiers",16),T(20,202,"Dishwasher, Corner Diner, summer 2025"),T(36,228,"Did stuff in the kitchen",16),rule(246),
  T(20,272,"Skills",16,weight=700),T(20,298,"Speak Spanish, work well on a team, use spreedsheets",16),rule(314),T(20,338,"Activities",16,weight=700),T(20,362,"Captain of the wrestling team",16)])

# ---- Insurance: a car policy, two health plans and an explanation of benefits
save("auto-policy.svg",326,"Evergreen Auto Insurance","Policy summary: Sam Rivera, 2018 sedan",[T(20,92,"Harm to other people",15,weight=700)]+pairs([("Injuries, per person","up to $50,000"),("Injuries, per crash","up to $100,000"),("Property damage","up to $25,000")],118)
  +[T(20,216,"Damage to Sam's car",15,weight=700)]+pairs([("Collision","$1,000 deductible"),("Comprehensive","$250 deductible"),("Premium for 6 months","$780",1)],242))
A,B=(280,6000,.3,9000),(430,1500,.2,6000);print("health plans, worst year:",A[0]*12+A[3],B[0]*12+B[3])
save("health-plans.svg",254,"Two health plans","What you pay",table(["","Plan A","Plan B"],[(k,f(x),f(y)) for k,f,x,y in zip(("Monthly premium","Yearly deductible","Coinsurance after that","Out-of-pocket maximum"),(d,d,lambda v:f"{v:.0%}",d),A,B)],(20,240,360)))
c,k=900,520;save("explanation-of-benefits.svg",304,"Clearwater Health Plan","Explanation of benefits. THIS IS NOT A BILL.",pairs([("Service","X-ray, Mesa Hospital"),("Network","In-network"),("Hospital charged",money(c)),("Network discount","−"+money(c-k)),("Allowed amount",money(k)),("Plan paid (80%)","−"+money(k*.8)),("You may owe (20%)",money(k*.2),1)]))

# ---- Taxes: a pay stub, a wage statement and the 2027 brackets for one person (IRS news release IR-2026-133)
g=25*16;ss,mc,fed,st=round(g*.062,2),round(g*.0145,2),9,11
save("pay-stub.svg",350,"Bluebird Cafe: weekly pay stub","Lena Ortiz, 25 hours at $16.00",pairs([("Gross pay",money(g),1),("Federal income tax","−"+money(fed)),("Social Security","−"+money(ss)),("Medicare","−"+money(mc)),("State income tax","−"+money(st)),("Net pay",money(g-ss-mc-fed-st),1)],98,34)+[rule(292),T(20,322,"Gross pay so far this year"),T(W-20,322,money(g*7),anchor="end")])
g=9600;save("w2-summary.svg",272,"Wage statement for 2027","Lena Ortiz (simplified Form W-2)",pairs([("Wages",money(g),1),("Federal income tax withheld",money(310)),("Social Security tax withheld",money(g*.062)),("Medicare tax withheld",money(g*.0145)),("State income tax withheld",money(260))],98,35))
BR=[(0,12800,10),(12800,52025,12),(52025,109125,22),(109125,208325,24)]
tax=lambda x:sum((min(x,b)-a)*r/100 for a,b,r in BR if x>a);print("tax on 20,000:",tax(20000),"on 13,800:",tax(13800))
save("tax-brackets-2027.svg",284,"Federal income tax rates, 2027","For a single person",table(["This part of taxable income","Is taxed at"],[(f"{d(a)} to {d(b)}",f"{r}%") for a,b,r in BR],(20,330))+[T(20,270,"Higher rates apply above $208,325.",15,fill=SOFT)])

# ---- Budgeting: a month's plan and spending, a lease and the cost of two cars
rows=[("Rent",950,950),("Utilities, phone",160,175),("Groceries",300,285),("Transportation",240,260),("Eating out, fun",250,410),("Everything else",200,200),("Savings",500,320)];print("budget:",sum(r[1] for r in rows),sum(r[2] for r in rows))
save("budget-vs-actual.svg",362,"Noah's budget for March","Take-home pay: $2,600",table(["","Planned","Spent"],[(k,d(a),d(b)) for k,a,b in rows],(20,220,350)))
save("lease-summary.svg",336,"Lease summary: Apartment 4B","August 1, 2027 to July 31, 2028",pairs([("Rent, due on the 1st","$1,200"),("Late fee, after the 5th","$60"),("Security deposit","$1,200"),("Landlord pays","Water and trash"),("Tenant pays","Electricity and internet"),("Fee to leave early","Two months' rent")],98,38)+[T(20,322,"A lease is a contract. Read all of it before you sign.",15,fill=SOFT)])
rows=[("Loan (48 months)",240,310),("Insurance",130,155),("Gas",90,170),("Repairs",60,85)];print("cars:",sum(r[1] for r in rows),sum(r[2] for r in rows))
save("car-costs.svg",254,"What two used cars cost","Typical monthly costs",table(["","Compact car","SUV"],[(k,d(a),d(b)) for k,a,b in rows],(20,210,360)))

# ---- Consumer skills: a scam text, a free trial screen and shelf prices
save("bank-text.svg",262,"Text message","From: 555-0137, not in your contacts",[f'<rect x="20" y="84" width="{W-40}" height="158" rx="16" fill="{PALE}"/>']+[T(38,114+i*28,t) for i,t in enumerate(("JUNIPER BANK ALERT: Your acount is locked.","Confirm your card number and PIN in","30 minutes or it will be closed. Go to","juniperbank-help.example"))]+[T(38,228,"9:42 PM",14,fill=SOFT)])
save("trial-checkout.svg",350,"StreamBox","Offer ends in 04:59",[T(W/2,112,"Free for 7 days!",28,"middle",weight=700),f'<rect x="28" y="140" width="22" height="22" rx="3" fill="{BAND}"/><path d="M33 151l5 5 9-10" fill="none" stroke="#fff" stroke-width="3"/>',T(62,157,"Add StreamBox Music, $5.99 a month"),
  f'<rect x="40" y="184" width="{W-80}" height="54" rx="10" fill="{BAND}"/>',T(W/2,218,"Start my free trial",20,"middle","#fff",700),T(W/2,266,"No thanks, I like being bored",15,"middle",SOFT),rule(284),T(W/2,308,"After 7 days, $14.99 a month plus add-ons until you cancel.",14,"middle",SOFT),T(W/2,330,"Cancel by phone only.",14,"middle",SOFT)])
rows=[("Store brand",16,2.72),("Nutty Joe",16,3.84),("Nutty Joe, on sale",28,5.88),("Nutty Joe, family size",40,7.60)];print("cents an ounce:",[round(p/o*100,2) for _,o,p in rows])
save("shelf-prices.svg",254,"Peanut butter","Prices on the shelf",table(["","Size","Price"],[(k,f"{o} ounces",money(p)) for k,o,p in rows],(20,230,370)))

# ---- Money decisions: a month of spending beside a list of values, and three laptops
rows=[("Clothes",85),("Fast food",70),("Video games",45),("Trip savings",20),("Movie with family",14),("Animal shelter gift",6)];print("spending:",sum(v for _,v in rows))
save("spending-and-values.svg",424,"Ellie's values and spending","Last month she spent $240",[T(20,92,"What matters most to me",15,weight=700)]+[T(20,118+i*26,t) for i,t in enumerate(("1. Saving for the class trip","2. Time with family","3. Helping animals"))]+[T(20,212,"What I spent",15,weight=700)]+pairs([(k,d(v)) for k,v in rows],240,33))
save("laptop-choices.svg",286,"Which used laptop?","Must-haves: under $400, battery at least 7 hours",table(["","Laptop A","Laptop B","Laptop C"],[("Price","$280","$350","$420"),("Sale sign","None","None","“Was $600!”"),("Battery","5 hours","8 hours","11 hours"),("Warranty","None","90 days","1 year")],(20,124,238,352),98,40))

# ---- Banking: a checking account that goes below zero, three savings accounts and why some people have no account (real data)
b=120;out=[["Start","","","$120.00"]];fees=0
for day,what,v in (("May 2","Paycheck",310),("May 5","Phone bill",-65),("May 9","Groceries",-82.4),("May 10","Cash, other bank's ATM",-40),("May 10","ATM fee",-3.5),("May 12","Rent",-250),("May 12","Overdraft fee",-35),("May 16","Paycheck",310)):
    b=round(b+v,2);fees+=v if "fee" in what else 0;out.append([day,what,("+" if v>0 else "−")+money(abs(v)),("−" if b<0 else "")+money(abs(b))])
print("bank fees:",fees,"end:",b)
save("bank-activity.svg",392,"Omar's checking account","Activity in May",table(["Date","What","Amount","Balance"],out,(20,90,280,380),94,32,16))
save("savings-offers.svg",236,"Three savings accounts","What each one offers",table(["","APY","Monthly fee","Branches"],[("Main Street Bank","0.05%","$5*","Yes"),("Harbor Online Bank","3.50%","None","Online only"),("Valley Credit Union","1.00%","None","Yes")],(20,192,268,374),94,32,16)+[T(20,222,"*If your balance is under $300",14,fill=SOFT)])
WHY=[("Not enough money to keep in an account",40.2),("Don't trust banks",39.1),("Want to keep finances private",37.5),("Past problems with banking or credit",20.5)]   # FDIC household survey, 2025
p=[]
for i,(k,v) in enumerate(WHY):
    y=94+i*52;w=round(v/40.2*340);p+=[T(20,y,k,16),f'<rect x="20" y="{y+7}" width="{w}" height="20" rx="2" fill="{BAND}"/>',T(28+w,y+23,f"{v}%",16,weight=700)]
save("unbanked-reasons.svg",338,"Why some people have no bank account","US, 2025. About 4.1% of households had none.",p+[T(20,322,"Households could give more than one reason.",15,fill=SOFT)])

# ---- Investing: an early start, fund fees and a stock page
def grow(first,last,put=2000,r=.07):
    v=0
    for age in range(20,65):v=(v+(put if first<=age<=last else 0))*(1+r)
    return round(v,-2)
e,l=grow(20,29),grow(30,64);lo,hi=round(10000*1.0695**30,-2),round(10000*1.06**30,-2);print("early start:",e,l,"fund fees:",lo,hi)
def bars(rows,y,top=340,size=16):
    p=[];m=max(v for _,v in rows)
    for i,(k,v) in enumerate(rows):yy=y+i*54;w=round(v/m*top);p+=[T(20,yy,k,size),f'<rect x="20" y="{yy+8}" width="{w}" height="20" rx="2" fill="{BAND}"/>',T(28+w,yy+24,f"${v:,.0f}",16,weight=700)]
    return p
save("early-start.svg",290,"Who has more at age 65?","Each invests $2,000 a year and earns 7% a year",table(["","Invests at ages","Puts in"],[("Erin","20 to 29","$20,000"),("Luis","30 to 64","$70,000")],(20,120,300),94,30)+bars([("Erin at 65",e),("Luis at 65",l)],190))
save("fund-fees.svg",290,"What a small fee costs","$10,000 for 30 years, earning 7% before fees",table(["","Yearly fee"],[("Index fund","0.05%"),("Managed fund","1.00%")],(20,220),94,30)+bars([("Index fund after 30 years",lo),("Managed fund after 30 years",hi)],190))
save("stock-quote.svg",272,"Cedar Foods","Stock price today",pairs([("Price","$48.00",1),("Change today","−$2.00 (−4%)"),("Lowest price in the past year","$36.00"),("Highest price in the past year","$60.00"),("Dividend per share, per year","$1.20")],98,35))
