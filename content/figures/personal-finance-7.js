// Figures for Skyline. Personal Finance, NGPF Unit 7 (Career). Format: content/README.md, "Figures"
// Update each year: pay by job, pay and unemployment by education (BLS)
addFigures("personal-finance", 7, [
  {
    topic: "7.1", name: "Typical pay for one hour of work", value: "$#", unit: "an hour", when: "May 2025",
    credit: "US Bureau of Labor Statistics, median hourly wage, to the nearest dollar",
    think: "Think about how much training a job takes, and how many people can do it. The middle for all jobs was $24.51.",
    items: [
      { name: "Lawyer", value: 77, why: "It takes about seven years of school after high school." },
      { name: "Software developer", value: 65, why: "Companies in every field need people who can build software." },
      { name: "Registered nurse", value: 47, why: "Nurses need a degree and a license, and hospitals are always hiring." },
      { name: "Accountant", value: 40, why: "Most accountants have a bachelor’s degree." },
      { name: "Police officer", value: 37, why: "Most train at an academy, and some places want college too." },
      { name: "Electrician", value: 30, why: "Apprentices get paid while they learn, so there’s little or no college debt." },
      { name: "Construction laborer", short: "Construction", value: 23, why: "Most learn on the job, and the work can lead to a skilled trade." },
      { name: "Store salesperson", short: "Store sales", value: 17, why: "Many people can do it with little training, which keeps pay low." },
      { name: "Fast food worker", short: "Fast food", value: 15, why: "It’s a common first job with short training." }
    ],
    ask: { prompt: "What does an electrician’s path show about careers?", options: ["You can earn more than the typical worker without a four-year degree", "Only jobs that need college pay well", "Training for a trade costs more than law school", "Jobs with paid training pay the least"], why: "Electricians earn more than the middle for all jobs. An apprenticeship pays you while you train." }
  },
  {
    topic: "7.1", name: "Typical weekly pay by education", value: "$#", unit: "a week", when: "2025",
    credit: "US Bureau of Labor Statistics, median for full-time workers 25 and over",
    think: "In general, more school means more pay. But the steps aren’t all the same size. Where do you think the biggest jumps are?",
    items: [
      { name: "Doctoral degree", value: 2307, why: "Many teach at a university or do research." },
      { name: "Master’s degree", value: 1876, why: "Many are teachers, nurses and managers who went back to school." },
      { name: "Bachelor’s degree", value: 1578, why: "This is the biggest step up from the level below it, more than $400 a week." },
      { name: "Associate’s degree", value: 1135, why: "It takes about two years and often leads straight to a certain job." },
      { name: "High school diploma", short: "High school", value: 966, why: "Some people at this level earn much more, such as those who learn a trade." },
      { name: "No high school diploma", short: "No diploma", value: 770, why: "Finishing high school adds almost $200 a week." }
    ],
    ask: { prompt: "These numbers are medians. What does that mean for you?", options: ["Half of the people at each level earn less than this", "Everyone at that level earns this much", "This is the lowest pay at each level", "This is what you’ll earn in your first job"], why: "The median is the middle. Your field, your experience and where you live can put you well above or below it." }
  },
  {
    topic: "7.2", name: "Unemployment by education", value: "#%", unit: "looking for work", when: "2025",
    credit: "US Bureau of Labor Statistics, workers 25 and over",
    think: "This counts people who want a job and are looking for one. When companies cut back, which workers do you think they let go first?",
    items: [
      { name: "No high school diploma", short: "No diploma", value: 6.1, why: "It’s about twice the rate for people with a bachelor’s degree." },
      { name: "High school diploma", short: "High school", value: 4.3, why: "Many work in building, stores and restaurants, where hiring goes up and down." },
      { name: "Some college, no degree", short: "Some college", value: 3.8, why: "It helps a little, but many jobs ask for a finished degree." },
      { name: "Associate’s degree", value: 3.0, why: "Many of these degrees train you for a job that’s in demand, such as health care." },
      { name: "Master’s degree", value: 2.6, why: "Fewer people have these skills, so they’re harder to replace." },
      { name: "Doctoral degree", value: 1.8, why: "This was the lowest rate of any group." }
    ],
    ask: { prompt: "What is one of the best ways to find a job, whatever your education?", options: ["Telling people you know that you’re looking", "Sending the same resume to every company", "Waiting for a company to call you", "Applying to only one job at a time"], why: "Many jobs are filled through people someone knows. That’s why networking matters, even for a first job." }
  },
  {
    topic: "7.6", name: "Yearly pay for each job offer", value: "$#", unit: "a year", when: "",
    credit: "Made-up offers. Worked out for 52 weeks, before taxes. Overtime pays time and a half after 40 hours",
    think: "Companies describe pay in different ways. Turn each one into a yearly number: hours × rate × 52, or months × 12. A higher hourly rate can still mean less money if you get fewer hours.",
    items: [
      { name: "$17 an hour, 48 hours a week", short: "$17, 48 hours", value: 45968, why: "Eight hours of overtime at $25.50 make it the highest, but it’s also the longest week." },
      { name: "$20 an hour, 40 hours a week", short: "$20, 40 hours", value: 41600, why: "A quick trick: for full time, double the hourly rate and add three zeros. That gives $40,000." },
      { name: "Salary of $38,000", short: "$38,000 salary", value: 38000, why: "A salary stays the same even if you work extra hours, so ask how long the week is." },
      { name: "$3,000 a month", value: 36000, why: "Multiply by 12 months." },
      { name: "$24 an hour, 25 hours a week", short: "$24, 25 hours", value: 31200, why: "It has the best hourly rate here, but it’s part time." },
      { name: "$500 a week", value: 26000, why: "It sounds like a lot, but for full time it’s only $12.50 an hour." }
    ],
    ask: { prompt: "What should you ask before you compare two hourly jobs?", options: ["How many hours a week you’ll get", "How many people work there", "What color the uniform is", "Who had the job before you"], why: "Pay is the rate times the hours. Part-time hours can also mean no health insurance or paid time off." }
  },
  {
    topic: "7.6", name: "Pay plus benefits", value: "$#", unit: "a year in total", when: "",
    credit: "Made-up offers. Adds what the company pays for health insurance and retirement to the salary",
    think: "Benefits are part of what you earn. Add the health insurance the company pays for and any retirement match. The biggest salary might not be the best offer.",
    items: [
      { name: "$48,000, health plan worth $6,000, $1,440 match", short: "$48,000 plus both", value: 55440, why: "It has both the highest salary and good benefits." },
      { name: "$40,000, health plan worth $7,500, $1,600 match", short: "$40,000 plus both", value: 49100, why: "Benefits add more than $9,000 to the salary." },
      { name: "$36,000, health plan worth $8,500, $1,800 match", short: "$36,000 plus both", value: 46300, why: "It has the lowest salary, but it beats the $44,000 job." },
      { name: "$44,000 and no benefits", short: "$44,000, no benefits", value: 44000, why: "You’d have to buy your own health insurance out of this." },
      { name: "$38,000, health plan worth $3,500, no match", short: "$38,000, some benefits", value: 41500, why: "The company covers only part of the health plan, and it puts nothing toward retirement." }
    ],
    ask: { prompt: "Your company matches what you put into retirement, up to 4% of your pay. What should you try to do?", options: ["Put in at least 4%, so you get the full match", "Put in nothing until you’re 40", "Put in 1%, so the company pays the rest", "Ask for the match in cash each week"], why: "The match is extra pay. If you don’t put in enough to get all of it, you’re leaving part of your pay behind." }
  },
  {
    topic: "7.6", name: "One week’s pay, before taxes", value: "$#", unit: "for the week", when: "",
    credit: "Made-up jobs. Worked out with time and a half for hours over 40",
    think: "Most hourly workers get 1.5 times their rate for every hour past 40 in a week. Work out the first 40 hours, then add the overtime.",
    items: [
      { name: "48 hours at $20", value: 1040, why: "The first 40 hours pay $800, and 8 hours of overtime at $30 add $240." },
      { name: "52 hours at $15", value: 870, why: "Twelve hours of overtime at $22.50 add $270 to the first $600." },
      { name: "40 hours at $21", value: 840, why: "It pays almost as much as 52 hours at $15, in a much shorter week." },
      { name: "45 hours at $16", value: 760, why: "Five hours of overtime at $24 add $120 to the first $640." },
      { name: "30 hours at $18", value: 540, why: "There’s no overtime under 40 hours." },
      { name: "20 hours at $25", value: 500, why: "It has the highest rate here, but the fewest hours." }
    ],
    ask: { prompt: "Your first paycheck shows 40 hours, but you worked 44. What should you do?", options: ["Show your boss or payroll your record of the hours", "Say nothing and work less next week", "Take four hours of pay from the register", "Wait until the end of the year"], why: "Write down your own hours each day. Mistakes happen, and the law says you must be paid for the time you worked." }
  }
]);
