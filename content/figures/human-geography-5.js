// Figures for Skyline. Human Geography, Unit 5. Format: content/README.md, "Figures"
addFigures("human-geography", 5, [
  {
    topic: "5.4", name: "Workers who farm", value: "#%", unit: "of all workers", when: "2023",
    credit: "World Bank and International Labour Organization figures, as listed on Wikipedia",
    think: "Machines, better seeds and fertilizer let fewer people grow more food. The people who are no longer needed on farms move into other jobs, often in cities.",
    items: [
      { name: "Burundi", value: 85.1, why: "Most families there grow their own food by hand on small plots." },
      { name: "Uganda", value: 65.9, why: "Many people farm to feed their families and sell a little coffee or other crops." },
      { name: "India", value: 43.5, why: "It has big modern industries, but hundreds of millions still depend on small farms." },
      { name: "Vietnam", value: 33.0, why: "Factories are pulling workers off rice farms." },
      { name: "China", value: 22.3, why: "It was mostly farmers a few decades ago, before factory jobs drew people to cities." },
      { name: "Mexico", value: 12.0, why: "It has both large export farms and small family plots." },
      { name: "Japan", value: 3.0, why: "Farms are small but use a lot of machines, and most people live in cities." },
      { name: "United States", value: 1.6, why: "Large machines let very few people farm huge fields." }
    ],
    ask: { prompt: "What usually happens to farm work as a country develops?", options: ["Fewer people farm, but they grow more", "More people farm, because farms pay more", "Farming stops, and all food is imported", "Farms get smaller and use more hand labor"], why: "That shift began with the Second Agricultural Revolution, when machines and new methods freed workers for factory jobs." }
  },
  {
    topic: "5.6", name: "Average size of a farm", unit: "acres", when: "2022",
    credit: "US Department of Agriculture, 2022 Census of Agriculture",
    think: "Extensive farming uses a lot of land and little labor. It fits dry, cheap land. Intensive farming gets a lot from a small piece of land, often near cities where land costs more.",
    items: [
      { name: "Wyoming", value: 2729, why: "It’s dry, so cattle need a lot of land to graze." },
      { name: "Montana", value: 2374, why: "Ranching and dry wheat farming both spread over cheap land." },
      { name: "North Dakota", value: 1537, why: "Big machines work huge fields of wheat and soybeans." },
      { name: "Nebraska", value: 989, why: "It mixes corn fields in the east with cattle ranches in the west." },
      { name: "Texas", value: 544, why: "It has some giant ranches, but also many small farms that bring down the average." },
      { name: "Iowa", value: 345, why: "Rich soil and enough rain mean a farm can earn a living on less land." },
      { name: "Ohio", value: 180, why: "Its land was divided into smaller farms, and it gets plenty of rain." },
      { name: "New Jersey", value: 71, why: "Land near big cities costs a lot, so farms grow vegetables and nursery plants." }
    ],
    ask: { prompt: "Why are farms in Wyoming so much larger than farms in New Jersey?", options: ["Dry, cheap land is used for extensive ranching", "Wyoming has more people who want to farm", "Wyoming grows more vegetables per acre", "New Jersey is too dry for most crops"], why: "It takes many acres of dry grass to feed one cow. Expensive land near cities gets used intensively instead." }
  },
  {
    topic: "5.9", name: "Coffee grown", unit: "million metric tons", when: "2023",
    credit: "UN Food and Agriculture Organization, as listed on Wikipedia, List of countries by coffee production",
    think: "Coffee grows in warm places near the equator and is a classic plantation crop. Most of it is sold to richer countries that can’t grow it.",
    items: [
      { name: "Brazil", value: 3.41, why: "It has led the world for well over a century, with large farms and plenty of warm highland." },
      { name: "Vietnam", value: 1.96, why: "It grew almost none before the 1980s, then planted it heavily for export." },
      { name: "Indonesia", value: 0.76, why: "The Dutch brought coffee there when it was their colony." },
      { name: "Colombia", value: 0.68, why: "Small farms in the Andes grow beans that are known for quality." },
      { name: "Ethiopia", value: 0.56, why: "Coffee first came from there, and people there drink a lot of what they grow." },
      { name: "Uganda", value: 0.38, why: "Coffee is one of the main things it sells to other countries." },
      { name: "Mexico", value: 0.19, why: "Small farms in its southern mountains grow most of it." }
    ],
    ask: { prompt: "What is a risk for a country that depends on selling one crop, such as coffee?", options: ["A drop in the world price hurts the whole economy", "Its farmers can’t sell to other countries", "It has to stop growing all other crops by law", "Its climate becomes too cool for the crop"], why: "This is called commodity dependence. The price is set by world demand, and the farmers can’t control it." }
  },
  {
    topic: "5.10", name: "Water it takes to produce one kilogram", unit: "liters", when: "world average",
    credit: "Mekonnen and Hoekstra’s estimates, as listed on Wikipedia, Water footprint",
    think: "Meat uses water twice, because animals eat crops that needed water too. Most of the water is rain, but some is pumped from rivers and wells. A kilogram is about 2.2 pounds.",
    items: [
      { name: "Almonds, shelled", short: "Almonds", value: 16194, why: "The trees need water all year for a small weight of nuts." },
      { name: "Beef", value: 15415, why: "Cattle eat a lot of feed and grass over a long life." },
      { name: "Pork", value: 5988, why: "Pigs turn feed into meat better than cattle do." },
      { name: "Chicken", value: 4325, why: "Chickens grow quickly, so they need less feed than cattle or pigs." },
      { name: "Rice", value: 2497, why: "It’s often grown in flooded fields." },
      { name: "Wheat bread", value: 1608, why: "People eat the grain directly, so there are no animals to feed." },
      { name: "Apples", value: 822, why: "Trees give a lot of fruit by weight, and much of that weight is water." },
      { name: "Tomatoes", value: 214, why: "They give a very heavy harvest from a small area." }
    ],
    ask: { prompt: "Why does beef take so much more water than bread?", options: ["Cattle eat crops and grass that needed water", "Cattle drink more water than wheat fields get", "Beef is washed many times before it’s sold", "Wheat grows without any water"], why: "Nearly all of the water goes into growing feed. This is one way that eating more meat changes the environment." }
  },
  {
    topic: "5.11", name: "People who don’t get enough food", value: "#%", unit: "of the country", when: "2024",
    credit: "UN Food and Agriculture Organization, from World Bank data",
    think: "The world grows enough food for everyone. Hunger comes from war, poverty, drought and trouble getting food to people.",
    items: [
      { name: "Somalia", value: 56.5, why: "Years of war and repeated droughts have hit farms and herds." },
      { name: "Haiti", value: 51.4, why: "Violence blocks roads and markets, and food prices are high." },
      { name: "Madagascar", value: 41.8, why: "Droughts and cyclones hurt small farms, and most people are poor." },
      { name: "Kenya", value: 34.9, why: "Droughts and high food prices leave many people short." },
      { name: "Nigeria", value: 22.2, why: "Fighting in the north keeps farmers off their land." },
      { name: "Pakistan", value: 16.1, why: "Floods and rising prices have made food harder to afford." },
      { name: "India", value: 9.8, why: "The share is much lower than it used to be, but that is still more than 100 million people." },
      { name: "Mexico", value: 3.1, why: "Most people can get food, though poor rural areas have a harder time." }
    ],
    ask: { prompt: "What do the countries with the most hunger tend to share?", options: ["Conflict, poverty or repeated droughts", "Farmers who grow only crops for fuel", "Governments that ban food imports", "Too many machines on their farms"], why: "The main problem is access. Food may exist, but people can’t afford it or it can’t reach them." }
  },
  {
    topic: "5.12", name: "Working women who farm", value: "#%", unit: "of employed women", when: "2025",
    credit: "World Bank, International Labour Organization estimates",
    think: "Where most food is grown by hand for the family, women do much of the work. Where farms use machines, most women work in other jobs.",
    items: [
      { name: "Burundi", value: 93, why: "Women do much of the work on small family plots." },
      { name: "Uganda", value: 71, why: "Women grow much of the food that families eat, but fewer of them own land." },
      { name: "India", value: 60, why: "Many men have left for city jobs, and women have taken on more of the farm work." },
      { name: "Vietnam", value: 24, why: "Many women have moved to jobs in clothing and electronics factories." },
      { name: "Brazil", value: 3, why: "Large farms there use machines, and most women work in services." },
      { name: "United States", value: 1, why: "Very few people of any kind work on farms, though many women run them." }
    ],
    ask: { prompt: "Which change would most help women farmers in places like Uganda grow more?", options: ["Equal rights to own land and get loans", "Laws that keep women from selling crops", "Replacing food crops with coffee", "Moving their farms closer to the coast"], why: "Women farmers often can’t own land or borrow money, so it’s harder for them to buy better seeds and tools." }
  }
]);
