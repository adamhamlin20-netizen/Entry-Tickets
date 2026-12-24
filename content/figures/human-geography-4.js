// Figures for Skyline. Human Geography, Unit 4. Format: content/README.md, "Figures"
addFigures("human-geography", 4, [
  {
    topic: "4.5", name: "Size of each country’s sea zone", unit: "million square kilometers", when: "2026",
    credit: "Areas from Wikipedia, Exclusive economic zone, read December 2026",
    think: "A country controls the fish, oil and gas in the sea up to 200 nautical miles from its coast. Long coasts and far-off islands add to that zone. Close neighbors cut it short.",
    items: [
      { name: "France", value: 11.7, why: "Its islands and territories overseas bring sea zones in several oceans." },
      { name: "United States", value: 11.4, why: "Alaska, Hawaii and Pacific islands add to its long coasts." },
      { name: "Australia", value: 8.5, why: "It is surrounded by open ocean and has few close neighbors." },
      { name: "Indonesia", value: 6.2, why: "It is made of thousands of islands, and the waters between them count." },
      { name: "Japan", value: 4.5, why: "It is an island chain that also holds small islands far out in the Pacific." },
      { name: "Chile", value: 3.7, why: "It has a very long coast, plus Easter Island far to the west." },
      { name: "India", value: 2.3, why: "It has long coasts and island groups, but it shares the sea with close neighbors." },
      { name: "China", value: 0.9, why: "Its neighbors’ coasts and islands leave less open sea, which is one reason it argues over the South China Sea." },
      { name: "Germany", value: 0.06, why: "It has a short coast on two crowded seas." }
    ],
    ask: { prompt: "France is much smaller than Australia or the United States. Why is its sea zone so large?", options: ["It still holds islands and territories in several oceans", "Its sea zone reaches farther out than other countries’ zones", "It bought sea rights from its European neighbors", "Sea zones are shared out by population"], why: "Every coast gets the same 200 nautical miles. France has coasts all over the world because it kept parts of its empire." }
  },
  {
    topic: "4.6", name: "Seats in the US House, by state", unit: "seats", when: "after the 2020 census",
    credit: "US Census Bureau, 2020 apportionment, Table C2",
    think: "The 435 House seats are shared out by population after each census, and every state gets at least one. So think about how many people live there, not how much land there is.",
    items: [
      { name: "California", value: 52, why: "It has the most people of any state." },
      { name: "Texas", value: 38, why: "It gained two seats after the 2020 census." },
      { name: "Florida", value: 28, why: "It has grown quickly and passed New York." },
      { name: "New York", value: 26, why: "It had 43 seats in 1950. Other states have grown faster since then." },
      { name: "Pennsylvania", short: "Pennsyl\u00advania", value: 17, why: "It is still a large state, but it had 36 seats after the 1910 census." },
      { name: "Georgia", value: 14, why: "The Atlanta area holds more than half of its people." },
      { name: "Colorado", value: 8, why: "It gained a seat after the 2020 census." },
      { name: "Utah", value: 4, why: "It is large in area but has far fewer people than the big states." },
      { name: "Wyoming", value: 1, why: "It has the smallest population, and every state gets at least one seat." }
    ],
    ask: { prompt: "A state gains a House seat after a census. What has to happen next?", options: ["The state’s voting districts have to be redrawn", "The state’s outer boundary has to be moved", "The Senate has to add a seat for that state", "The state has to hold a second census"], why: "More seats means more districts, so the lines inside the state are drawn again. That is redistricting, and it is where gerrymandering can happen." }
  },
  {
    topic: "4.8", name: "Share who voted to break away", value: "#%", unit: "of voters", when: "year of each vote is shown",
    credit: "Official results as listed on Wikipedia’s page for each vote; Nevis from PNG National Research Institute, 2018",
    think: "These places voted on leaving a larger country. Support runs highest after war or harsh rule. It runs lower where the region already has some self-rule and leaving could cost jobs.",
    items: [
      { name: "South Sudan, 2011", value: 98.8, why: "The vote followed decades of civil war with the north." },
      { name: "East Timor, 1999", value: 78.5, why: "The vote followed more than 20 years of Indonesian military rule." },
      { name: "Nevis, 1998", value: 62, why: "That was a majority, but the law asked for two thirds, so Nevis stayed with St. Kitts." },
      { name: "Montenegro, 2006", value: 55.5, why: "It needed 55 percent to leave its union with Serbia, and it just made it." },
      { name: "Quebec, 1995", value: 49.4, why: "French-speaking Quebec came within about one point of a majority to leave." },
      { name: "Scotland, 2014", value: 44.7, why: "Scotland already had its own parliament, and many voters worried about the economy." }
    ],
    ask: { prompt: "Scotland got its own parliament in 1999 but stayed in the United Kingdom. What is that called?", options: ["Devolution", "Annexation", "Irredentism", "Colonialism"], why: "Devolution moves some power from the central government to a region. It can calm a push for independence, or feed it." }
  },
  {
    topic: "4.4", name: "Countries that share a land border with it", unit: "neighbors", when: "2026",
    credit: "Wikipedia, List of countries and territories by number of land borders",
    think: "Picture each country on the map. Large countries in the middle of a continent touch many others. Islands and peninsulas touch few or none.",
    items: [
      { name: "China", value: 14, why: "It ties with Russia for the most in the world." },
      { name: "Brazil", value: 10, why: "It touches every country in South America except Chile and Ecuador." },
      { name: "Germany", value: 9, why: "It sits in the middle of Europe." },
      { name: "Iran", value: 7, why: "It lies where the Middle East, Central Asia and South Asia meet." },
      { name: "Chad", value: 6, why: "It is landlocked in the middle of northern Africa." },
      { name: "Bolivia", value: 5, why: "It has been landlocked since it lost its coast to Chile in the 1880s." },
      { name: "Egypt", value: 4, why: "It borders Libya, Sudan, Israel and the Gaza Strip." },
      { name: "Chile", value: 3, why: "It is long and thin, with the Andes on one side and the Pacific on the other." },
      { name: "South Korea", value: 1, why: "It is on a peninsula, and its only land border is the one with North Korea." },
      { name: "Australia", value: 0, why: "It is an island continent, so all of its borders are at sea." }
    ],
    ask: { prompt: "The border between North and South Korea was set by outside powers and a cease-fire. What kind of boundary is it?", options: ["Superimposed", "Relict", "Antecedent", "Physical"], why: "A superimposed boundary is placed on people by an outside power. It split one Korean nation into two states." }
  },
  {
    topic: "4.9", name: "Number of member countries", unit: "members", when: "2026",
    credit: "Member lists from Wikipedia and Orbis, November 2026",
    think: "Some of these groups are open to nearly every country. Others are for one region, one goal or a few neighbors. The more they ask members to give up, the harder it is to grow.",
    items: [
      { name: "United Nations", value: 193, why: "Almost every country belongs to it." },
      { name: "World Trade Organization", short: "WTO", value: 166, why: "Most countries want in, because members agree on rules for trade." },
      { name: "African Union", value: 55, why: "It covers the whole continent of Africa." },
      { name: "NATO", value: 32, why: "It is a military alliance, and Finland and Sweden joined after Russia invaded Ukraine in 2022." },
      { name: "Arab League", value: 22, why: "Its members share the Arabic language and a region." },
      { name: "ASEAN", value: 11, why: "It is a group for Southeast Asia, and East Timor joined in 2025." },
      { name: "USMCA", value: 3, why: "It is a trade deal between the United States, Mexico and Canada." }
    ],
    ask: { prompt: "What does a country give up when it joins a supranational organization?", options: ["Some control over its own decisions", "Its seat at the United Nations", "Its right to have a national government", "Its borders with nonmembers"], why: "Members agree to follow shared rules. They trade a little sovereignty for security, trade or influence." }
  },
  {
    topic: "4.3", name: "Oil shipped through each passage", unit: "million barrels a day", when: "2024",
    credit: "US Energy Information Administration, World Oil Transit Chokepoints, March 2026",
    think: "Ships squeeze through a few narrow passages called choke points. Think about which one lies between the oil fields and the places that buy the most oil.",
    items: [
      { name: "Strait of Malacca", value: 22.5, why: "It is the short way from the Middle East to China, Japan and South Korea." },
      { name: "Strait of Hormuz", value: 20.7, why: "It is the way out by sea for most Persian Gulf oil. A war sharply cut this traffic in 2026." },
      { name: "Around the Cape of Good Hope", short: "Cape of Good Hope", value: 9.3, why: "This is the long way around Africa. More tankers took it in 2024 to stay clear of attacks in the Red Sea." },
      { name: "Suez Canal and pipeline", short: "Suez Canal", value: 4.8, why: "It fell from 8.8 in 2023, when attacks in the Red Sea pushed ships away." },
      { name: "Danish Straits", value: 4.9, why: "They link the Baltic Sea to the North Sea, so Russian oil goes this way." },
      { name: "Turkish Straits", value: 3.6, why: "They are the only way out of the Black Sea for ships." },
      { name: "Panama Canal", value: 2.0, why: "The largest oil tankers are too big for it." }
    ],
    ask: { prompt: "Why can control of a narrow strait give a country more power than its size suggests?", options: ["It can threaten trade that many other countries depend on", "It owns the oil in every ship that passes through", "International law lets it tax all ocean trade", "It gains a vote for each ship at the United Nations"], why: "When there is no easy way around, a threat to close the passage affects countries all over the world." }
  },
  {
    topic: "4.1", name: "Share of people in the largest ethnic group", value: "#%", unit: "of the population", when: "2006 to 2019, latest listed",
    credit: "CIA World Factbook, 2020",
    think: "In a nation-state, nearly everyone belongs to one nation. A multinational state holds several. Many borders in Africa were drawn by Europeans around many different peoples.",
    items: [
      { name: "Egypt", value: 99.7, why: "Nearly everyone is listed as Egyptian, and people have lived along the Nile together for thousands of years." },
      { name: "Japan", value: 98.1, why: "It is a common example of a nation-state." },
      { name: "China", value: 91.6, why: "Most people are Han Chinese, but there are 55 recognized minority groups." },
      { name: "Vietnam", value: 85.7, why: "Most people are Kinh. Many minority groups live in the highlands." },
      { name: "Sri Lanka", value: 74.9, why: "The Sinhalese are the majority. A long civil war was fought with Tamil separatists." },
      { name: "Kazakhstan", value: 68, why: "Many Russians moved there under the Russian Empire and the Soviet Union." },
      { name: "Bosnia and Herzegovina", short: "Bosnia", value: 50.1, why: "Bosniaks, Serbs and Croats share the country and its government." },
      { name: "Nigeria", value: 30, why: "It has more than 250 ethnic groups inside borders drawn under British rule." },
      { name: "Kenya", value: 17.1, why: "The Kikuyu are the largest of more than 40 groups." }
    ],
    ask: { prompt: "Which country fits the idea of a multinational state best?", options: ["One with several large nations under one government", "One where nearly everyone shares a language and history", "One that belongs to several international groups", "One nation whose people are spread over many countries"], why: "A multinational state has more than one nation inside its borders. Leaders there often work hard to hold the country together." }
  }
]);
