// Figures for Skyline. Personal Finance, NGPF Unit 10 (Budgeting). Format: content/README.md, "Figures"
// Update each year: household spending (BLS Consumer Expenditures)
addFigures("personal-finance", 10, [
  {
    topic: "10.1", name: "What the average household spends", value: "$#", unit: "a year", when: "2024",
    credit: "US Bureau of Labor Statistics, Consumer Expenditures 2024",
    think: "The average household spent $78,535. Two things took half of it. Start with needs, then think about wants.",
    items: [
      { name: "Housing", value: 26266, why: "It’s one dollar in every three, counting rent or a mortgage, power, water and furniture." },
      { name: "Transportation", short: "Trans\u00adportation", value: 13318, why: "Cars, gas, repairs and insurance add up to about 17% of spending." },
      { name: "Food", value: 10169, why: "About $6,200 went to groceries and $3,900 to eating out." },
      { name: "Health care", value: 6197, why: "Most of this is the cost of insurance." },
      { name: "Entertainment", short: "Entertain\u00adment", value: 3609, why: "This includes streaming, tickets, pets and hobbies." },
      { name: "Clothes and shoes", short: "Clothes", value: 2001, why: "It feels like a lot when you shop, but it’s a small part of the year." }
    ],
    ask: { prompt: "You need to cut your spending by a lot. Where should you look first?", options: ["Housing and transportation, because they cost the most", "Clothes, because they’re the smallest part", "Savings, because you can always start later", "Groceries only, because food is a want"], why: "A small cut to a big cost can save more than a big cut to a small one. A roommate or a cheaper car changes the whole budget." }
  },
  {
    topic: "10.2", name: "What a habit costs in a year", value: "$#", unit: "a year", when: "",
    credit: "Made-up prices. Worked out for a full year",
    think: "Small amounts hide in a budget because you pay them often. Multiply by 52 weeks, 12 months or 365 days.",
    items: [
      { name: "One $30 food delivery a week", short: "Food delivery", value: 1560, why: "Fees and tips are often a third of the bill." },
      { name: "A $5 coffee, five days a week", short: "Coffee", value: 1300, why: "It’s $25 a week." },
      { name: "A $3 energy drink every day", short: "Energy drink", value: 1095, why: "It’s the smallest price here, but you pay it 365 times." },
      { name: "A $75 phone plan each month", short: "Phone plan", value: 900, why: "Some plans cost $25 a month, which would save $600 a year." },
      { name: "Three $15 streaming services", short: "Streaming", value: 540, why: "Taking turns with one at a time would save $360 a year." },
      { name: "A $40 gym membership each month", short: "Gym", value: 480, why: "It’s a good deal if you go, and a waste if you don’t." }
    ],
    ask: { prompt: "What does “pay yourself first” mean?", options: ["Move money to savings before you spend anything", "Buy what you want before you pay the bills", "Pay the smallest bill first each month", "Ask for part of your pay in cash"], why: "Set up a transfer for payday. If you wait to save what’s left at the end of the month, there’s often nothing left." }
  },
  {
    topic: "10.3", name: "Share of income that goes to rent", value: "#%", unit: "of monthly income", when: "",
    credit: "Made-up renters. Worked out as rent divided by monthly income",
    think: "A common guide is to keep housing to about 30% of your income. Divide the rent by the income. The cheapest rent isn’t always the easiest to afford.",
    items: [
      { name: "$1,500 rent on $3,000 a month", short: "$1,500 of $3,000", value: 50, why: "Half the money is gone before food, a car or savings." },
      { name: "$2,000 rent on $5,000 a month", short: "$2,000 of $5,000", value: 40, why: "Even with a good income, this doesn’t leave much room." },
      { name: "$700 rent on $2,000 a month", short: "$700 of $2,000", value: 35, why: "It’s the lowest rent here, but the income is low too." },
      { name: "$900 rent on $3,000 a month", short: "$900 of $3,000", value: 30, why: "This is right at the guide." },
      { name: "$1,200 rent on $4,800 a month", short: "$1,200 of $4,800", value: 25, why: "This leaves space for savings and surprises." },
      { name: "$2,400 rent on $12,000 a month", short: "$2,400 of $12,000", value: 20, why: "It’s the highest rent, but the easiest to afford." }
    ],
    ask: { prompt: "You find a place for $1,000 a month. What else should go in your budget before you say yes?", options: ["Power, internet, a deposit and renters insurance", "The landlord’s property tax", "The cost of fixing the roof", "Rent for the person who lived there before"], why: "Rent is only the start. Many landlords want the first month and a deposit before you move in." }
  },
  {
    topic: "10.3", name: "Cost of one dinner for one person", value: "$#", unit: "for one dinner", when: "",
    credit: "Made-up prices, close to what these cost in many cities",
    think: "You pay for the food, and you may also pay for cooking, service and delivery. Where is someone else doing the most work for you?",
    items: [
      { name: "Restaurant meal with a tip", short: "Restaurant", value: 28, why: "You pay for the cook, the server and the building." },
      { name: "Burger and fries, delivered", short: "Delivery", value: 22, why: "It could be the same food as the fast food meal, with fees and a tip on top." },
      { name: "Fast food meal you pick up", short: "Fast food", value: 11, why: "It’s quick, but it costs more than twice as much as cooking." },
      { name: "Chicken, rice and vegetables you cook", short: "Home cooked", value: 5, why: "Cooking enough for two nights makes it even cheaper." },
      { name: "Beans and rice you cook", short: "Beans and rice", value: 2, why: "Dry beans and rice cost very little and keep for months." }
    ],
    ask: { prompt: "What is a good first step to spend less on food?", options: ["Plan the week’s meals and shop with a list", "Shop when you’re hungry", "Buy the largest size of everything", "Skip lunch and eat out for dinner"], why: "A plan means less waste and fewer nights when delivery is the only idea you have." }
  },
  {
    topic: "10.4", name: "Your part of the rent", value: "$#", unit: "a month for you", when: "",
    credit: "Made-up apartments. Worked out as rent divided by the people who share it",
    think: "A bigger place has a higher rent, but more people can split it. Divide the rent by the number of roommates, and count yourself.",
    items: [
      { name: "One-bedroom for $1,400, living alone", short: "One bedroom, alone", value: 1400, why: "You pay for the kitchen and bathroom by yourself." },
      { name: "Studio for $1,150, living alone", short: "Studio, alone", value: 1150, why: "The total rent is low, but nobody shares it with you." },
      { name: "Two-bedroom for $1,900, two people", short: "$1,900, two people", value: 950, why: "Sharing saves $450 a month compared with a one-bedroom." },
      { name: "Three-bedroom for $2,400, three people", short: "$2,400, three people", value: 800, why: "Power and internet get split three ways too." },
      { name: "Four-bedroom for $2,800, four people", short: "$2,800, four people", value: 700, why: "It has the highest total rent, but one of the lowest shares." },
      { name: "Room in a family’s house for $500", short: "A room, $500", value: 500, why: "It’s the cheapest, but you follow the family’s rules." }
    ],
    ask: { prompt: "You and two friends all sign one lease. One friend moves out and stops paying. What usually happens?", options: ["The two of you still owe the full rent", "The rent drops by a third", "The landlord finds a new roommate for you", "The lease ends that day"], why: "On a shared lease, each person is usually responsible for all of the rent. Pick roommates who pay on time, and write down who pays what." }
  },
  {
    topic: "10.5", name: "What the average household spends to get around", value: "$#", unit: "a year", when: "2024",
    credit: "US Bureau of Labor Statistics, Consumer Expenditures 2024",
    think: "The price of the car is only one part. Think about everything it takes to keep a car on the road for a year.",
    items: [
      { name: "Buying cars and trucks", short: "Buying cars", value: 5337, why: "It’s the biggest part, but less than half of the total." },
      { name: "Gas", value: 2411, why: "That’s about $200 a month. A car that gets better mileage cuts it every week." },
      { name: "Repairs, loan interest, parking and fees", short: "Repairs and fees", value: 2213, why: "Oil, tires, brakes, registration and interest on the loan all land here." },
      { name: "Car insurance", value: 1993, why: "This is for a whole household. A teen driver would push it much higher." },
      { name: "Buses, trains and flights", short: "Buses and flights", value: 1131, why: "Most households use a car for nearly every trip." }
    ],
    ask: { prompt: "A used car costs $250 a month in loan payments. Why should you budget more than $250?", options: ["Gas, insurance and repairs come on top of it", "The payment goes up every month", "The dealer adds sales tax each month", "You have to buy a new car every year"], why: "Those extra costs can be larger than the payment. Get an insurance quote before you buy the car." }
  }
]);
