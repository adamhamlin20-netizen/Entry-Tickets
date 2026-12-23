// AP practice sets for Human Geography, Unit 7. One source, three questions and a short answer. Format: content/README.md, "AP practice sets"
addSets("human-geography", 7, [
  {
    topic: "7.2",
    source: { image: "ap-jobs-by-sector.svg", alt: "Bar chart of the percent of workers in each kind of job in 2024. Ethiopia: 62 percent agriculture, 6 percent industry, 32 percent services. Vietnam: 27 percent agriculture, 33 percent industry, 40 percent services. United States: 2 percent agriculture, 19 percent industry, 79 percent services.", credit: "Chart made for this site. Data: International Labour Organization, modeled estimates." },
    questions: [
      { prompt: "Based on the chart, which country is most likely the least developed?", options: ["Ethiopia", "Vietnam", "The United States", "The chart can’t suggest an answer"], why: "In less developed countries, most people work in agriculture, which is part of the primary sector." },
      { prompt: "What best explains Vietnam’s large share of industrial jobs?", options: ["Companies moved factories there for lower labor costs", "Most of its farmers retired at the same time", "It has more natural resources than any other country", "Its government closed most service businesses"], why: "Electronics, clothing and shoe companies have built many factories in Vietnam as part of the new international division of labor." },
      { prompt: "What usually happens to a country’s jobs as it develops?", options: ["Workers move out of farming and into services", "Workers move out of services and into farming", "Industry takes over nearly all of the jobs", "The share of jobs in each sector becomes equal"], why: "Machines replace farm labor, factories grow for a time, and then most new jobs are in services." }
    ],
    write: {
      prompt: "Explain ONE reason that a country with most of its workers in agriculture may have a low gross national income per person.",
      earns: ["Gives a specific reason, such as farming to feed a family or low prices for raw goods", "Explains how that reason keeps incomes low"],
      example: "Many farmers in these countries practice subsistence farming. They grow food for their own families and have little left to sell, so their work adds little money to the country’s total income."
    }
  },
  {
    topic: "7.7",
    source: { text: "A clothing company has its main office in New York, where workers design its shirts and plan its ads. The cotton is grown in India. The shirts are sewn in Bangladesh, in a factory near a port. The government there created a special zone where companies pay lower taxes and can bring in cloth without tariffs. Most of the workers who sew the shirts are women from rural areas.", credit: "Example written for this site, based on how many clothing companies work" },
    questions: [
      { prompt: "Why did the company most likely choose to sew its shirts in Bangladesh?", options: ["Lower wages and taxes reduce its costs", "The most customers live near the factory", "Cotton can be grown only in that country", "The designers wanted to live near a port"], why: "Sewing takes a lot of labor, so clothing companies look for places where wages are low." },
      { prompt: "What is the special zone in this example called?", options: ["An export processing zone", "An exclusive economic zone", "A central business district", "A growth pole"], why: "Export processing zones attract foreign companies with low taxes and few tariffs. An exclusive economic zone is an area of the sea." },
      { prompt: "In world systems theory, which job in this example belongs to the core?", options: ["Designing the shirts", "Growing the cotton", "Sewing the shirts", "Loading the ship"], why: "Core countries do the high-skill, high-wage work, such as design and advertising. The other jobs go to the periphery and semi-periphery." }
    ],
    write: {
      prompt: "Explain ONE way that factories like this one can affect women in developing countries.",
      earns: ["Describes a specific effect, such as earning a wage, moving to a city or unsafe work", "Explains how the factory job causes it"],
      example: "Factory jobs give many women their own income for the first time. Women who earn money often marry later, have fewer children and have more say in how their families spend money."
    }
  },
  {
    topic: "7.4",
    source: { text: "A woman in rural Kenya borrows $150 from a small lender. She has no bank account and owns no land, so a regular bank turned her down. She buys a sewing machine, makes school uniforms and pays the loan back in a year. She uses part of her profit to pay school fees for her two daughters.", credit: "Example written for this site, based on how small loans work" },
    questions: [
      { prompt: "What is this kind of loan called?", options: ["Microcredit", "Foreign aid", "A tariff", "Foreign direct investment"], why: "Microcredit, or a microloan, is a small loan to someone who can’t get one from a regular bank, often a woman starting a business." },
      { prompt: "Which measure would most directly show progress toward equality for women in Kenya?", options: ["The Gender Inequality Index", "The total population", "Gross domestic product", "The crude death rate"], why: "The index compares women and men in reproductive health, political power, education and work." },
      { prompt: "How could paying her daughters’ school fees affect the country over time?", options: ["Birth rates would likely fall", "Life expectancy would likely fall", "Fewer women would work for pay", "More people would move to farms"], why: "Women with more schooling tend to marry later, earn more and have fewer children." }
    ],
    write: {
      prompt: "Explain ONE limit of using small loans to reduce poverty.",
      earns: ["Describes a specific limit, such as high interest or too few customers", "Explains why that limit keeps some borrowers from escaping poverty"],
      example: "A business in a poor village may have few customers with money to spend. If sales are low, the borrower still has to pay back the loan with interest and can end up deeper in debt."
    }
  },
  {
    topic: "7.5",
    source: { text: "Two leaders disagree about how a developing country should grow. Leader A says every country can pass through the same stages, from farming to factories to a wealthy society that buys many goods. Leader B says wealthy countries stay rich by buying cheap raw materials from poorer ones, so poorer countries stay stuck.", credit: "Example written for this site, based on two theories of development" },
    questions: [
      { prompt: "Which theory does Leader A’s view match?", options: ["Rostow’s stages of growth", "Dependency theory", "Weber’s least cost theory", "Central place theory"], why: "Rostow argued that countries move through five stages, ending in high mass consumption." },
      { prompt: "Which fact would best support Leader B?", options: ["Many former colonies still export mostly raw goods", "South Korea grew rich by building its own industries", "Most countries now have more factories than in 1950", "Life expectancy has gone up in most countries"], why: "Dependency theory says that trade patterns from the colonial era keep poorer countries tied to wealthier ones." },
      { prompt: "What is a common criticism of Leader A’s view?", options: ["It assumes every country starts with the same chances", "It says that no country can ever become wealthy", "It leaves out farming as a stage of development", "It claims that trade always makes countries poorer"], why: "Rostow based his stages on Europe and the United States and paid little attention to colonialism and trade." }
    ],
    write: {
      prompt: "Explain ONE strategy a developing country could use to grow its economy.",
      earns: ["Names a specific strategy, such as new industries, tourism or trade agreements", "Explains how it would bring in money or jobs"],
      example: "A country could protect new local industries with tariffs on imports. Local factories would face less competition while they learn to make goods well, which creates jobs and keeps money in the country."
    }
  }
]);
