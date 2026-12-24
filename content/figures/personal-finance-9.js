// Figures for Skyline. Personal Finance, NGPF Unit 9 (Taxes). Format: content/README.md, "Figures"
// Update each year: federal spending and income (CBO), state rates (Tax Foundation). Tax owed uses 2027 brackets and a $16,600 standard deduction
addFigures("personal-finance", 9, [
  {
    topic: "9.1", name: "Taken out of a $1,000 paycheck", value: "$#", unit: "this week", when: "2027",
    credit: "Worked out for a single worker in Colorado paid $1,000 a week, with 2027 federal tax rates and a 4.4% state rate, to the nearest dollar",
    think: "Gross pay is what you earn. Net pay is what you take home. Social Security takes 6.2% and Medicare takes 1.45%. Income tax skips the first part of your pay, because of the standard deduction.",
    items: [
      { name: "Federal income tax", short: "Federal income", value: 77, why: "It’s about 8% of the check, since the standard deduction isn’t taxed." },
      { name: "Social Security", value: 62, why: "It’s 6.2% of every dollar, and your company pays the same amount again." },
      { name: "Roth retirement savings, at 5%", short: "Retirement, 5%", value: 50, why: "This one is your choice, and it’s still your money." },
      { name: "Colorado income tax", short: "Colorado tax", value: 30, why: "The state taxes what’s left after the standard deduction, at one flat rate." },
      { name: "Medicare", value: 15, why: "It’s 1.45% of your pay, or $14.50, and it helps pay for health care for older adults." }
    ],
    ask: { prompt: "What is FICA on your pay stub?", options: ["Social Security and Medicare taxes", "State and city income taxes", "Your health insurance payment", "A fee your bank charges for direct deposit"], why: "FICA takes 7.65% of your pay. Unlike income tax, it starts with the first dollar you earn." }
  },
  {
    topic: "9.1", name: "Top state income tax rate", value: "#%", unit: "on the highest incomes", when: "2026",
    credit: "Tax Foundation, 2026 State Income Tax Rates. Georgia’s rate is from a law signed in May 2026",
    think: "Each state decides whether to tax income. Some charge everyone one flat rate. Others charge higher rates on higher incomes, so most people there pay less than the top rate.",
    items: [
      { name: "California", value: 13.3, why: "The top rate is only for income above $1 million." },
      { name: "Hawaii", value: 11, why: "The top rate starts at $325,000 for a single person." },
      { name: "Oregon", value: 9.9, why: "The state has no sales tax, so it relies on income tax." },
      { name: "Massachusetts", short: "Massa\u00adchusetts", value: 9, why: "It charges an extra 4% on income above about $1 million." },
      { name: "Georgia", value: 4.99, why: "It has one flat rate, which the state lowered in 2026." },
      { name: "Colorado", value: 4.4, why: "It’s one flat rate for everyone." },
      { name: "Pennsylvania", short: "Pennsyl\u00advania", value: 3.07, why: "It has one of the lowest flat rates." },
      { name: "Texas", value: 0, why: "It has no income tax, but it has high property taxes and a sales tax." }
    ],
    ask: { prompt: "What is a progressive tax?", options: ["The rate goes up as income goes up", "Everyone pays the same percent", "Everyone pays the same number of dollars", "The rate goes down as income goes up"], why: "Federal income tax is progressive. Only the dollars inside each bracket are taxed at that bracket’s rate." }
  },
  {
    topic: "9.2", name: "What the federal government spent", value: "$#", unit: "billion", when: "fiscal year 2026",
    credit: "Congressional Budget Office, Monthly Budget Review: Summary for Fiscal Year 2026",
    think: "The government spent about $7.4 trillion, which is $7,400 billion. Programs for older adults are the largest part. It also has to pay interest on money it borrowed.",
    items: [
      { name: "Social Security", value: 1654, why: "It pays retired and disabled workers, and it’s the largest program." },
      { name: "Interest on the debt", short: "Interest", value: 1142, why: "The government borrows most years, and it now pays more in interest than for the military." },
      { name: "Military", value: 917, why: "This pays for troops, bases, ships and weapons." },
      { name: "Medicaid", value: 723, why: "It covers people with low incomes, including many children. States pay part of it too." },
      { name: "Veterans", value: 416, why: "This pays for hospitals, benefits and college for people who served." },
      { name: "Food programs", value: 137, why: "This includes SNAP and school lunches." },
      { name: "Department of Education", short: "Education", value: 75, why: "Most money for public schools comes from states and towns." }
    ],
    ask: { prompt: "What does it mean that much of this spending is mandatory?", options: ["Laws already on the books require it each year", "Congress has to vote on it every month", "The president decides the amount alone", "It is paid for by state taxes"], why: "Social Security, Medicare and Medicaid go to everyone who qualifies. Congress votes each year on the rest, such as the military and schools." }
  },
  {
    topic: "9.2", name: "Where the federal government’s money came from", value: "$#", unit: "billion", when: "fiscal year 2026",
    credit: "Congressional Budget Office, Monthly Budget Review: Summary for Fiscal Year 2026",
    think: "Look at your own paycheck for a clue. The government also spent more than it took in, so part of the money was borrowed.",
    items: [
      { name: "Income taxes from people", short: "Income tax", value: 2846, why: "This is the largest source, and most of it comes out of paychecks." },
      { name: "Borrowing", value: 1992, why: "This is the deficit. It’s the gap between what the government spent and what it took in." },
      { name: "Payroll taxes", value: 1812, why: "These are the Social Security and Medicare taxes that workers and companies pay." },
      { name: "Income taxes from corporations", short: "Corporate tax", value: 381, why: "Companies pay tax on their profits." },
      { name: "Tariffs", value: 173, why: "These are taxes on goods that come from other countries." }
    ],
    ask: { prompt: "What is the difference between the deficit and the debt?", options: ["The deficit is one year’s gap, and the debt is the total owed", "The deficit is owed to states, and the debt is owed to banks", "The debt is one year’s gap, and the deficit is the total owed", "They are two names for the same thing"], why: "Each year’s deficit gets added to the debt, and the government pays interest on all of it." }
  },
  {
    topic: "9.4", name: "Federal income tax owed for the year", value: "$#", unit: "in federal income tax", when: "2027",
    credit: "Worked out with 2027 tax rates and the standard deduction, before any credits",
    think: "Subtract the standard deduction first. It’s $16,600 for a single person and twice that for a married couple. Only what’s left gets taxed, starting at 10%.",
    items: [
      { name: "Single adult who earned $90,000", short: "Single, $90,000", value: 10690, why: "Some of the income falls in the 22% bracket, but the whole bill is only about 12% of the pay." },
      { name: "Single adult who earned $60,000", short: "Single, $60,000", value: 4952, why: "The taxable part is $43,400, taxed at 10% and then 12%." },
      { name: "Single adult who earned $40,000", short: "Single, $40,000", value: 2552, why: "The taxable part is $23,400." },
      { name: "Married couple who earned $50,000", short: "Couple, $50,000", value: 1680, why: "Their standard deduction is $33,200, so they owe less than a single person who earned $40,000." },
      { name: "Single adult who earned $25,000", short: "Single, $25,000", value: 840, why: "Only $8,400 gets taxed, all of it at 10%." },
      { name: "Teen who earned $14,000 at a job", short: "Teen, $14,000", value: 0, why: "The pay is less than the standard deduction. Social Security and Medicare still came out of each check." }
    ],
    ask: { prompt: "A teen earned $4,000 last summer and had $150 in federal income tax taken out. Why should they file a tax return?", options: ["To get the $150 back", "To avoid paying Social Security", "To pay the other $600 they owe", "To raise their credit score"], why: "They owe no federal income tax, but the government sends the money back only if they file." }
  },
  {
    topic: "9.5", name: "Tax refund", value: "$#", unit: "back", when: "",
    credit: "Made-up workers. Worked out as tax taken out minus tax owed",
    think: "A refund is your own money coming back. You get one when more was taken out of your checks than you owed. A big paycheck doesn’t mean a big refund.",
    items: [
      { name: "$4,100 taken out, $1,950 owed", short: "$4,100, owed $1,950", value: 2150, why: "That’s about $180 a month that could have been in each paycheck." },
      { name: "$1,500 taken out, $300 owed", short: "$1,500, owed $300", value: 1200, why: "Only a little was owed, so most of it comes back." },
      { name: "$900 taken out, $0 owed", short: "$900, owed $0", value: 900, why: "This worker earned less than the standard deduction and gets all of it back." },
      { name: "$5,600 taken out, $4,952 owed", short: "$5,600, owed $4,952", value: 648, why: "This worker had the most taken out, but owed most of it." },
      { name: "$3,000 taken out, $2,552 owed", short: "$3,000, owed $2,552", value: 448, why: "The amount taken out was close to the amount owed." },
      { name: "$2,000 taken out, $1,680 owed", short: "$2,000, owed $1,680", value: 320, why: "This is close to even, so the money was in the paychecks all year." }
    ],
    ask: { prompt: "Which form tells your company how much tax to take out of each check?", options: ["The W-4", "The W-2", "The 1040", "The I-9"], why: "You fill out a W-4 when you start a job. The W-2 comes in January and shows what you earned, and the 1040 is the tax return." }
  }
]);
