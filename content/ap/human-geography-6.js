// AP practice sets for Human Geography, Unit 6. One source, three questions and a short answer. Format: content/README.md, "AP practice sets"
addSets("human-geography", 6, [
  {
    topic: "6.4",
    source: { image: "largest-cities.svg", alt: "Two column charts of the three largest urban areas in millions of people. France, 2021: Paris 13.2, Lyon 2.3, Marseille 1.9. United States, 2020: New York 20.1, Los Angeles 13.2, Chicago 9.6.", credit: "Chart made for this site. Data: Insee, France; US Census Bureau." },
    questions: [
      { prompt: "Which country has a primate city, and how does the chart show it?", options: ["France, because Paris is several times larger than Lyon", "France, because it has three cities on the chart", "The United States, because New York is largest", "The United States, because its cities are far apart"], why: "A primate city is more than twice as large as the next city and holds a large share of a country’s power. Paris is more than five times as large as Lyon." },
      { prompt: "Under the rank-size rule, about how large would Lyon be?", options: ["6.6 million", "13.2 million", "2.3 million", "26.4 million"], why: "The rule says the second-largest city should have half the population of the largest: 13.2 divided by 2 is 6.6." },
      { prompt: "Which best explains how Paris became so dominant?", options: ["Government and railroads were centered there", "It is the only city in France with access to a river", "French law stops people from moving to other cities", "It has the lowest housing costs in the country"], why: "France’s kings and later governments put power, roads and rail lines in Paris, so businesses and people followed." }
    ],
    write: {
      prompt: "Explain ONE negative effect that a primate city can have on the rest of a country.",
      earns: ["Describes a specific effect, such as jobs, money or young workers leaving other places", "Explains how the primate city’s size or power causes it"],
      example: "A primate city attracts most of the new jobs and investment. Young people leave smaller cities and rural areas to find work there, so those places have fewer workers and less tax money for schools and roads."
    }
  },
  {
    topic: "6.10",
    source: { image: "neighborhood-survey.svg", alt: "Table of survey results for one neighborhood in Year 1 and Year 20. Population: 6,200, then 6,000. Typical monthly rent: $700, then $2,100. Adults with a college degree: 18 percent, then 64 percent. Lived there 10 years or more: 61 percent, then 22 percent. Empty buildings: 41, then 3.", credit: "Diagram made for this site. The neighborhood is made up." },
    questions: [
      { prompt: "Which process do these numbers show?", options: ["Gentrification", "White flight", "Redlining", "Suburbanization"], why: "Rent and education levels rose sharply while most longtime residents left. Those are signs of gentrification." },
      { prompt: "Which number best shows that longtime residents were displaced?", options: ["The share living there 10 years or more", "The number of empty buildings", "The total population of the neighborhood", "The share of adults with a college degree"], why: "That share fell from 61 to 22 percent while the population hardly changed, so new people replaced old residents." },
      { prompt: "Which piece of qualitative data would help explain these numbers?", options: ["Interviews with families who moved away", "The average age of residents in each year", "The number of buses that stop there each day", "The price of homes in Year 10"], why: "Qualitative data describes experiences and opinions in words. The other choices are numbers, which are quantitative data." }
    ],
    write: {
      prompt: "Explain ONE policy a city could use to help longtime residents stay in a neighborhood like this one.",
      earns: ["Names a specific policy, such as limits on rent increases or affordable housing rules", "Explains how it would help people with lower incomes stay"],
      example: "The city could use inclusionary zoning, which requires builders to set aside some new apartments at lower rents. Families who can’t pay the higher prices would still have a place to live near their jobs and schools."
    }
  },
  {
    topic: "6.8",
    source: { image: "street-patterns.svg", alt: "Two street maps. In both, a home and a store are the same distance apart in a straight line. A has a grid of short blocks, and the walk takes 6 minutes. B has curved streets with dead ends that join one main road, and the walk takes 25 minutes.", credit: "Diagram made for this site." },
    questions: [
      { prompt: "Why does the walk take longer in B?", options: ["The streets don’t connect to each other", "The store is farther away in a straight line", "The blocks in B are shorter than those in A", "People in B walk more slowly than people in A"], why: "Dead ends push everyone out to one main road, so a short distance turns into a long trip." },
      { prompt: "Which pattern of growth is B most typical of?", options: ["Suburban sprawl", "Infill development", "A greenbelt", "A squatter settlement"], why: "Sprawl often has curved streets, dead ends and homes separated from stores, so people need cars." },
      { prompt: "Which change would make B more sustainable?", options: ["Adding walking paths and stores near homes", "Widening the main road for faster traffic", "Building larger yards around each home", "Moving the store farther from the homes"], why: "Mixed land use and walking paths let people make trips without a car, which cuts pollution." }
    ],
    write: {
      prompt: "Explain ONE criticism of New Urbanism or other smart growth policies.",
      earns: ["Gives a specific criticism, such as higher housing costs or loss of a place’s character", "Explains how the policy causes that problem"],
      example: "Walkable neighborhoods with shops and transit are popular, so homes there often become expensive. People with lower incomes may not be able to afford them, which can increase segregation by income."
    }
  },
  {
    topic: "6.2",
    source: { image: "megacity-growth.svg", alt: "Bar chart of millions of people in four urban areas in 1990 and 2018. Tokyo, Japan: 32.5, then 37.5. New York, United States: 16.1, then 18.8. Delhi, India: 9.4, then 28.5. Lagos, Nigeria: 4.8, then 13.5.", credit: "Chart made for this site. Data: UN World Urbanization Prospects, 2018." },
    questions: [
      { prompt: "Which two urban areas more than doubled between 1990 and 2018?", options: ["Delhi and Lagos", "Tokyo and New York", "Tokyo and Delhi", "New York and Lagos"], why: "Delhi went from 9.4 to 28.5 million and Lagos from 4.8 to 13.5 million. Tokyo and New York grew much more slowly." },
      { prompt: "What best explains why those two grew so quickly?", options: ["Migration from rural areas and high birth rates", "Migration from Europe to find factory jobs", "The movement of people from cities to suburbs", "A rise in the average age of the population"], why: "In developing countries, people move from farms to cities for work, and cities also grow from natural increase." },
      { prompt: "Which problem is most likely when a city grows faster than its services?", options: ["Homes are built without clean water or sewers", "Too many apartments sit empty for years", "Public transit runs with too few riders", "Schools close because there are too few children"], why: "Newcomers often settle in informal settlements, where the government has not yet built water, sewer or power lines." }
    ],
    write: {
      prompt: "Explain ONE way a city government could improve life in informal settlements.",
      earns: ["Describes a specific action, such as giving residents legal rights to land or adding water lines", "Explains how it would improve residents’ lives"],
      example: "The government could give residents legal ownership of the land they live on. People who know they won’t be forced out are more willing to improve their homes, and the city can add water and power lines."
    }
  }
]);
