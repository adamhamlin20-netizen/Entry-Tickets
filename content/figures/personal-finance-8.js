// Figures for Skyline. Personal Finance, NGPF Unit 8 (Insurance). Format: content/README.md, "Figures"
// Update each year: car insurance (MoneyGeek), people without health insurance (Census)
addFigures("personal-finance", 8, [
  {
    topic: "8.2", name: "Car insurance by age", value: "$#", unit: "a month", when: "2026",
    credit: "MoneyGeek, average for full coverage, November 2026",
    think: "Insurance companies charge more for drivers who are more likely to crash. Who has the most crashes for each mile they drive?",
    items: [
      { name: "Age 16", value: 508, why: "New drivers have the most crashes for each mile. Joining a parent’s policy usually costs less." },
      { name: "Age 20", value: 396, why: "A few years without a crash brings the price down." },
      { name: "Age 25", value: 298, why: "Rates keep dropping through your twenties." },
      { name: "Ages 65 and over", short: "65 and over", value: 155, why: "Rates creep back up as older drivers have more serious crashes." },
      { name: "Ages 26 to 64", short: "26 to 64", value: 125, why: "Drivers with years of experience cost the least to insure." }
    ],
    ask: { prompt: "What could a teen driver do to lower the cost of insurance?", options: ["Join a parent’s policy and ask about a good student discount", "Drive a new sports car instead of an older sedan", "Drop the liability coverage that the state requires", "Pick the lowest deductible on the list"], why: "Many companies give discounts for good grades or a driving class. A higher deductible lowers the price too, if you could afford to pay it." }
  },
  {
    topic: "8.2", name: "Car insurance at age 16, by state", value: "$#", unit: "a month", when: "2026",
    credit: "MoneyGeek, average for full coverage, November 2026",
    think: "Each state makes its own insurance rules. Crowded roads, storms, theft and lawsuits push prices up.",
    items: [
      { name: "Louisiana", value: 1013, why: "It has a lot of injury claims, lawsuits and storms." },
      { name: "Florida", value: 909, why: "It has hurricanes, busy roads and many drivers without insurance." },
      { name: "New Jersey", value: 844, why: "It’s the most crowded state, so there are more cars to hit." },
      { name: "Maryland", value: 776, why: "Many people there drive in heavy city traffic around Washington and Baltimore." },
      { name: "Colorado", value: 636, why: "Hail and car theft raise the price here." },
      { name: "Vermont", value: 289, why: "It’s a small, rural state with little traffic." },
      { name: "Maine", value: 256, why: "Roads are quiet, and insurance companies pay out less." },
      { name: "Hawaii", value: 203, why: "The state doesn’t let companies charge more because of your age." }
    ],
    ask: { prompt: "What is insurance, in simple terms?", options: ["Many people pay a little, so no one has to pay a huge loss alone", "A savings account that pays you back with interest", "A loan you take out after an accident", "A tax that pays for new roads"], why: "This is called sharing risk. Most people pay more than they get back, but no one is ruined by a single bad day." }
  },
  {
    topic: "8.2", name: "What you’d owe after a crash you caused", value: "$#", unit: "from your own pocket", when: "",
    credit: "Made-up crashes. Worked out as the damage minus the policy’s liability limit",
    think: "Liability coverage pays for the harm you cause to other people, up to a limit. Anything past the limit comes from you. A big crash with a big limit can cost you less than a small one with a small limit.",
    items: [
      { name: "$75,000 in damage with a $50,000 limit", short: "$75,000, limit $50,000", value: 25000, why: "It’s the biggest crash, and even a $50,000 limit isn’t enough." },
      { name: "$33,000 in damage with a $15,000 limit", short: "$33,000, limit $15,000", value: 18000, why: "The limit is so low that it covers less than half." },
      { name: "$40,000 in damage with a $25,000 limit", short: "$40,000, limit $25,000", value: 15000, why: "Hitting one new truck can cost more than a $25,000 limit." },
      { name: "$60,000 in damage with a $50,000 limit", short: "$60,000, limit $50,000", value: 10000, why: "The crash is large, but the limit covers most of it." },
      { name: "$28,000 in damage with a $25,000 limit", short: "$28,000, limit $25,000", value: 3000, why: "You’d still owe the part above the limit." },
      { name: "$20,000 in damage with a $25,000 limit", short: "$20,000, limit $25,000", value: 0, why: "The damage is under the limit, so the insurance pays all of it." }
    ],
    ask: { prompt: "Why might someone buy more liability coverage than the state requires?", options: ["One serious crash can cost far more than the minimum", "It pays to fix their own car after a hailstorm", "It lowers their deductible to zero", "It covers their belongings if the car is stolen"], why: "If the damage is above your limit, you can be sued for the rest. Raising the limit usually adds only a little to the price." }
  },
  {
    topic: "8.3", name: "What renters insurance would pay", value: "$#", unit: "paid to you", when: "",
    credit: "Made-up claims. Worked out as the loss minus the deductible",
    think: "You pay the deductible first, and the insurance pays the rest of a covered loss. The landlord’s policy covers the building, not your things.",
    items: [
      { name: "$12,000 fire with a $1,000 deductible", short: "$12,000 fire", value: 11000, why: "This is what insurance is for: a loss you couldn’t cover yourself." },
      { name: "$8,000 burst pipe with a $250 deductible", short: "$8,000 pipe", value: 7750, why: "A burst pipe is usually covered, but a flood from outside usually isn’t." },
      { name: "$6,000 in smoke damage with a $500 deductible", short: "$6,000 smoke", value: 5500, why: "It can cover your things even when the fire was next door." },
      { name: "$3,000 theft with a $500 deductible", short: "$3,000 theft", value: 2500, why: "Photos and receipts help you prove what you owned." },
      { name: "$900 stolen laptop with a $500 deductible", short: "$900 laptop", value: 400, why: "You’d get less than half of it back." },
      { name: "$400 stolen bike with a $500 deductible", short: "$400 bike", value: 0, why: "The loss is smaller than the deductible, so the policy pays nothing." }
    ],
    ask: { prompt: "You have $2,000 in savings. Why might you choose a $1,000 deductible instead of $250?", options: ["The policy costs less, and you could cover the $1,000", "The insurance pays more after each loss", "You’d never have to pay for a small loss", "It covers floods and earthquakes too"], why: "A higher deductible lowers the premium. It’s a good trade only if you have the money saved." }
  },
  {
    topic: "8.4", name: "Your share of the hospital bill", value: "$#", unit: "you pay", when: "",
    credit: "Made-up plan: $2,000 deductible, then 20% of the rest, with a $6,000 yearly limit",
    think: "You pay the first $2,000 yourself. After that you pay 20% and the plan pays 80%. Once you’ve paid $6,000 in a year, the plan pays everything else.",
    items: [
      { name: "A $500 bill", value: 500, why: "You haven’t reached the deductible, so you pay all of it." },
      { name: "A $2,000 bill", value: 2000, why: "This uses up your deductible exactly." },
      { name: "A $5,000 bill", value: 2600, why: "You pay $2,000, plus 20% of the other $3,000." },
      { name: "A $10,000 bill", value: 3600, why: "You pay $2,000, plus 20% of the other $8,000." },
      { name: "A $20,000 bill", value: 5600, why: "You pay $2,000, plus 20% of the other $18,000. You’re almost at the yearly limit." },
      { name: "A $100,000 bill", value: 6000, why: "The yearly limit stops it at $6,000. Without it you’d pay $21,600." }
    ],
    ask: { prompt: "What does the out-of-pocket maximum do for you?", options: ["It caps what you pay for covered care in a year", "It’s the most the plan will ever pay", "It’s the amount you pay each month to have the plan", "It’s a fee for seeing a new doctor"], why: "After you reach it, the plan pays 100% of covered care for the rest of the year. Your monthly premium doesn’t count toward it." }
  },
  {
    topic: "8.5", name: "People without health insurance", value: "#%", unit: "of the state", when: "2025",
    credit: "US Census Bureau, American Community Survey",
    think: "Most people get insurance from a job, from Medicare or from Medicaid. Each state decides how many low-income adults can get Medicaid.",
    items: [
      { name: "Texas", value: 16.5, why: "It’s one of the states that never opened Medicaid to more low-income adults." },
      { name: "Oklahoma", value: 12.6, why: "It opened Medicaid to more adults in 2021, but the share is still high." },
      { name: "Florida", value: 10.5, why: "It didn’t expand Medicaid, but many people buy plans on the Marketplace." },
      { name: "Colorado", value: 8.8, why: "It’s close to the average for the country, which was 8.4%." },
      { name: "California", value: 6.1, why: "The state runs its own marketplace and covers more people through Medicaid." },
      { name: "New York", value: 4.7, why: "It offers a low-cost plan for people who earn a little too much for Medicaid." },
      { name: "Massachusetts", short: "Massa\u00adchusetts", value: 2.7, why: "A state law passed in 2006 requires most adults to have insurance." }
    ],
    ask: { prompt: "You’re 20, and your new job has no health insurance. What is often the cheapest way to get covered?", options: ["Stay on a parent’s plan until you turn 26", "Wait until you’re sick, then sign up", "Use your car insurance at the doctor", "Sign up for Medicare"], why: "Plans that cover children have to let them stay until 26. If that’s not an option, check Medicaid and the Marketplace." }
  }
]);
