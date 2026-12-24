// Figures for Skyline. Human Geography, Unit 6. Format: content/README.md, "Figures"
addFigures("human-geography", 6, [
  {
    topic: "6.1", name: "People living in cities and towns", value: "#%", unit: "of the country", when: "2025",
    credit: "World Bank, from United Nations estimates",
    think: "Countries with more factory and service jobs tend to be more urban. Where most people still farm, more of them live in the countryside.",
    items: [
      { name: "Singapore", value: 100, why: "The whole country is one city." },
      { name: "Japan", value: 92.3, why: "Its mountains leave little flat land, so people crowd into coastal cities." },
      { name: "Brazil", value: 88.2, why: "People left the poor, dry northeast for large cities in the last century." },
      { name: "United States", value: 80.2, why: "Suburbs count as part of urban areas." },
      { name: "China", value: 66.3, why: "Hundreds of millions of people have moved from farms to cities since 1980." },
      { name: "India", value: 35.7, why: "It has huge cities, but most people still live in villages." },
      { name: "Ethiopia", value: 24.1, why: "Most families farm, though its cities are growing fast." },
      { name: "Niger", value: 18.4, why: "Most people raise crops and animals outside the cities." }
    ],
    ask: { prompt: "Where are cities growing the fastest today?", options: ["In less developed countries in Africa and Asia", "In the oldest industrial cities of Europe", "In rural parts of North America", "In countries that are already over 90% urban"], why: "Countries that are mostly rural have the most people left to move. High birth rates add to their cities as well." }
  },
  {
    topic: "6.2", name: "Population of the urban area", unit: "million people", when: "2025",
    credit: "United Nations estimates, as listed on Wikipedia, List of largest cities",
    think: "A megacity has more than 10 million people. The biggest ones used to be in rich countries. Which regions have most of them now?",
    items: [
      { name: "Dhaka", value: 36.6, why: "People leave flooded farmland in Bangladesh for jobs in its clothing factories." },
      { name: "Tokyo", value: 33.4, why: "It was the world’s largest for decades, but Japan’s population is now shrinking." },
      { name: "Delhi", value: 30.2, why: "It has more than tripled since 1990 as people arrived from northern India." },
      { name: "Cairo", value: 25.6, why: "Almost all of Egypt’s people live along the Nile, and it’s the largest city there." },
      { name: "Mumbai", value: 20.2, why: "It’s India’s center for banking and film, on a crowded peninsula." },
      { name: "New York", value: 13.9, why: "It’s a world city, but it isn’t growing nearly as fast as cities in Asia." },
      { name: "London", value: 10.4, why: "It was the largest city on Earth in the 1800s." }
    ],
    ask: { prompt: "London and New York are smaller than Dhaka. Why are they still called world cities?", options: ["Their banks and companies shape the world economy", "They have the most people per square mile", "They are the capitals of the largest countries", "They are growing faster than any megacity"], why: "A world city has power over money, culture and politics. That isn’t the same thing as having the most people." }
  },
  {
    topic: "6.2", name: "People living in Shenzhen, China", unit: "million people", when: "",
    credit: "China’s national censuses",
    think: "In 1980 China made Shenzhen a special economic zone, where foreign companies could build factories. It’s next to Hong Kong, a major port.",
    items: [
      { name: "1982", value: 0.4, why: "Two years into the zone, it was still mostly fishing towns and farms." },
      { name: "1990", value: 1.7, why: "Factories were drawing young workers from all over China." },
      { name: "2000", value: 7.0, why: "It had grown to four times its size in ten years." },
      { name: "2010", value: 10.4, why: "It had become a megacity." },
      { name: "2020", value: 17.6, why: "It’s now a center for technology companies, not only factories." }
    ],
    ask: { prompt: "What kind of migration built Shenzhen?", options: ["People moving from rural areas for factory jobs", "Refugees leaving a war in a nearby country", "Retired people looking for warm weather", "Farmers looking for more land to plant"], why: "This is rural-to-urban migration. Jobs were the pull factor, and low farm incomes were the push factor." }
  },
  {
    topic: "6.6", name: "People per square mile", unit: "people", when: "2020",
    credit: "US Census Bureau, as listed on Wikipedia, List of United States cities by population",
    think: "Cities that grew up before cars were built close together. Cities that grew after cars spread out. City limits matter too, since some cities took in a lot of empty land.",
    items: [
      { name: "New York", value: 29298, why: "It’s full of apartment towers and grew up around trains and walking." },
      { name: "San Francisco", value: 18635, why: "It has water on three sides, so it couldn’t spread out." },
      { name: "Boston", value: 13989, why: "It’s an old port city with row houses and narrow streets." },
      { name: "Los Angeles", value: 8304, why: "It’s known for sprawl, but its houses and apartments sit close together." },
      { name: "Denver", value: 4674, why: "It has many single-family homes with yards. The airport covers a lot of land too." },
      { name: "Houston", value: 3599, why: "It grew with the car, has no zoning code, and spread across flat land." },
      { name: "Jacksonville", short: "Jackson\u00adville", value: 1271, why: "It merged with its county, so its limits take in a lot of open land." },
      { name: "Anchorage", value: 171, why: "Its city limits take in mountains and forest where almost no one lives." }
    ],
    ask: { prompt: "Why are older eastern cities usually denser than cities in the South and West?", options: ["They were built before most people had cars", "They have more land inside their city limits", "They banned apartment buildings early on", "They have more farms inside the city"], why: "People had to walk or ride a streetcar, so homes, shops and jobs were built close together. Cars let later cities spread out." }
  },
  {
    topic: "6.7", name: "Workers who ride transit to work", value: "#%", unit: "of workers", when: "2024",
    credit: "US Census Bureau, as listed on Wikipedia, List of US cities with high transit ridership",
    think: "Trains and buses work best where many people live and work close to a stop. Low density makes transit cost more for each rider.",
    items: [
      { name: "New York City", value: 48.7, why: "The subway runs all night, and most jobs and homes are near a station." },
      { name: "Washington, DC", value: 26.6, why: "Its Metro was planned to carry federal workers downtown." },
      { name: "San Francisco", value: 25.0, why: "It’s dense, and parking is hard to find and costs a lot." },
      { name: "Chicago", value: 20.5, why: "Its elevated trains have run downtown since the 1890s." },
      { name: "Seattle", value: 15.0, why: "It relies on buses and has been adding light rail." },
      { name: "Los Angeles", value: 6.2, why: "Jobs are spread over a huge area, so most people drive." }
    ],
    ask: { prompt: "What would do the most to help a city’s transit system get more riders?", options: ["Building homes and shops close to stations", "Spreading new homes farther from downtown", "Adding free parking next to every office", "Allowing only houses near the train line"], why: "This is called transit-oriented development. Riders need homes and places to go that they can walk to from a stop." }
  },
  {
    topic: "6.10", name: "City residents who live in slums", value: "#%", unit: "of people in cities", when: "2022",
    credit: "World Bank, from UN-Habitat estimates",
    think: "The UN counts a home as a slum when it lacks something basic, such as clean water, a toilet, or enough space. It happens when cities grow faster than they can build.",
    items: [
      { name: "Niger", value: 70.4, why: "It’s one of the poorest countries, and its cities have little money for pipes and roads." },
      { name: "Ethiopia", value: 64.3, why: "People move to its cities faster than housing and water lines can be built." },
      { name: "Bangladesh", value: 51.5, why: "Many people come to Dhaka after floods and find only crowded housing." },
      { name: "Nigeria", value: 48.5, why: "Part of Lagos is built on stilts over the water." },
      { name: "Kenya", value: 40.5, why: "Kibera, in Nairobi, is one of the best-known informal settlements in Africa." },
      { name: "China", value: 26.3, why: "Cities built a great deal of housing, but many migrants still live in crowded rooms." },
      { name: "Mexico", value: 17.6, why: "Many homes on the edges of cities were built by the families who live in them." },
      { name: "South Korea", value: 4.5, why: "It cleared most of its slums and built apartment towers as it grew richer." }
    ],
    ask: { prompt: "Why do squatter settlements often form at the edge of a city?", options: ["The land is cheap or unclaimed, and new arrivals can’t afford more", "City governments build them there for tourists", "Factories and offices are always at the edge", "Wealthy families move there to be near transit"], why: "People who arrive with little money build where no one stops them. These places often lack legal ownership, water and power." }
  },
  {
    topic: "6.10", name: "People living in Detroit", unit: "thousand people", when: "",
    credit: "US Census Bureau",
    think: "Detroit grew with the car industry. Then highways and new suburbs pulled people out, and car plants closed or moved.",
    items: [
      { name: "1950", value: 1850, why: "This was the peak, when car plants were hiring." },
      { name: "1970", value: 1511, why: "White families were leaving for the suburbs, and plants were moving out of the city." },
      { name: "1990", value: 1028, why: "Car companies had closed plants as foreign cars gained ground." },
      { name: "2010", value: 714, why: "The recession that began in 2007 hit car makers and homeowners hard." },
      { name: "2020", value: 639, why: "It had lost about two thirds of its people since 1950." }
    ],
    ask: { prompt: "What problem does a city face when it loses this many people?", options: ["Fewer taxpayers have to pay for the same streets and pipes", "Rents rise because there aren’t enough homes", "Traffic gets worse on every street", "It has to build new schools every year"], why: "The roads, pipes and schools were built for many more people. With less tax money, services get worse, and more people leave." }
  }
]);
