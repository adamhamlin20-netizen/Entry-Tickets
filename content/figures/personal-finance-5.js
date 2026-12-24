// Figures for Skyline. Personal Finance, NGPF Unit 5 (Managing Credit). Format: content/README.md, "Figures"
// Update each year: average balances and car loan rates (Experian)
addFigures("personal-finance", 5, [
  {
    topic: "5.1", name: "Average balance, by type of debt", value: "$#", unit: "owed", when: "September 2025",
    credit: "Experian",
    think: "What did the money pay for? Big purchases mean big balances. Mortgages aren’t here because they’re far larger than the rest, at about $261,000.",
    items: [
      { name: "Home equity line of credit", short: "Home equity line", value: 49517, why: "Homeowners borrow against the value of their house, often to fix it up." },
      { name: "Student loans", value: 33255, why: "Several years of college can add up to a lot of borrowing." },
      { name: "Car loan", value: 24731, why: "Cars cost a lot, but people pay the loan down every month." },
      { name: "Personal loan", value: 19333, why: "People often use these to combine other debts into one payment." },
      { name: "Credit cards", value: 6768, why: "The balance is smaller, but the interest rate is usually much higher." },
      { name: "Store credit cards", value: 1190, why: "These have low limits, but some of the highest interest rates." }
    ],
    ask: { prompt: "Credit cards have a smaller balance than most debts here. Why can they still be a serious problem?", options: ["Their interest rates are much higher", "They have to be paid off within a year", "They can’t be paid early", "They are backed by your house"], why: "Card rates are often above 20%, so even a small balance grows quickly if you only pay the minimum." }
  },
  {
    topic: "5.1", name: "Cost of paying off $8,000 in two years", value: "$#", unit: "in interest or fees", when: "",
    credit: "Worked out with 24 equal payments. Made-up offers, with rates like the ones lenders advertise",
    think: "Consolidating means moving debts into one new loan. It helps only if the new loan costs less. Look at the rate, and watch for fees.",
    items: [
      { name: "High-cost online loan at 36%", short: "Online loan, 36%", value: 3337, why: "Some lenders advertise to people with low scores and charge far more than a card." },
      { name: "Store card at 30%", short: "Store card, 30%", value: 2735, why: "Store cards often have higher rates than regular credit cards." },
      { name: "Credit card at 22%", short: "Credit card, 22%", value: 1961, why: "This is close to a typical card rate." },
      { name: "Personal loan at 12%", short: "Personal loan, 12%", value: 1038, why: "Moving card debt here cuts the cost roughly in half." },
      { name: "Credit union loan at 9%", short: "Credit union, 9%", value: 771, why: "Credit unions belong to their members and often charge lower rates." },
      { name: "Balance transfer at 0% with a 3% fee", short: "Balance transfer, 0%", value: 240, why: "There’s no interest for the two years, but the 3% fee costs $240." }
    ],
    ask: { prompt: "What should you check before you consolidate your debts?", options: ["That the new rate and fees cost less than you pay now", "That the new loan has the longest time to pay", "That the new payment starts as late as possible", "That your old cards can still be used right away"], why: "A longer loan can lower the payment but raise the total cost. Running up the old cards again leaves you with even more debt." }
  },
  {
    topic: "5.1", name: "Interest on a $5,000 credit card balance", value: "$#", unit: "in total interest", when: "",
    credit: "Worked out at 22% interest with the same payment every month and no new charges",
    think: "At 22%, the first month’s interest is about $92. Anything you pay above that brings the balance down. What happens if you pay just a little more than $92?",
    items: [
      { name: "Paying $110 a month", short: "$110 a month", value: 5849, why: "It takes more than 8 years, and the interest is more than the $5,000 you borrowed." },
      { name: "Paying $125 a month", short: "$125 a month", value: 4095, why: "Just $15 more a month saves about $1,750. It takes a little over 6 years." },
      { name: "Paying $150 a month", short: "$150 a month", value: 2798, why: "It takes a little over 4 years." },
      { name: "Paying $200 a month", short: "$200 a month", value: 1750, why: "It takes a little under 3 years." },
      { name: "Paying $250 a month", short: "$250 a month", value: 1286, why: "It takes a little over 2 years." },
      { name: "Paying $300 a month", short: "$300 a month", value: 1022, why: "It takes a little under 2 years." },
      { name: "Paying $500 a month", short: "$500 a month", value: 574, why: "The debt is gone in a year." }
    ],
    ask: { prompt: "Why does paying a little more each month save so much?", options: ["The extra all goes to the balance, so interest shrinks", "The bank lowers your rate when you pay more", "Interest is charged only on the first payment", "The extra payment removes old late fees"], why: "Once the month’s interest is covered, every extra dollar lowers the balance. A lower balance means less interest next month." }
  },
  {
    topic: "5.1", name: "One year of interest on each debt", value: "$#", unit: "in interest", when: "",
    credit: "Made-up debts. Worked out as balance × interest rate for one year with no payments",
    think: "Multiply the balance by the rate. The biggest debt doesn’t always cost the most. The debt avalanche pays off the highest rate first, and the debt snowball pays off the smallest balance first.",
    items: [
      { name: "Credit card: $6,000 at 24%", short: "Credit card", value: 1440, why: "The high rate makes it cost more than a loan more than three times its size." },
      { name: "Student loan: $20,000 at 6%", short: "Student loan", value: 1200, why: "It’s a big balance, but the rate is low." },
      { name: "Car loan: $12,000 at 7%", short: "Car loan", value: 840, why: "Cars are collateral, which keeps the rate lower than a card’s." },
      { name: "Personal loan: $5,000 at 12%", short: "Personal loan", value: 600, why: "The rate is about half of what the credit card charges." },
      { name: "Store card: $1,500 at 30%", short: "Store card", value: 450, why: "It has the highest rate, so the avalanche method pays it off first." },
      { name: "Loan from a relative: $1,000 at 3%", short: "Family loan", value: 30, why: "It’s the smallest balance, so the snowball method pays it off first." }
    ],
    ask: { prompt: "Which method of paying off debt costs the least interest?", options: ["Avalanche: pay the highest rate first", "Snowball: pay the smallest balance first", "Pay the largest balance first", "Pay the same extra amount on every debt"], why: "Every extra dollar saves the most where the rate is highest. The snowball costs more, but quick wins help some people stick with it." }
  },
  {
    topic: "5.3", name: "Interest on a $25,000 car loan, by credit score", value: "$#", unit: "in total interest", when: "2026",
    credit: "Worked out for 5 years at average rates from Experian, spring 2026",
    think: "Lenders charge more when they think a loan is risky. A lower score raises the rate. So does a used car, because it’s worth less if the lender has to take it back.",
    items: [
      { name: "New car, score of 781 or more", short: "New, 781+", value: 2903, why: "The average rate for these borrowers was about 4.4%." },
      { name: "New car, score of 661 to 780", short: "New, 661 to 780", value: 4104, why: "The average rate for these borrowers was about 6.2%." },
      { name: "Used car, score of 661 to 780", short: "Used, 661 to 780", value: 5999, why: "The average rate for these borrowers was about 8.8%." },
      { name: "New car, score of 601 to 660", short: "New, 601 to 660", value: 6657, why: "The average rate for these borrowers was about 9.7%." },
      { name: "New car, score of 501 to 600", short: "New, 501 to 600", value: 9530, why: "The average rate for these borrowers was about 13.5%." },
      { name: "Used car, score of 601 to 660", short: "Used, 601 to 660", value: 9848, why: "The average rate for these borrowers was about 13.9%." },
      { name: "Used car, score of 501 to 600", short: "Used, 501 to 600", value: 13993, why: "The average rate for these borrowers was about 19.1%." },
      { name: "Used car, score of 500 or less", short: "Used, 500 or less", value: 16105, why: "At about 21.6%, the interest is almost two thirds of what was borrowed." }
    ],
    ask: { prompt: "What would do the most to raise a low credit score before buying a car?", options: ["Paying every bill on time and lowering card balances", "Applying for several new credit cards", "Closing your oldest credit card", "Checking your own credit report less often"], why: "Payment history and the amount you owe count the most. Checking your own report never lowers your score." }
  },
  {
    topic: "5.4", name: "Credit utilization on a card", value: "#%", unit: "of the limit", when: "",
    credit: "Made-up cards. Worked out as balance ÷ credit limit",
    think: "Utilization is how much of your limit you’re using. Divide the balance by the limit. A big balance on a big limit can be a smaller share than a small balance on a small limit.",
    items: [
      { name: "Owing $450 with a $500 limit", short: "$450 of $500", value: 90, why: "The balance is small, but the card is almost maxed out." },
      { name: "Owing $600 with an $800 limit", short: "$600 of $800", value: 75, why: "Three quarters of the limit is used up." },
      { name: "Owing $900 with a $1,500 limit", short: "$900 of $1,500", value: 60, why: "More than half of the limit is used." },
      { name: "Owing $1,500 with a $5,000 limit", short: "$1,500 of $5,000", value: 30, why: "This is right at the 30% that experts often say to stay under." },
      { name: "Owing $2,000 with a $10,000 limit", short: "$2,000 of $10,000", value: 20, why: "It’s the largest balance in the group, but the limit is large too." },
      { name: "Owing $200 with a $2,000 limit", short: "$200 of $2,000", value: 10, why: "Staying this low helps a credit score." },
      { name: "Owing $300 with a $7,500 limit", short: "$300 of $7,500", value: 4, why: "Only a small slice of the limit is used." }
    ],
    ask: { prompt: "Your first card has a $500 limit. What is the best way to build credit with it?", options: ["Charge a little and pay it all on time each month", "Charge the full $500 and pay the minimum", "Keep it in a drawer and never use it", "Open three more cards in the same month"], why: "Small charges paid on time build a good payment history and keep your utilization low." }
  }
]);
