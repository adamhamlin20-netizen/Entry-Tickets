// Figures for Skyline. Personal Finance, NGPF Unit 6 (Paying for College). Format: content/README.md, "Figures"
// Update each year: tuition and aid (College Board), the federal loan rate, weekly pay (BLS)
addFigures("personal-finance", 6, [
  {
    topic: "6.1", name: "Tuition and fees for one year", value: "$#", unit: "a year", when: "2026–27",
    credit: "College Board, Trends in College Pricing 2026",
    think: "The published price is the sticker price. The net price is what students pay on average after grants and scholarships. Which gap do you think is bigger, public or private?",
    items: [
      { name: "Private college, published price", short: "Private, sticker", value: 46350, why: "This is the highest sticker price, but few students pay all of it." },
      { name: "Public university in another state, published price", short: "Out of state, sticker", value: 32730, why: "States charge more to students whose families don’t pay taxes there." },
      { name: "Private college, average net price", short: "Private, net", value: 17280, why: "Private colleges give large grants, so the average student pays far less than the sticker price." },
      { name: "Public university in your state, published price", short: "In state, sticker", value: 12290, why: "State taxes help pay the cost for students who live there." },
      { name: "Community college, published price", short: "Community, sticker", value: 4210, why: "This is the lowest sticker price, and credits can often transfer to a university." },
      { name: "Public university in your state, average net price", short: "In state, net", value: 1920, why: "Grants cover most of the tuition. Students still have to pay for housing and food." }
    ],
    ask: { prompt: "What is the best number to use when you compare colleges?", options: ["The net price, after grants and scholarships", "The published price on the website", "The monthly payment on the largest loan", "The price that students paid ten years ago"], why: "The net price is what your family would really pay. Every college has a net price calculator on its website." }
  },
  {
    topic: "6.3", name: "Money that helped students pay for college", value: "$#", unit: "billion", when: "2025–26",
    credit: "College Board, Trends in Student Aid 2026. Undergraduate and graduate students",
    think: "Grants and scholarships are gifts. Loans have to be paid back. Which groups give the most, and which of these would you rather have?",
    items: [
      { name: "Federal loans", value: 89.6, why: "Students and parents have to pay this money back with interest." },
      { name: "Grants from colleges", short: "College grants", value: 88.9, why: "Colleges give more grant money than anyone else, so ask each school what it offers." },
      { name: "Federal grants", value: 58.5, why: "This includes Pell Grants, which you get by filling out the FAFSA." },
      { name: "Grants from states", short: "State grants", value: 18.6, why: "Most states have programs for students who live there." },
      { name: "Private and other loans", short: "Private loans", value: 15.4, why: "These often need a cosigner and have fewer protections." },
      { name: "Education tax benefits", short: "Tax benefits", value: 10.6, why: "Families get this back when they file their taxes." },
      { name: "Work-study", value: 1.2, why: "Students earn it at a part-time job. Not every school has enough for everyone who qualifies." }
    ],
    ask: { prompt: "Which kind of aid should you use first?", options: ["Grants and scholarships", "Private loans", "Unsubsidized federal loans", "Credit cards"], why: "You don’t pay back grants or scholarships. After that comes work-study, then federal loans, with private loans last." }
  },
  {
    topic: "6.4", name: "Interest built up by graduation day", value: "$#", unit: "in interest", when: "",
    credit: "Worked out with simple interest at 6.5% for a student who finishes in four years",
    think: "The government pays the interest on a subsidized loan while you’re in school. On an unsubsidized loan it starts building the day you borrow. Multiply the loan by the rate and by the years.",
    items: [
      { name: "$5,500 unsubsidized, borrowed as a freshman", short: "$5,500, freshman", value: 1430, why: "It builds interest for all four years." },
      { name: "$6,500 unsubsidized, borrowed as a sophomore", short: "$6,500, sophomore", value: 1268, why: "The loan is bigger, but it has one year less to grow." },
      { name: "$7,000 unsubsidized, borrowed as a junior", short: "$7,000, junior", value: 910, why: "It has two years to build interest." },
      { name: "$2,000 unsubsidized, borrowed as a freshman", short: "$2,000, freshman", value: 520, why: "It’s a small loan, but it has four years to grow." },
      { name: "$7,000 unsubsidized, borrowed as a senior", short: "$7,000, senior", value: 455, why: "It has only one year to build interest." },
      { name: "$3,500 subsidized, borrowed as a freshman", short: "$3,500 subsidized", value: 0, why: "The government pays the interest while you’re in school." }
    ],
    ask: { prompt: "You’re offered both kinds of federal loan. Which should you take first?", options: ["Subsidized, because no interest builds while you’re in school", "Unsubsidized, because the interest starts sooner", "Unsubsidized, because it doesn’t have to be paid back", "Either one, because they cost the same"], why: "Subsidized loans are for students with financial need. Use all of that offer before you borrow an unsubsidized dollar." }
  },
  {
    topic: "6.5", name: "Interest on a $10,000 loan", value: "$#", unit: "in total interest", when: "",
    credit: "Worked out over 10 years of equal payments. Private rates are examples",
    think: "Every undergraduate gets the same rate on a federal loan. Private lenders set the rate by looking at your credit, or at your cosigner’s.",
    items: [
      { name: "Private loan at 15%, no cosigner", short: "Private, 15%", value: 9360, why: "You’d pay back almost twice what you borrowed." },
      { name: "Private loan at 12%, weak credit", short: "Private, 12%", value: 7217, why: "A lower credit score means a higher rate." },
      { name: "Private loan at 9%, average credit", short: "Private, 9%", value: 5201, why: "It costs about $1,600 more than the federal loan." },
      { name: "Federal loan at 6.5%", short: "Federal, 6.5%", value: 3626, why: "Your credit score doesn’t matter, and you can ask for payments based on your income." },
      { name: "Private loan at 4%, cosigner with top credit", short: "Private, 4%", value: 2149, why: "Few students can get this, and the cosigner has to pay if you don’t." }
    ],
    ask: { prompt: "What does a federal loan offer that most private loans don’t?", options: ["Payments that can be based on your income", "Money that never has to be paid back", "A rate that drops every year", "A limit that is as high as you want"], why: "Federal loans also have ways to pause payments. That protection matters if you lose a job or start with low pay." }
  },
  {
    topic: "6.6", name: "Left to pay after grants", value: "$#", unit: "for one year", when: "",
    credit: "Made-up offers. Worked out as total cost minus grants and scholarships",
    think: "Subtract only the free money. Loans and work-study aren’t gifts, so leave them out. The college with the highest price isn’t always the one that costs you the most.",
    items: [
      { name: "College A: costs $67,000, gives $43,000", short: "College A", value: 24000, why: "It gives the most money, but it still costs the most." },
      { name: "College B: costs $30,000, gives $10,000", short: "College B", value: 20000, why: "The price is lower than most of the others, but so is the grant." },
      { name: "College C: costs $22,000, gives $7,000", short: "College C", value: 15000, why: "It has one of the lowest prices, but some pricier schools cost less after grants." },
      { name: "College D: costs $52,000, gives $38,000", short: "College D", value: 14000, why: "A big scholarship makes an expensive college cheaper than a public one with little aid." },
      { name: "College E: costs $28,000, gives $19,000", short: "College E", value: 9000, why: "A good grant cuts the price by about two thirds." },
      { name: "College F: costs $12,000, gives $7,500", short: "College F", value: 4500, why: "Living at home and going to a community college keeps the cost low." }
    ],
    ask: { prompt: "An award letter lists $6,000 in grants and $8,000 in loans. How much of that is free money?", options: ["$6,000", "$14,000", "$8,000", "$2,000"], why: "Only the grants are free. Some letters add loans to the total, which makes the offer look better than it is." }
  },
  {
    topic: "6.7", name: "Interest on a $30,000 student loan", value: "$#", unit: "in total interest", when: "",
    credit: "Worked out at 6.5% with equal monthly payments",
    think: "The average borrower finishes a four-year degree owing about $30,000. Taking longer makes each payment smaller. What does it do to the total?",
    items: [
      { name: "Paid off in 5 years", short: "5 years", value: 5219, why: "The payment is about $587 a month, which is hard on a first salary." },
      { name: "Paid off in 10 years", short: "10 years", value: 10877, why: "The payment is about $341 a month." },
      { name: "Paid off in 15 years", short: "15 years", value: 17040, why: "The payment is about $261 a month. For new federal loans of this size, 15 years is the standard plan." },
      { name: "Paid off in 20 years", short: "20 years", value: 23681, why: "The payment is about $224 a month." },
      { name: "Paid off in 25 years", short: "25 years", value: 30769, why: "The interest is more than the loan itself." }
    ],
    ask: { prompt: "You start on a 15-year plan, then you get a raise. How can you cut the interest?", options: ["Pay extra toward the balance each month", "Skip a payment and save the money", "Switch to a 25-year plan", "Pay only the interest each month"], why: "You can pay a federal loan early with no penalty. Ask the company to put the extra toward the balance." }
  },
  {
    topic: "6.8", name: "Extra pay each week compared with a high school diploma", value: "$#", unit: "more a week", when: "2025",
    credit: "Worked out from US Bureau of Labor Statistics median weekly pay, full-time workers 25 and over",
    think: "People with only a high school diploma earned $966 a week. These are medians, so half earn more and half earn less. What you study and where you work matter too.",
    items: [
      { name: "Professional degree, such as law or medicine", short: "Professional degree", value: 1328, why: "It takes the most years, and it often means the most debt." },
      { name: "Master’s degree", value: 910, why: "It’s worth more in some fields, such as business and nursing, than in others." },
      { name: "Bachelor’s degree", value: 612, why: "Over a full year that’s about $32,000 more." },
      { name: "Associate’s degree", value: 169, why: "It takes about two years. Some fields, such as dental hygiene, pay far more than this." },
      { name: "Some college, but no degree", short: "Some college", value: 96, why: "Leaving early brings little extra pay, and the loans still have to be paid." }
    ],
    ask: { prompt: "What makes borrowing for college the most risky?", options: ["Taking loans and leaving without a degree", "Going to a college in your own state", "Filling out the FAFSA early", "Choosing a field that is hiring"], why: "You’d have the debt without most of the extra pay. Compare the cost and the graduation rate before you pick a school." }
  }
]);
