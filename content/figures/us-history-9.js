// Figures for Skyline. US History, Period 9. Format: content/README.md, "Figures"
addFigures("us-history", 9, [
  {
    topic: "9.2", name: "Top federal income tax rate", value: "#%", unit: "on the highest incomes", when: "",
    credit: "Tax Policy Center, Historical Highest Marginal Income Tax Rates",
    think: "Reagan took office in 1981 and believed that lower taxes would make the economy grow. Later presidents moved the rate both ways to fight deficits or to cut taxes.",
    items: [
      { name: "1980", value: 70, why: "This was the rate just before Reagan took office." },
      { name: "1982", value: 50, why: "Reagan’s first big tax cut passed in 1981." },
      { name: "1988", value: 28, why: "The Tax Reform Act of 1986 cut rates again and closed some loopholes." },
      { name: "1991", value: 31, why: "The first President Bush agreed to an increase to shrink the deficit, after promising “no new taxes.”" },
      { name: "1993", value: 39.6, why: "Clinton raised the rate on high incomes to shrink the deficit." },
      { name: "2003", value: 35, why: "The second President Bush cut taxes." },
      { name: "2018", value: 37, why: "A tax law signed by President Trump lowered it from 39.6%." }
    ],
    ask: { prompt: "What did supporters of Reagan’s tax cuts argue?", options: ["People and businesses would invest more, so the economy would grow", "The government would be able to add more social programs", "Tax cuts for the rich would make incomes more equal", "Lower taxes would end the need for an army"], why: "This was called supply-side economics. Critics said it mostly helped the wealthy, and deficits grew during the 1980s." }
  },
  {
    topic: "9.3", name: "Nuclear warheads the Soviet Union or Russia had", unit: "warheads", when: "",
    credit: "Estimates listed on Wikipedia, Historical nuclear weapons stockpiles. Russia took over the weapons after 1991",
    think: "Gorbachev came to power in 1985. The two sides signed treaties in 1987 and 1991, and the Soviet Union broke apart at the end of 1991.",
    items: [
      { name: "1970", value: 11643, why: "The Soviets were still catching up to the United States." },
      { name: "1980", value: 30062, why: "By now the Soviets had more warheads than the United States." },
      { name: "1985", value: 39197, why: "This was near the peak, the year Gorbachev took power." },
      { name: "1990", value: 37000, why: "The INF Treaty of 1987 had begun to cut some missiles." },
      { name: "1995", value: 27000, why: "The Cold War was over, and Russia couldn’t afford so many weapons." },
      { name: "2005", value: 17000, why: "Treaties kept bringing the number down." },
      { name: "2020", value: 6375, why: "It was far lower than the peak, but still one of the two largest supplies in the world." }
    ],
    ask: { prompt: "What helped end the Cold War in the late 1980s?", options: ["Gorbachev’s reforms and talks with Reagan", "A nuclear war between the two sides", "The United States leaving NATO", "A Soviet victory in Afghanistan"], why: "The Soviet economy was failing, and Gorbachev allowed more openness. He and Reagan agreed to cut missiles, and Eastern Europe broke away in 1989." }
  },
  {
    topic: "9.4", name: "Workers who belong to a union", value: "#%", unit: "of workers", when: "",
    credit: "US Bureau of Labor Statistics",
    think: "Factory jobs were the heart of union membership. After 1980, factories closed or moved to other countries, and service jobs grew.",
    items: [
      { name: "1983", value: 20.1, why: "One worker in five was in a union. Two years earlier, Reagan had fired striking air traffic controllers." },
      { name: "1990", value: 16.0, why: "Factories were closing in the Midwest and Northeast." },
      { name: "2000", value: 13.4, why: "Trade deals such as NAFTA made it easier to move factory work to other countries." },
      { name: "2010", value: 11.9, why: "Millions of factory jobs had been lost since 2000." },
      { name: "2024", value: 9.9, why: "It’s about half of what it was in 1983." }
    ],
    ask: { prompt: "Which change best explains the drop in union membership?", options: ["Jobs moved from factories to services", "Congress made unions illegal", "Farm work replaced office work", "Pay rose fastest for factory workers"], why: "Union membership was strongest in manufacturing. Automation, trade and new companies in the South and West all cut into it." }
  },
  {
    topic: "9.4", name: "Homes with internet", value: "#%", unit: "of homes", when: "",
    credit: "US Census Bureau",
    think: "The World Wide Web opened to the public in the early 1990s. At first people dialed in over a phone line. Fast connections came later.",
    items: [
      { name: "1997", value: 18, why: "Most people who went online used a slow dial-up line." },
      { name: "2000", value: 42, why: "It more than doubled in three years, during the dot-com boom." },
      { name: "2003", value: 55, why: "More than half of homes were now online." },
      { name: "2007", value: 62, why: "The first iPhone came out that year." },
      { name: "2011", value: 72, why: "Lower-income and rural homes were still less likely to be connected." }
    ],
    ask: { prompt: "How did digital technology change the American economy after 1980?", options: ["It raised productivity and connected world markets", "It brought most factory jobs back to cities", "It made trade with other countries harder", "It closed the pay gap between rich and poor"], why: "Computers and the internet let companies work faster and across borders. The gains went mostly to people with the skills to use them." }
  },
  {
    topic: "9.5", name: "People in the US who were born abroad", value: "#%", unit: "of the population", when: "",
    credit: "US Census Bureau",
    think: "The quotas of the 1920s kept immigration low for decades. The Immigration and Nationality Act of 1965 ended them, and its effects built up over time.",
    items: [
      { name: "1960", value: 5.4, why: "The old quotas were still in place." },
      { name: "1970", value: 4.7, why: "This was the low point. The 1965 law had only just taken effect." },
      { name: "1980", value: 6.2, why: "More people were arriving from Latin America and Asia." },
      { name: "1990", value: 7.9, why: "Immigration kept rising through the 1980s." },
      { name: "2000", value: 11.1, why: "The 1990s brought one of the largest waves of immigration in American history." },
      { name: "2010", value: 12.9, why: "The share was close to what it had been around 1900." }
    ],
    ask: { prompt: "Where did most immigrants come from after 1980?", options: ["Latin America and Asia", "Northern and western Europe", "Canada and Australia", "Russia and Eastern Europe"], why: "The 1965 law ended the quotas that had favored Europe. By 2010 about eight in ten immigrants came from Latin America or Asia." }
  },
  {
    topic: "9.5", name: "Seats in the House of Representatives", unit: "seats", when: "after the 2020 census",
    credit: "US Census Bureau, 2020 apportionment",
    think: "The 435 seats are split up by population. Since 1980, people have moved from the Northeast and Midwest to the South and West.",
    items: [
      { name: "California", value: 52, why: "It’s still the largest, but it lost a seat for the first time ever." },
      { name: "Texas", value: 38, why: "It had 27 after the 1980 census. Jobs, cheaper housing and immigration brought people in." },
      { name: "Florida", value: 28, why: "It had 19 after the 1980 census. Retirees and immigrants helped it grow." },
      { name: "New York", value: 26, why: "It had 34 after the 1980 census, more than Texas or Florida at the time." },
      { name: "Ohio", value: 15, why: "It had 21 after the 1980 census, before many factories closed." },
      { name: "Colorado", value: 8, why: "It gained a seat after the 2020 census." },
      { name: "Wyoming", value: 1, why: "Every state gets at least one, and it has the fewest people." }
    ],
    ask: { prompt: "What was one political result of people moving to the Sun Belt?", options: ["The South and West gained power in Congress", "The Midwest gained the most electoral votes", "Every state ended up with the same number of seats", "The Senate gave more seats to large states"], why: "House seats and electoral votes follow population. States such as Texas and Florida now matter more in elections for president." }
  }
]);
