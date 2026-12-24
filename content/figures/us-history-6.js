// Figures for Skyline. US History, Period 6. Format: content/README.md, "Figures"
addFigures("us-history", 6, [
  {
    topic: "6.8", name: "City population", unit: "million people", when: "1900",
    credit: "US Census Bureau, Historical Statistics Table HS-7",
    think: "Factories, ports and railroads pulled people into cities. The biggest ones were in the Northeast and around the Great Lakes, where the jobs were.",
    items: [
      { name: "New York", value: 3.44, why: "It was the main port for immigrants, and it joined with Brooklyn in 1898." },
      { name: "Chicago", value: 1.70, why: "Railroads made it the place where western grain and cattle met eastern buyers." },
      { name: "Philadelphia", short: "Phila\u00addelphia", value: 1.29, why: "It was a center for textiles, locomotives and other factory work." },
      { name: "St. Louis", value: 0.58, why: "It grew as a river and railroad city on the Mississippi." },
      { name: "Cleveland", value: 0.38, why: "Oil refining and steel brought workers there. Standard Oil started in this city." },
      { name: "New Orleans", value: 0.29, why: "It was the largest city in the South, but far smaller than the northern giants." },
      { name: "Minneapolis", short: "Minne\u00adapolis", value: 0.20, why: "It was a flour milling city close to the wheat farms." }
    ],
    ask: { prompt: "Why were most of the largest cities in 1900 in the Northeast and Midwest?", options: ["Most factories and rail lines were there", "The Homestead Act gave away city lots there", "Southern states did not allow immigrants", "Farm work paid the most in those regions"], why: "Industry was concentrated there, so immigrants and people leaving farms went there for work." }
  },
  {
    topic: "6.6", name: "How many times larger the city got", value: "#×", unit: "its 1870 size", when: "1870 to 1900",
    credit: "Worked out from US Census Bureau city populations, 1870 and 1900",
    think: "This is growth, not size. A city that was already big in 1870 may not have grown the fastest. Look for new industries and railroad hubs.",
    items: [
      { name: "Chicago", value: 5.7, why: "Meatpacking, steel and railroads brought people in, even after the fire of 1871." },
      { name: "Cleveland", value: 4.1, why: "Oil refining and steel took off there." },
      { name: "Pittsburgh", value: 3.7, why: "Carnegie’s steel mills were in and around the city." },
      { name: "Buffalo", value: 3.0, why: "Grain and iron ore moved from Great Lakes ships to trains there." },
      { name: "San Francisco", value: 2.3, why: "The gold rush came first, so much of its early growth was before 1870." },
      { name: "Philadelphia", short: "Phila\u00addelphia", value: 1.9, why: "It was already the second largest city, so doubling took a lot of people." },
      { name: "New Orleans", value: 1.5, why: "Railroads took trade away from the Mississippi River, and the South had fewer factories." }
    ],
    ask: { prompt: "What did the fastest growing cities of this period have in common?", options: ["Heavy industry and good rail or lake transportation", "Large plantations close to the city", "Laws that limited new factories", "A location in the former Confederacy"], why: "Coal, iron ore, oil and livestock had to be moved and processed. Cities that did both grew fastest." }
  },
  {
    topic: "6.4", name: "Share of people living in cities and towns", value: "#%", unit: "of the state", when: "1900",
    credit: "US Census Bureau urban shares, as listed on Wikipedia, Urbanization in the United States",
    think: "Henry Grady promised a “New South” full of factories. Did it happen? Compare the South in 1900 with the industrial Northeast.",
    items: [
      { name: "Rhode Island", value: 88.3, why: "It was packed with textile mills." },
      { name: "New York", value: 72.9, why: "New York City alone held almost half of the state’s people." },
      { name: "Illinois", value: 54.3, why: "More than a third of the state lived in Chicago." },
      { name: "Colorado", value: 48.3, why: "Mining towns and Denver held many of its people." },
      { name: "Iowa", value: 25.6, why: "Most families there farmed." },
      { name: "Texas", value: 17.1, why: "Cotton and cattle kept most people on the land." },
      { name: "Alabama", value: 11.9, why: "Birmingham made iron and steel, but most people still farmed cotton." },
      { name: "Mississippi", short: "Missis\u00adsippi", value: 7.7, why: "Most people farmed cotton, many of them as sharecroppers." }
    ],
    ask: { prompt: "What do the numbers from southern states suggest about the “New South”?", options: ["The South was still mostly farm country in 1900", "The South had passed the North in factory work", "Most southerners had moved to large cities", "Sharecropping had ended by 1900"], why: "Some mills and steel plants were built, but most southerners still lived by farming, often as sharecroppers or tenants." }
  },
  {
    topic: "6.8", name: "Immigrants living in the US, by birthplace", unit: "million people", when: "1900",
    credit: "US Census Bureau, Working Paper 81, foreign-born population by country of birth",
    think: "This counts everyone born in that country who lived here in 1900, including people who came decades earlier. Groups that started coming before the Civil War had a head start.",
    items: [
      { name: "Germany", value: 2.66, why: "Germans had been coming in large numbers since the 1840s." },
      { name: "Ireland", value: 1.62, why: "Large numbers came during and after the famine of the 1840s." },
      { name: "Canada", value: 1.18, why: "Many crossed the border for factory jobs in New England and Michigan." },
      { name: "England", value: 0.84, why: "Many skilled miners and mill workers came from England." },
      { name: "Sweden", value: 0.58, why: "Many Swedes farmed in Minnesota and nearby states." },
      { name: "Italy", value: 0.48, why: "Most Italians came after 1880, so the total was still growing." },
      { name: "Austria", value: 0.28, why: "This was part of the newer wave from eastern and central Europe." },
      { name: "China", value: 0.08, why: "The Chinese Exclusion Act of 1882 shut out most Chinese workers." }
    ],
    ask: { prompt: "Where did most of the “new immigrants” of the late 1800s come from?", options: ["Southern and eastern Europe", "Northern and western Europe", "Mexico and Central America", "West Africa and the Caribbean"], why: "Italians, Poles, Russian Jews and others came in growing numbers after 1880. In 1900 the older groups were still larger." }
  },
  {
    topic: "6.9", name: "How the number of immigrants from each country changed", value: "#×", unit: "the 1880 number", when: "1880 to 1900",
    credit: "Worked out from US Census Bureau, Working Paper 81, foreign-born population by country of birth",
    think: "A 2 means twice as many people from that country lived here in 1900 as in 1880. A number under 1 means there were fewer. Remember which groups were new, and which one Congress shut out.",
    items: [
      { name: "Hungary", value: 12.6, why: "Many Hungarians came to work in mines and steel mills." },
      { name: "Italy", value: 10.9, why: "Poverty in southern Italy pushed people to leave." },
      { name: "Poland", value: 7.9, why: "Poles left lands ruled by Russia, Germany and Austria to find work." },
      { name: "Sweden", value: 3.0, why: "Farm troubles at home kept Swedes coming in the 1880s." },
      { name: "Norway", value: 1.9, why: "Norwegians were still coming, but they were not a new group." },
      { name: "Germany", value: 1.4, why: "The number was already large in 1880, so it grew more slowly." },
      { name: "China", value: 0.8, why: "It went down. The Chinese Exclusion Act of 1882 kept most Chinese workers out." }
    ],
    ask: { prompt: "How did many native-born Americans respond to this change in who was arriving?", options: ["Nativist groups pushed for limits on immigration", "Congress paid for travel from southern Europe", "States gave immigrants the first pick of land", "Labor unions all welcomed low-paid newcomers"], why: "Nativists wanted fewer immigrants, especially Catholics, Jews and Asians. The Chinese Exclusion Act was the first law to bar workers from one nation." }
  },
  {
    topic: "6.6", name: "Steel made by each country", unit: "million tons", when: "1900",
    credit: "Paul Kennedy, The Rise and Fall of the Great Powers, as listed on theworldwars.net",
    think: "Steel went into rails, bridges and machines, so it shows who was industrializing. Think about coal, iron ore, railroads and new ways of making steel, such as the Bessemer process.",
    items: [
      { name: "United States", value: 10.3, why: "It had huge supplies of coal and iron ore, and Carnegie’s mills cut costs again and again." },
      { name: "Germany", value: 6.3, why: "It grew quickly after it was united in 1871." },
      { name: "Britain", value: 5.0, why: "It industrialized first, but the United States and Germany had passed it." },
      { name: "Russia", value: 2.2, why: "It started late and was still mostly farm country." },
      { name: "France", value: 1.5, why: "It had less coal than its rivals." },
      { name: "Austria-Hungary", value: 1.1, why: "Most of the empire was still farmland." },
      { name: "Italy", value: 0.1, why: "It had very little coal or iron ore." }
    ],
    ask: { prompt: "What helped Andrew Carnegie sell steel for less than his rivals?", options: ["He owned each step, from the ore to the finished steel", "He bought most of his steel from Britain", "He paid the highest wages in the industry", "The government set the price of steel for him"], why: "Owning the mines, ships, railroads and mills is vertical integration. It cut costs at every step." }
  },
  {
    topic: "6.13", name: "Vote for the Populist, James Weaver", value: "#%", unit: "of the state’s vote", when: "1892",
    credit: "Wikipedia, 1892 United States presidential election, results by state",
    think: "The Populists spoke for farmers in debt and wanted more silver in the money supply. Where would that win votes, and where would it scare people off?",
    items: [
      { name: "Nevada", value: 66.8, why: "Silver mining was its main business, so free silver was popular." },
      { name: "Colorado", value: 57.1, why: "Silver miners there wanted the government to buy more silver." },
      { name: "Kansas", value: 50.2, why: "Farmers with heavy debts and low wheat prices made it a Populist center." },
      { name: "Nebraska", value: 41.5, why: "Farmers there were angry about railroad rates and debt." },
      { name: "Alabama", value: 36.6, why: "Poor cotton farmers backed the Populists against the state’s Democrats." },
      { name: "Texas", value: 23.6, why: "The Farmers’ Alliance started there, but most voters stayed with the Democrats." },
      { name: "Iowa", value: 4.7, why: "Farmers there raised corn and hogs and were doing better than wheat farmers farther west." },
      { name: "New York", value: 1.2, why: "Bankers and factory workers had little to gain from higher farm prices." }
    ],
    ask: { prompt: "Why did many farmers want more silver in the money supply?", options: ["Prices would rise, and debts would be easier to pay", "Banks would be able to raise interest rates", "Factory goods from Europe would cost less", "Railroads would have to pay them in gold"], why: "More money in circulation causes inflation. Farmers would get more for their crops while their debts stayed the same." }
  }
]);
