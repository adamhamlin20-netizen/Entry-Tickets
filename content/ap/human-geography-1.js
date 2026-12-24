// AP practice sets for Human Geography, Unit 1. One source, three questions and a short answer. Format: content/README.md, "AP practice sets"
addSets("human-geography", 1, [
  {
    topic: "1.4",
    source: { image: "ap-store-visits.svg", alt: "Column chart of how many times a year people visit one grocery store, by how far away they live. 1 mile: 62 visits. 3 miles: 40. 6 miles: 18. 10 miles: 7. 20 miles: 1.", credit: "Chart made for this site. The store and its numbers are made up." },
    questions: [
      { prompt: "Which concept does the chart show?", options: ["Distance decay", "Space-time compression", "Environmental determinism", "Relative location"], why: "Distance decay means that places interact less as the distance between them grows." },
      { prompt: "Which change would most likely flatten the pattern, so distance mattered less?", options: ["The store starts to deliver online orders", "A second store opens beside this one", "The price of gas doubles in one year", "The road to the store is closed for repairs"], why: "Delivery removes the trip. Technology that makes distance matter less is an example of space-time compression." },
      { prompt: "A new store opens 6 miles away. Which customers will this store most likely lose?", options: ["Those who live closer to the new store", "Those who live within 1 mile of this store", "Those who have shopped here the longest", "Those who visit more than once each week"], why: "People tend to choose the nearest place that meets their needs, because a shorter trip costs less time and money." }
    ],
    write: {
      prompt: "Explain ONE way that modern technology has reduced the effect of distance on how people or businesses interact.",
      earns: ["Names a specific technology, such as video calls, container ships or online shopping", "Explains how it makes distance matter less"],
      example: "Video calls let people in different countries work together at the same time. A company in Denver can hire a designer in India and meet every day, so the distance between them hardly affects their work."
    }
  },
  {
    topic: "1.3",
    source: { text: "A city wants to open two health clinics. A planner uses a computer program to stack several maps of the city: where people without cars live, where the bus routes run, how old residents are and where clinics already exist. The planner also visits three neighborhoods and asks people what makes it hard to see a doctor.", credit: "Example written for this site, based on how city planners work" },
    questions: [
      { prompt: "Which tool stacks maps in layers like this?", options: ["A geographic information system", "A global positioning system", "A satellite sensor", "A paper reference map"], why: "A geographic information system, or GIS, stores data in layers so people can look for patterns among them." },
      { prompt: "Which part of the planner’s work collects qualitative data?", options: ["Asking residents what makes it hard to see a doctor", "Counting the people without cars in each area", "Mapping the number of bus stops on each street", "Finding the average age of people on each block"], why: "Residents’ own words describe experiences. Counts and averages are quantitative data." },
      { prompt: "Which spot would the layers most likely suggest for a new clinic?", options: ["On a bus route, near many older residents without cars", "Beside a clinic that is already open and easy to reach", "At the edge of the city, where the land costs the least", "In an area where most people own at least two cars"], why: "Putting the layers together shows where the need is high and people can still get there." }
    ],
    write: {
      prompt: "Explain ONE way that a government could use geographic data to help people after a natural disaster.",
      earns: ["Names a specific kind of data, such as satellite images or population maps", "Explains the decision that the data would help the government make"],
      example: "After a hurricane, a government can compare satellite images from before and after the storm. The images show which roads and homes are flooded, so leaders know where to send boats, food and doctors first."
    }
  },
  {
    topic: "1.7",
    source: { text: "Region 1 is the state of Colorado, where everyone follows the same state laws. Region 2 is the area around Denver where people watch the city’s TV news. It is strongest near the city and fades farther out. Region 3 is “the Midwest.” People disagree about which states belong to it.", credit: "Descriptions written for this site" },
    questions: [
      { prompt: "What type of region is Region 2?", options: ["Functional", "Formal", "Perceptual", "Physical"], why: "A functional, or nodal, region is organized around a central point, such as a city’s TV stations." },
      { prompt: "Why do people disagree about the borders of Region 3?", options: ["It is based on feelings and ideas", "It is based on laws that often change", "Its borders are set by each state", "It has never been shown on a map"], why: "A perceptual, or vernacular, region exists in people’s minds, so its edges depend on whom you ask." },
      { prompt: "Which is another example of the same type of region as Region 1?", options: ["The country of Brazil", "The delivery area of a pizza shop", "The part of town people call “uptown”", "The area an airport serves"], why: "A formal region shares a measured trait across its whole area, such as one government or one main language." }
    ],
    write: {
      prompt: "Explain ONE way that looking at a different scale, such as a county in place of a country, can change what a map shows.",
      earns: ["Gives a specific example with two scales", "Explains what shows up at one scale but is hidden at the other"],
      example: "A map of income by country can make the United States look wealthy everywhere. A map by county shows areas with high poverty, such as parts of Appalachia, that the national average hides."
    }
  }
]);
