// Figures for Skyline. Personal Finance, Unit 4: Types of Credit. Format: content/README.md, "Figures"
// Rates change. Check the first set and the auto loan set once a year, and change "when" with them.
addFigures("personal-finance", 4, [
  {
    topic: "4.1", name: "Typical interest rate (APR)", value: "#%", unit: "a year", when: "fall 2026",
    credit: "Federal Reserve G.19, December 2026; Freddie Mac, December 17, 2026; US Department of Education, 2026–27; NCUA",
    think: "Lenders charge more when they take more risk. A secured loan has something the lender can take back, such as a house or a car. An unsecured loan has nothing behind it.",
    items: [
      { name: "Federal student loan for undergraduates", short: "Student loan (federal)", value: 6.5, why: "The government sets this rate each year, and your credit score doesn’t change it." },
      { name: "30-year mortgage", value: 7.2, why: "The house backs the loan, so the lender takes less risk." },
      { name: "New car loan, 5 years", short: "New car loan", value: 7.5, why: "The lender can take the car back if payments stop." },
      { name: "Parent PLUS student loan", short: "Parent PLUS loan", value: 9.1, why: "It is a federal loan for parents, and its rate is set higher than the one for students." },
      { name: "Personal loan, 2 years", short: "Personal loan", value: 11.9, why: "Most personal loans are unsecured, so the rate is higher." },
      { name: "Credit card", value: 21.2, why: "It is unsecured and open-ended, so you can borrow again and again." },
      { name: "Payday alternative loan", value: 28, why: "This is the most a federal credit union can charge for one. It is still far below a payday loan." }
    ],
    ask: { prompt: "Why do mortgages usually have lower rates than credit cards?", options: ["The house secures the loan, so the lender risks less", "Mortgages are paid back faster than credit cards", "Credit cards are only for people with low scores", "Mortgage lenders don’t check your credit"], why: "If a borrower stops paying a mortgage, the lender can take the house. A credit card company has nothing to take back." }
  },
  {
    topic: "4.5", name: "Average car loan rate, by credit score", value: "#%", unit: "APR", when: "spring 2026",
    credit: "Experian, second quarter of 2026",
    think: "Two things matter here: the borrower’s credit score and the car. A lower score looks riskier to a lender, and so does a used car.",
    items: [
      { name: "New car, score of 781 or more", short: "New car, 781+", value: 4.4, why: "Top scores get the best offers." },
      { name: "New car, score of 661 to 780", short: "New car, 661–780", value: 6.2, why: "This is still a good score." },
      { name: "New car, score of 601 to 660", short: "New car, 601–660", value: 9.7, why: "Below about 660, rates start to climb quickly." },
      { name: "New car, score of 501 to 600", short: "New car, 501–600", value: 13.5, why: "This is called subprime, and lenders charge more for the risk." },
      { name: "New car, score of 500 or less", short: "New car, 500 or less", value: 16.1, why: "Late or missed payments in the past make this borrower look risky." },
      { name: "Used car, score of 781 or more", short: "Used car, 781+", value: 6.3, why: "Even with a top score, a used car loan costs more than a new one." },
      { name: "Used car, score of 661 to 780", short: "Used car, 661–780", value: 8.8, why: "The score is good, but used cars are worth less if the lender has to take one back." },
      { name: "Used car, score of 601 to 660", short: "Used car, 601–660", value: 13.9, why: "A middle score and a used car both push the rate up." },
      { name: "Used car, score of 501 to 600", short: "Used car, 501–600", value: 19.1, why: "This is close to what a credit card charges." },
      { name: "Used car, score of 500 or less", short: "Used car, 500 or less", value: 21.6, why: "It has both kinds of risk, so it has the highest rate here." }
    ],
    ask: { prompt: "You’re buying a car next year. What would do the most to lower your rate?", options: ["Paying every bill on time to raise your credit score", "Picking the longest loan the dealer offers", "Taking the dealer’s first offer without comparing", "Buying an older used car instead of a new one"], why: "Payment history counts more than anything else in your score, and the averages show how much a higher score saves." }
  },
  {
    topic: "4.4", name: "Total interest on a $20,000 loan", value: "$#", unit: "in interest", when: "",
    credit: "Worked out with the standard loan payment formula, monthly payments",
    think: "Interest builds up every month you still owe money. So the rate matters, and so does how long you take to pay it back.",
    items: [
      { name: "2 years at 5%", value: 1058, why: "It has a short term and a low rate, so interest has little time to build." },
      { name: "3 years at 5%", value: 1579, why: "That’s about $500 more than a 2-year loan at the same rate." },
      { name: "3 years at 7%", value: 2232, why: "That’s about $650 more than a 3-year loan at 5%." },
      { name: "5 years at 7%", value: 3761, why: "That’s about $1,500 more than a 3-year loan at the same rate." },
      { name: "7 years at 5%", value: 3745, why: "The rate is low, but seven years is a long time to pay interest." },
      { name: "6 years at 7%", value: 4551, why: "The long term makes a normal rate expensive." },
      { name: "4 years at 12%", value: 5280, why: "At this rate, four years costs about as much as seven years at 7%." },
      { name: "7 years at 7%", value: 5356, why: "That is more than twice the interest on a 3-year loan at the same rate." },
      { name: "7 years at 12%", value: 9657, why: "A high rate and a long term together add almost half of what you borrowed." }
    ],
    ask: { prompt: "Two loans have the same amount and the same rate. One lasts 3 years and one lasts 7. What’s true?", options: ["The 7-year loan costs more in total", "The 3-year loan costs more in total", "Both loans cost the same in total", "The 7-year loan has a higher monthly payment"], why: "A longer loan spreads out the payments, so each one is smaller. But you pay interest for more months, so the total is higher." }
  },
  {
    topic: "4.4", name: "Monthly payment on a $20,000 loan", value: "$#", unit: "a month", when: "",
    credit: "Worked out with the standard loan payment formula",
    think: "This one is the monthly payment, not the total cost. Spreading a loan over more months makes each payment smaller, even though you pay more in the end.",
    items: [
      { name: "2 years at 5%", value: 877, why: "There are only 24 payments, so each one is large." },
      { name: "3 years at 12%", value: 664, why: "The high rate adds about $65 a month compared with 5%." },
      { name: "3 years at 5%", value: 599, why: "There are 36 payments to spread the loan over." },
      { name: "4 years at 12%", value: 527, why: "Four years of payments keep each one smaller, even at a high rate." },
      { name: "4 years at 5%", value: 461, why: "This is close to half of the 2-year payment." },
      { name: "5 years at 7%", value: 396, why: "There are 60 payments, a common length for a car loan." },
      { name: "7 years at 12%", value: 353, why: "The payment looks low, but this loan costs almost $9,700 in interest." },
      { name: "7 years at 5%", value: 283, why: "It has the most payments and a low rate, so each payment is small." }
    ],
    ask: { prompt: "A dealer says, “I can get your payment down to $300.” What should you ask first?", options: ["How many months the loan would last", "What color choices the car comes in", "Whether the payment is due on a Friday", "How many cars the dealer sold this month"], why: "The easiest way to shrink a payment is to stretch out the loan, and that raises the total you pay." }
  },
  {
    topic: "4.3", name: "Interest paid on a $1,500 card balance at 22%", value: "$#", unit: "in interest", when: "",
    credit: "Worked out month by month, with no new purchases or fees",
    think: "A credit card charges interest on whatever you still owe. The more you pay each month, the less is left to charge interest on.",
    items: [
      { name: "Paying it in full by the due date", short: "Paid in full", value: 0, why: "Most cards charge no interest on purchases if you pay the whole statement on time." },
      { name: "Paying $300 a month", short: "$300 a month", value: 88, why: "The balance is gone in 6 months." },
      { name: "Paying $150 a month", short: "$150 a month", value: 172, why: "The balance is gone in about a year." },
      { name: "Paying $100 a month", short: "$100 a month", value: 270, why: "It takes a year and a half." },
      { name: "Paying $75 a month", short: "$75 a month", value: 386, why: "It takes a little over 2 years." },
      { name: "Paying $50 a month", short: "$50 a month", value: 698, why: "It takes almost 4 years, and the interest is nearly half of what you spent." },
      { name: "Paying $40 a month", short: "$40 a month", value: 1061, why: "It takes over 5 years. That’s almost 2 years longer than paying $50 a month." }
    ],
    ask: { prompt: "Why does paying only a little each month cost so much?", options: ["Most of each payment goes to interest, so the balance drops slowly", "The card company raises the price of what you bought", "The card adds a late fee every time you pay", "Interest is charged only on the first month"], why: "At 22%, the first month’s interest on $1,500 is about $27. A $40 payment takes only about $13 off what you owe." }
  },
  {
    topic: "4.6", name: "Yearly rate (APR) on fast cash", value: "#%", unit: "a year", when: "2026",
    credit: "Federal Trade Commission; NCUA; Federal Reserve G.19. Payday rates are worked out from the fee on a two-week loan",
    think: "A small fee can hide a huge rate. A payday loan lasts about two weeks, so its fee would be charged about 26 times in a year.",
    items: [
      { name: "Credit card", value: 21, why: "It isn’t cheap, but it is far below a payday loan." },
      { name: "Payday loan, $10 fee per $100", short: "Payday, $10 per $100", value: 261, why: "This is the low end of payday fees." },
      { name: "Car title loan", value: 300, why: "The fee is often 25% a month, and you can lose your car." },
      { name: "Payday loan, $15 fee per $100", short: "Payday, $15 per $100", value: 391, why: "This is a typical payday loan." },
      { name: "Payday loan, $20 fee per $100", short: "Payday, $20 per $100", value: 521, why: "That’s only $5 more than the usual fee, but it adds 130 points to the rate." },
      { name: "Payday loan, $30 fee per $100", short: "Payday, $30 per $100", value: 782, why: "This is the high end of what lenders usually charge." },
      { name: "The most a lender can charge most people in the military", short: "Military limit", value: 36, why: "The Military Lending Act caps most loans to service members at 36%." }
    ],
    ask: { prompt: "What usually makes a payday loan so hard to escape?", options: ["Paying a new fee every two weeks without paying down the loan", "Having to put your house up as security for the loan", "Waiting several years before you’re allowed to pay it off", "Losing your bank account as soon as you borrow"], why: "Each rollover costs another fee, and you still owe the full amount you borrowed." }
  },
  {
    topic: "4.5", name: "Total interest on a $300,000 mortgage", value: "$#,000", unit: "in interest", when: "",
    credit: "Worked out with the standard loan payment formula, monthly payments",
    think: "A mortgage is large and lasts for years, so small changes make a big difference. Compare the length of the loan first, then the rate.",
    items: [
      { name: "15 years at 6%", value: 156, why: "It has a short term and a low rate, so it costs the least here." },
      { name: "15 years at 7%", value: 185, why: "That’s about $29,000 more than the same loan at 6%." },
      { name: "20 years at 7%", value: 258, why: "That’s more than $70,000 above a 15-year loan at the same rate." },
      { name: "30 years at 6%", value: 348, why: "The interest is more than the $300,000 borrowed." },
      { name: "30 years at 7%", value: 419, why: "It costs more than twice as much interest as the 15-year loan at 7%." },
      { name: "30 years at 8%", value: 492, why: "Two points over 30 years add more than $140,000 compared with 6%." }
    ],
    ask: { prompt: "A 15-year mortgage costs far less interest. Why do most buyers still pick 30 years?", options: ["The monthly payment is lower", "The interest rate is always lower", "The bank pays part of the loan", "No down payment is needed"], why: "Spreading the loan over 30 years makes the payment easier to fit in a budget, but the total cost is much higher." }
  }
]);
