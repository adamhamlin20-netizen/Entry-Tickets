// Figures for Skyline. Personal Finance, NGPF Unit 11 (Consumer Skills). Format: content/README.md, "Figures"
// Update each year: fraud and identity theft (Federal Trade Commission, Consumer Sentinel Network Data Book)
addFigures("personal-finance", 11, [
  {
    topic: "11.2", name: "What a “free” trial costs in the first year", value: "$#", unit: "in the first year", when: "",
    credit: "Made-up offers. Worked out for someone who forgets to cancel",
    think: "Companies count on you to forget. Find the price after the trial, then multiply it by the months or weeks that are left.",
    items: [
      { name: "$1 for 3 months, then $30 a month", short: "$1, then $30 a month", value: 271, why: "Nine months at $30 is $270, plus the first dollar." },
      { name: "Free month, then $20 a month", short: "Then $20 a month", value: 220, why: "You’d pay for 11 months." },
      { name: "Only 50 cents a day", short: "50 cents a day", value: 183, why: "It sounds tiny, but there are 365 days in a year." },
      { name: "$12 a month with no trial", short: "$12 a month", value: 144, why: "It isn’t free, but it costs less than most of the trials." },
      { name: "Free month, then $90 for the year", short: "Then $90 a year", value: 90, why: "It’s the cheapest here, but the whole $90 hits at once." }
    ],
    ask: { prompt: "A site lets you sign up in one click, but you have to call to cancel. What is this called?", options: ["A dark pattern", "A warranty", "A rebate", "Comparison shopping"], why: "Dark patterns are designs that push you into spending. Set a reminder to cancel before you start any trial." }
  },
  {
    topic: "11.3", name: "Price per ounce of cereal", value: "#¢", unit: "an ounce", when: "",
    credit: "Made-up prices. Worked out as price divided by ounces",
    think: "The unit price lets you compare boxes of different sizes. The biggest box or the one on sale isn’t always the best deal.",
    items: [
      { name: "8 ounces for $2.40, on sale", short: "8 oz, $2.40", value: 30, why: "It has a sale sign and a low price, but it costs the most for each ounce." },
      { name: "12 ounces for $3.00", short: "12 oz, $3.00", value: 25, why: "Small boxes usually cost more for each ounce." },
      { name: "64 ounces for $14.08", short: "64 oz, $14.08", value: 22, why: "The giant size costs more for each ounce than the 40-ounce box." },
      { name: "24 ounces for $4.80", short: "24 oz, $4.80", value: 20, why: "It beats the giant size." },
      { name: "40 ounces for $7.20", short: "40 oz, $7.20", value: 18, why: "It’s a good price if you’ll eat it all before it goes stale." },
      { name: "16 ounces for $2.40, store brand", short: "16 oz, store brand", value: 15, why: "The store brand is often made in the same kind of factory, with no ads to pay for." }
    ],
    ask: { prompt: "Where can you usually find the unit price in a store?", options: ["In small print on the shelf tag", "On the back of your receipt", "On the company’s website only", "Under the lid of the box"], why: "Many stores print it on the tag. If they don’t, divide the price by the size on your phone." }
  },
  {
    topic: "11.3", name: "What you’d really pay for the jacket", value: "$#", unit: "in the end", when: "",
    credit: "Made-up sales on the same jacket. Worked out before tax",
    think: "A big discount sign isn’t the same as a low price. Work out the final price, and add shipping if there is any.",
    items: [
      { name: "$100, 30% off, then 10% off at checkout", short: "$100, two discounts", value: 63, why: "The second 10% comes off $70, not $100. The two together aren’t 40%." },
      { name: "$50 with no sale, plus $8 shipping", short: "$50 plus shipping", value: 58, why: "Shipping can wipe out a good price." },
      { name: "$72 at 25% off", value: 54, why: "A quarter of $72 is $18." },
      { name: "$80 at 40% off", value: 48, why: "It’s the biggest discount, but it started high." },
      { name: "$45 with no sale", value: 45, why: "It has no sale sign, and it still beats almost all of the others." },
      { name: "$50 with a 20% off coupon", short: "$50, 20% coupon", value: 40, why: "Look for a coupon code before you pay." }
    ],
    ask: { prompt: "A tag says “Was $120, now $60. Today only!” What should you do first?", options: ["Check what other stores charge for it", "Buy it now, before the sale ends", "Buy two, since you save $60 each", "Ask to pay the old price"], why: "Some stores raise the “was” price to make a sale look better. A countdown is there to keep you from checking." }
  },
  {
    topic: "11.4", name: "Identity theft reports", unit: "reports", when: "2024",
    credit: "Federal Trade Commission, Consumer Sentinel Network Data Book 2024",
    think: "Identity theft is when someone uses your information as if they were you. What would a thief want most: a way to spend, a loan, or your government benefits?",
    items: [
      { name: "Credit cards", value: 449032, why: "Thieves use a stolen card number or open a new card in your name." },
      { name: "Loans and leases", short: "Loans", value: 176400, why: "Thieves take out a loan in your name and leave you with the bill." },
      { name: "Bank accounts", value: 114608, why: "Thieves break into your account or open a new one." },
      { name: "Jobs and taxes", value: 87470, why: "Thieves file a tax return in your name to take the refund." },
      { name: "Government benefits and documents", short: "Government", value: 70332, why: "Thieves apply for benefits with someone else’s Social Security number." }
    ],
    ask: { prompt: "What is the strongest way to stop thieves from opening new accounts in your name?", options: ["Freeze your credit, which is free", "Use the same password on every site", "Close all of your bank accounts", "Carry your Social Security card with you"], why: "A freeze keeps lenders from seeing your credit report, so a thief can’t get approved. You can lift it when you need a loan." }
  },
  {
    topic: "11.5", name: "Money lost to scams, by how they started", value: "$#", unit: "million lost", when: "2024",
    credit: "Federal Trade Commission, Consumer Sentinel Network Data Book 2024",
    think: "This is the total amount people lost, not the number of scams. Where do people spend a lot of time and trust what they see?",
    items: [
      { name: "Social media", value: 1858, why: "Scammers buy ads and pretend to be friends, stores or investment experts." },
      { name: "Websites and apps", value: 976, why: "Fake stores and fake investment apps can look real." },
      { name: "Phone calls", value: 948, why: "Callers pretend to be a bank, the IRS or a relative in trouble." },
      { name: "Email", value: 502, why: "It’s the most common way scammers make contact, but most people delete those." },
      { name: "Texts", value: 470, why: "Fake package notices and bank alerts come this way." },
      { name: "Online ads and pop-ups", short: "Ads and pop-ups", value: 246, why: "A pop-up says your computer has a virus and gives you a number to call." },
      { name: "Mail", value: 90, why: "It’s slow and costs money to send, so scammers use it less." }
    ],
    ask: { prompt: "A text says your bank account is locked and gives you a link. What should you do?", options: ["Call the number on the back of your card", "Click the link and sign in quickly", "Reply with your account number", "Send the code they text you next"], why: "Go to the bank yourself instead of using a link or number that someone sent you. A real bank won’t ask for your code." }
  },
  {
    topic: "11.5", name: "Typical loss for each kind of scam", value: "$#", unit: "lost by a typical victim", when: "2024",
    credit: "Federal Trade Commission, Consumer Sentinel Network Data Book 2024, median loss",
    think: "These are medians for people who lost money. A scam that people report the most isn’t always the one that costs each person the most.",
    items: [
      { name: "Investment scams", short: "Investing", value: 9196, why: "They promise big profits with no risk, and many ask for cryptocurrency." },
      { name: "Job scams", value: 2250, why: "Fake companies send a bad check or ask you to pay for training." },
      { name: "Debt relief scams", short: "Debt relief", value: 1500, why: "They charge a fee up front and then do nothing about the debt." },
      { name: "Prize and lottery scams", short: "Fake prizes", value: 1000, why: "A real prize never asks you to pay first." },
      { name: "Imposter scams", short: "Imposters", value: 800, why: "Someone pretends to be the government, a company or a relative. People report these the most." },
      { name: "Health care scams", short: "Health care", value: 283, why: "These include fake cures and fake health plans." },
      { name: "Online shopping scams", short: "Shopping", value: 130, why: "The item never comes, but each loss is smaller." }
    ],
    ask: { prompt: "Which request is the clearest sign of a scam?", options: ["Pay with gift cards right now", "Bring two forms of ID to the office", "Sign the form and keep a copy", "Pay by credit card at the counter"], why: "Gift cards, wire transfers and cryptocurrency are almost impossible to get back. No real company or agency asks to be paid in gift cards." }
  }
]);
