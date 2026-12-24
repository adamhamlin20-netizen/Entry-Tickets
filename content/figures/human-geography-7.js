// Figures for Skyline. Human Geography, Unit 7. Format: content/README.md, "Figures"
addFigures("human-geography", 7, [
  {
    topic: "7.2", name: "Workers with service jobs", value: "#%", unit: "of all workers", when: "2025",
    credit: "World Bank, International Labour Organization estimates",
    think: "Service jobs include teaching, selling, banking and nursing. As a country develops, work tends to move from farms to factories, and then to services.",
    items: [
      { name: "Singapore", value: 85.9, why: "It has almost no farmland and is a center for banking and shipping." },
      { name: "United States", value: 79.6, why: "Many factories have closed or use machines, and about four in five people work in services." },
      { name: "Japan", value: 74.0, why: "It still makes a lot of goods, but most people work in offices, shops and care." },
      { name: "Mexico", value: 64.1, why: "It has shops, tourism and offices along with its factories." },
      { name: "China", value: 46.5, why: "Many people still work in factories and on farms." },
      { name: "Vietnam", value: 40.1, why: "It’s in the middle of moving from farms to factories." },
      { name: "India", value: 32.6, why: "Its tech companies are famous, but far more people work on farms." },
      { name: "Niger", value: 17.7, why: "Most people there farm or raise animals." }
    ],
    ask: { prompt: "Which jobs belong to the quaternary sector?", options: ["Research and information work", "Mining and fishing", "Making cars and clothes", "Growing cotton and rice"], why: "Primary jobs take things from the earth, secondary jobs make goods, and tertiary jobs are services. Quaternary work deals with knowledge." }
  },
  {
    topic: "7.3", name: "Income per person", value: "$#", unit: "a year", when: "2025",
    credit: "World Bank, gross national income per person, adjusted for prices in each country",
    think: "This measure divides a country’s total income by its people. It’s adjusted because a dollar buys more in some places. It doesn’t show who gets the money.",
    items: [
      { name: "Norway", value: 107670, why: "It has oil and gas, and only about 5.6 million people to share the income." },
      { name: "United States", value: 89890, why: "It has a huge economy built on technology, finance and other services." },
      { name: "South Korea", value: 64400, why: "It was poor in the 1950s and grew rich by making goods for export." },
      { name: "Mexico", value: 25050, why: "It’s a semi-periphery country with many factories that export to the United States." },
      { name: "South Africa", value: 16240, why: "It has mines and industry, but also one of the widest gaps between rich and poor." },
      { name: "India", value: 11680, why: "Its total economy is among the largest, but it’s shared by more than 1.4 billion people." },
      { name: "Kenya", value: 6910, why: "Many people farm or work in informal jobs, though its tech industry is growing." },
      { name: "Niger", value: 2140, why: "It’s landlocked and mostly desert, and most people farm." }
    ],
    ask: { prompt: "Why does the Human Development Index use more than income?", options: ["Income alone doesn’t show health or education", "Income can’t be measured in poor countries", "Income is the same in most countries", "Income includes only money from farming"], why: "The HDI adds life expectancy and schooling. A country can earn a lot and still have people who lack doctors and schools." }
  },
  {
    topic: "7.3", name: "Babies who die before their first birthday", unit: "for every 1,000 born", when: "2024",
    credit: "World Bank, from UN agencies",
    think: "Geographers use this to measure development, because it shows whether families have clean water, food and doctors.",
    items: [
      { name: "Nigeria", value: 69.8, why: "Many families live far from a clinic, and conflict makes care harder to reach." },
      { name: "Pakistan", value: 48.2, why: "Many mothers don’t get care before or after a birth, above all in rural areas." },
      { name: "Kenya", value: 34.2, why: "The rate has fallen a lot with vaccines and more births in clinics." },
      { name: "India", value: 23.3, why: "It has dropped fast as more babies are born in hospitals." },
      { name: "Mexico", value: 12.1, why: "Most families have basic care, but poor rural areas lag behind." },
      { name: "United States", value: 5.5, why: "It’s higher than in most rich countries, partly because care isn’t equal for everyone." },
      { name: "Japan", value: 1.8, why: "Everyone has health coverage, and mothers get many checkups." }
    ],
    ask: { prompt: "What usually lowers this number the most?", options: ["Clean water, vaccines and care for mothers", "Bigger factories in the largest cities", "Fewer girls going to school", "Selling more raw materials to other countries"], why: "Simple care saves the most babies. Educating girls helps too, since mothers with more schooling tend to have healthier children." }
  },
  {
    topic: "7.4", name: "Seats in the legislature held by women", value: "#%", unit: "of seats", when: "2025",
    credit: "World Bank, Inter-Parliamentary Union, lower or only house",
    think: "The Gender Inequality Index counts women in government along with health, schooling and jobs. Being rich doesn’t guarantee a high number. Some countries set quotas.",
    items: [
      { name: "Rwanda", value: 64, why: "Its constitution saves at least 30% of seats for women, and voters have chosen many more." },
      { name: "Mexico", value: 50, why: "The law makes parties run as many women as men." },
      { name: "United States", value: 29, why: "It has no quota, and the number has grown slowly." },
      { name: "Japan", value: 16, why: "It’s a rich country, but politics there has long been run by men." },
      { name: "Nigeria", value: 4, why: "It has no quota, and few parties choose women to run." }
    ],
    ask: { prompt: "What does this chart show about development and gender equality?", options: ["A richer country isn’t always more equal", "Only rich countries elect women", "Quotas keep women out of government", "Every country is moving at the same speed"], why: "Rwanda has a much lower income than Japan, but far more women make its laws. That’s why the UN measures gender inequality separately." }
  },
  {
    topic: "7.6", name: "Goods and services sold to other countries", value: "#%", unit: "of the economy", when: "2025",
    credit: "World Bank, exports as a percent of gross domestic product",
    think: "Small countries often depend on trade more than large ones do. A country that buys parts and ships them out again can even export more than its whole economy produces.",
    items: [
      { name: "Singapore", value: 177.9, why: "It’s a port that brings goods in and ships them out again, so exports top 100%." },
      { name: "Vietnam", value: 98.2, why: "Phone and clothing companies moved factories there to sell to the world." },
      { name: "South Korea", value: 46.0, why: "It sells chips, cars and ships all over the world." },
      { name: "Germany", value: 40.1, why: "It sells cars and machines, much of it to its neighbors in the European Union." },
      { name: "South Africa", value: 29.9, why: "It sells gold, platinum and coal." },
      { name: "China", value: 21.1, why: "It exports more than any other country, but its own market is huge too." },
      { name: "Pakistan", value: 10.0, why: "It sells mostly cloth and clothing, and exports are a small part of the economy." }
    ],
    ask: { prompt: "What is one risk of depending heavily on exports?", options: ["A slump in other countries costs you jobs at home", "Other countries can’t sell anything to you", "Your factories have to stop using machines", "Your farmers are no longer allowed to grow food"], why: "When buyers in other countries cut back or add tariffs, orders dry up. Big home markets can soften the blow." }
  },
  {
    topic: "7.7", name: "Manufacturing", value: "#%", unit: "of the economy", when: "2024",
    credit: "World Bank, manufacturing as a percent of gross domestic product",
    think: "Companies have moved factories to places with lower wages, good ports and special economic zones. Older industrial countries have lost factories.",
    items: [
      { name: "South Korea", value: 26.7, why: "Large companies such as Samsung and Hyundai make chips, ships and cars." },
      { name: "China", value: 24.8, why: "Special economic zones brought in factories that sell to the whole world." },
      { name: "Mexico", value: 20.1, why: "Maquiladoras near the border make goods for the United States." },
      { name: "Germany", value: 18.1, why: "It kept many factories by making high-value goods such as cars and machines." },
      { name: "India", value: 13.2, why: "It grew more through services, such as call centers and software." },
      { name: "United States", value: 9.9, why: "Factories still make a lot, but services make up most of the economy." },
      { name: "Ethiopia", value: 4.4, why: "Most of its economy is still farming and services." }
    ],
    ask: { prompt: "What is outsourcing?", options: ["Paying another company to do work, often in another country", "Moving a factory closer to its raw materials", "Selling extra goods to a country at a loss", "Training workers for a new kind of job"], why: "Companies outsource to cut costs. It created jobs in the semi-periphery and periphery, and it cost jobs in older industrial regions." }
  }
]);
