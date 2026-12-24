// Figures for Skyline. US History, Period 7. Format: content/README.md, "Figures"
addFigures("us-history", 7, [
  {
    topic: "7.4", name: "Vote for Theodore Roosevelt’s Progressive Party", value: "#%", unit: "of the state’s vote", when: "1912",
    credit: "Results by state, as listed on Wikipedia, 1912 United States presidential election",
    think: "Roosevelt left the Republicans and ran as a Progressive against Taft and Wilson. Think about where reform ideas were popular, and which party ran the South.",
    items: [
      { name: "South Dakota", value: 50.6, why: "Progressives ran the Republican Party there, and Taft wasn’t even on the ballot." },
      { name: "California", value: 41.8, why: "Its reform governor, Hiram Johnson, was Roosevelt’s running mate." },
      { name: "Michigan", value: 39.0, why: "It was one of the six states that Roosevelt won." },
      { name: "Pennsylvania", short: "Pennsyl\u00advania", value: 36.5, why: "Roosevelt won this big industrial state." },
      { name: "New York", value: 24.6, why: "Republicans in his home state split between him and Taft, and Wilson won it." },
      { name: "Wisconsin", value: 15.6, why: "It was a reform state, but its own leader, Robert La Follette, refused to back Roosevelt." },
      { name: "Texas", value: 8.9, why: "Democrats controlled the South, so most votes went to Wilson." },
      { name: "South Carolina", value: 2.6, why: "Democrats controlled the state, and most Black citizens were kept from voting." }
    ],
    ask: { prompt: "How did Roosevelt’s run as a Progressive change the 1912 election?", options: ["It split Republican voters, so Wilson won", "It won him the most electoral votes", "It turned the South away from the Democrats", "It gave Taft enough votes for a second term"], why: "Roosevelt and Taft together got more votes than Wilson, but they divided the Republican vote. Wilson won 40 states." }
  },
  {
    topic: "7.5", name: "Soldiers and sailors who died in World War I", unit: "million (lowest estimate)", when: "1914 to 1918",
    credit: "Lowest estimates listed on Wikipedia, World War I casualties. Historians’ totals differ",
    think: "Two things matter most: how long a country was in the war, and how much of the fighting its army did. When did the United States join?",
    items: [
      { name: "Germany", value: 2.04, why: "It fought on two fronts for most of the war." },
      { name: "Russia", value: 1.70, why: "It lost huge numbers of men before revolution pulled it out of the war." },
      { name: "France", value: 1.36, why: "Much of the Western Front ran through France, and its army fought there all four years." },
      { name: "Austria-Hungary", value: 1.20, why: "It fought Serbia, Russia and Italy." },
      { name: "United Kingdom", value: 0.89, why: "It fought from 1914 to the end, mostly in the trenches of France and Belgium." },
      { name: "Italy", value: 0.46, why: "It joined the Allies in 1915 and fought Austria-Hungary in the mountains." },
      { name: "Ottoman Empire", value: 0.33, why: "Disease killed many of its soldiers, along with the fighting." },
      { name: "United States", value: 0.12, why: "It didn’t join until April 1917, and more of its troops died from disease than in battle." }
    ],
    ask: { prompt: "Why did the United States lose far fewer soldiers than France or Germany?", options: ["It entered in 1917, after years of fighting", "Its soldiers never fought in the trenches", "It sent only supplies to the Allies", "It fought only against the Ottoman Empire"], why: "The war began in 1914. The United States stayed neutral until 1917, and most of its troops reached the front in 1918." }
  },
  {
    topic: "7.6", name: "Growth in the Black share of a city’s people", value: "#×", unit: "its 1910 share", when: "1910 to 1940",
    credit: "Worked out from census percentages on Wikipedia, Great Migration (African American)",
    think: "In the Great Migration, Black Southerners moved north for jobs and to get away from Jim Crow. This is growth, so look for new factory cities that had few Black residents in 1910.",
    items: [
      { name: "Detroit", value: 7.7, why: "Car factories and war work drew people there. The share went from 1.2% to 9.2%." },
      { name: "Cleveland", value: 6.4, why: "Steel mills and factories hired new workers. The share went from 1.5% to 9.6%." },
      { name: "Chicago", value: 4.1, why: "Rail lines from Mississippi led straight there. The share went from 2.0% to 8.2%." },
      { name: "New York", value: 3.2, why: "Harlem became a center of Black life. The share went from 1.9% to 6.1%." },
      { name: "Philadelphia", short: "Phila\u00addelphia", value: 2.4, why: "It already had an old, large Black community. The share went from 5.5% to 13.0%." },
      { name: "St. Louis", value: 2.1, why: "It started with the highest share in this group. It went from 6.4% to 13.3%." },
      { name: "Pittsburgh", value: 1.9, why: "Black workers were already in its steel mills. The share went from 4.8% to 9.3%." }
    ],
    ask: { prompt: "What opened factory jobs in northern cities to Black Southerners during World War I?", options: ["Immigration dropped while war orders rose", "Congress banned segregation in factories", "Southern states paid workers to leave", "Northern unions welcomed all workers"], why: "The war cut off immigration from Europe just as factories needed more workers, so employers recruited in the South." }
  },
  {
    topic: "7.8", name: "People allowed to immigrate each year", unit: "people a year", when: "1925 to 1927",
    credit: "Statistical Abstract of the United States, 1929",
    think: "The Immigration Act of 1924 gave each country a quota based on who was living in the United States in 1890. That was before most southern and eastern Europeans arrived.",
    items: [
      { name: "Germany", value: 51227, why: "Millions of Germans had come before 1890, so its quota was the largest." },
      { name: "Great Britain", value: 34007, why: "Congress favored northern and western Europe." },
      { name: "Ireland", value: 28567, why: "The huge Irish immigration of the mid 1800s counted toward its quota." },
      { name: "Poland", value: 5982, why: "Most Polish immigrants came after 1890, so few were counted." },
      { name: "Italy", value: 3845, why: "More than 200,000 Italians had come in some years before the war. Now fewer than 4,000 could." },
      { name: "Russia", value: 2248, why: "Fear of communism and of eastern European immigrants helped the law pass." },
      { name: "Greece", value: 100, why: "It got the smallest quota the law gave out." }
    ],
    ask: { prompt: "Why did Congress use the 1890 census instead of a newer one?", options: ["To favor northern and western Europeans", "To let in more people from Italy and Russia", "To treat every country in Europe equally", "To bring in more workers from Asia"], why: "In 1890 most immigrants were still from northern and western Europe. Using that year kept the quotas for Italy, Poland, Russia and Greece tiny." }
  },
  {
    topic: "7.9", name: "Workers without a job", value: "#%", unit: "of workers", when: "",
    credit: "US Census Bureau, Historical Statistics of the United States",
    think: "The stock market crashed in October 1929. The New Deal began in 1933. War production took off in the early 1940s.",
    items: [
      { name: "1929", value: 3.2, why: "Most of the year came before the crash." },
      { name: "1931", value: 15.9, why: "Banks and businesses were failing across the country." },
      { name: "1933", value: 24.9, why: "This was the worst year. About one worker in four had no job when Roosevelt took office." },
      { name: "1935", value: 20.1, why: "New Deal programs had started, but one worker in five still had no job." },
      { name: "1937", value: 14.3, why: "The economy had been getting better for four years." },
      { name: "1939", value: 17.2, why: "The country was still recovering from a second slump that hit in 1937 and 1938." },
      { name: "1941", value: 9.9, why: "Factories were hiring to make weapons for the Allies and for the United States." },
      { name: "1943", value: 1.9, why: "Millions were in uniform, and war factories needed everyone they could get." }
    ],
    ask: { prompt: "What do these numbers suggest about how the Great Depression ended?", options: ["The New Deal helped, but war production ended it", "The New Deal ended it by 1935", "It was over before Roosevelt took office", "The war brought high unemployment back"], why: "Unemployment fell during the New Deal, but it was still about 17% in 1939. It dropped below 10% only with war production." }
  },
  {
    topic: "7.10", name: "What the Works Progress Administration built", unit: "new ones built", when: "1935 to 1943",
    credit: "Counts from Wikipedia, Works Progress Administration. The number for bridges is “over 10,000”",
    think: "The WPA was the New Deal’s largest jobs program. It paid people without jobs to build things the public could use. Which would towns all over the country need the most?",
    items: [
      { name: "Bridges", value: 10000, why: "Roads and bridges took more WPA workers than any other kind of project." },
      { name: "Gyms, auditoriums and recreation buildings", short: "Gyms and halls", value: 9300, why: "Towns used them for sports, meetings and shows." },
      { name: "Schools", value: 5900, why: "Some WPA schools are still open today." },
      { name: "Playgrounds", short: "Play\u00adgrounds", value: 3185, why: "They were quick to build and gave work to people nearby." },
      { name: "Parks", value: 1686, why: "Together these parks covered about 75,000 acres." },
      { name: "Libraries", value: 1000, why: "The WPA also paid librarians, including some who carried books on horseback in Kentucky." },
      { name: "Swimming pools", value: 805, why: "Many were large city pools." }
    ],
    ask: { prompt: "What was the main purpose of the WPA?", options: ["To give jobs to people who were out of work", "To pay retired workers a monthly check", "To insure the money people kept in banks", "To help workers form unions"], why: "The WPA hired about 8.5 million people. Pensions came from Social Security, and the FDIC insured bank accounts." }
  },
  {
    topic: "7.11", name: "Lend-Lease aid from the United States", value: "$#", unit: "billion", when: "1941 to 1945",
    credit: "Totals from Wikipedia, Lend-Lease",
    think: "Lend-Lease began in March 1941, before the United States was in the war. It sent weapons, food and trucks to countries fighting the Axis. Who was already fighting?",
    items: [
      { name: "British Empire", value: 31.4, why: "Britain was running out of money to buy weapons, so it was the first reason for the program." },
      { name: "Soviet Union", value: 11.0, why: "Germany invaded it in June 1941, and American trucks and food helped it fight back." },
      { name: "Free France", value: 3.2, why: "Germany had taken over France, but French forces fought on from overseas." },
      { name: "China", value: 1.6, why: "It had been fighting Japan since 1937, but supplies were hard to get in." },
      { name: "Brazil", value: 0.4, why: "It let the United States use its air bases, and later sent troops to Italy." }
    ],
    ask: { prompt: "What did Lend-Lease show about American foreign policy in early 1941?", options: ["The country was moving away from neutrality", "The country had already declared war on Germany", "The country was going back to isolation", "The country wanted to stay out of all trade"], why: "Earlier neutrality laws limited sales to countries at war. Lend-Lease openly helped one side, months before Pearl Harbor." }
  },
  {
    topic: "7.12", name: "Military planes built in the United States", unit: "planes", when: "",
    credit: "Totals from Wikipedia, United States aircraft production during World War II",
    think: "Factories needed time to switch from cars to planes. Production grew as the war went on. Watch for the two that cover only part of a year.",
    items: [
      { name: "July to December 1940", short: "Late 1940", value: 3611, why: "The country was still neutral and was just starting to build up." },
      { name: "1941", value: 18466, why: "Factories were building for the Allies and for the United States. Pearl Harbor came in December." },
      { name: "1942", value: 46907, why: "In the first full year of war, car makers stopped making cars and switched to war goods." },
      { name: "1943", value: 84853, why: "Huge new plants were running, with millions of women on the job." },
      { name: "1944", value: 96270, why: "This was the peak, at more than 260 planes a day." },
      { name: "January to August 1945", short: "1945, to August", value: 45852, why: "Orders were cut as victory got close, and Japan surrendered in August." }
    ],
    ask: { prompt: "How could the United States raise production this fast?", options: ["The government ran the economy around the war", "It bought most of its planes from Britain", "It cut taxes and left factories alone", "It moved its factories to Europe"], why: "Agencies such as the War Production Board turned factories over to war goods, and women and Black workers filled many of the new jobs." }
  }
]);
