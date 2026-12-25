// COURSES, UNITS AND TOPICS. Topic numbers are what questions and links use.
// The unit each class is on now is in current-units.txt.
// The questions for each unit are in a folder named after the course, such as us-history/unit-6.txt.

// Settings for the whole site
const SITE = {
  repository: "https://github.com/adamhamlin20-netizen/Entry-Tickets", // for the teacher pages' edit links
  timeZone: "America/Denver", // decides when the daily ticket changes
  start: "2026-08-03", // the Monday that daily tickets count from. Changing it changes every day's ticket
  skillsFrom: "2027-01-08", // the first Friday with a skills game. Then it's every other Friday
  extraTime: 1.5, // how much longer a game's clock gets with a code for extra time. 1.5 is time and a half, 2 is double time
};

// Each class has:
//   id       used in links and as the name of its folder. Never change it, or old links stop working
//   color    its color on the home page. Its picture there is covers/<id>.svg, 400 by 300
//   source   where its units and topics come from
//   exam     AP classes only: the middle of each unit's share of the exam in percent, from the course description. AP Review uses it
// Add a new class at the END of the list. The order decides which game each class gets on a day.
const COURSES = [
  {
    id: "us-history", name: "US History", color: "#c8283a",
    source: "AP U.S. History Course and Exam Description, effective Fall 2026",
    exam: { 1: 5, 2: 7, 3: 13.5, 4: 13.5, 5: 13.5, 6: 13.5, 7: 13.5, 8: 13.5, 9: 5 },
    units: [
      { id: 1, name: "Period 1: 1491–1607", topics: {
        "1.1": "Contextualizing Period 1",
        "1.2": "Native American Societies Before European Contact",
        "1.3": "European Exploration in the Americas",
        "1.4": "Columbian Exchange, Spanish Exploration, and Conquest",
        "1.5": "Labor, Slavery, and Caste in the Spanish Colonial System",
        "1.6": "Cultural Interactions Between Europeans, Native Americans, and Africans",
        "1.7": "Causation in Period 1" } },
      { id: 2, name: "Period 2: 1607–1754", topics: {
        "2.1": "Contextualizing Period 2",
        "2.2": "European Colonization",
        "2.3": "The Regions of British Colonies",
        "2.4": "Transatlantic Trade",
        "2.5": "Interactions Between American Indians and Europeans",
        "2.6": "Slavery in the British Colonies",
        "2.7": "Colonial Society and Culture",
        "2.8": "Comparison in Period 2" } },
      { id: 3, name: "Period 3: 1754–1800", topics: {
        "3.1": "Contextualizing Period 3",
        "3.2": "The Seven Years’ War (The French and Indian War)",
        "3.3": "Taxation Without Representation",
        "3.4": "Philosophical Foundations of the American Revolution",
        "3.5": "The American Revolution",
        "3.6": "The Influence of Revolutionary Ideals",
        "3.7": "The Articles of Confederation",
        "3.8": "The Constitutional Convention and Debates over Ratification",
        "3.9": "The Constitution",
        "3.10": "Shaping a New Republic",
        "3.11": "Developing an American Identity",
        "3.12": "Movement in the Early Republic",
        "3.13": "Continuity and Change in Period 3" } },
      { id: 4, name: "Period 4: 1800–1848", topics: {
        "4.1": "Contextualizing Period 4",
        "4.2": "The Rise of Political Parties and the Era of Jefferson",
        "4.3": "Politics and Regional Interests",
        "4.4": "America on the World Stage",
        "4.5": "Market Revolution: Industrialization",
        "4.6": "Market Revolution: Society and Culture",
        "4.7": "Expanding Democracy",
        "4.8": "Jackson and Federal Power",
        "4.9": "The Development of an American Culture",
        "4.10": "The Second Great Awakening",
        "4.11": "An Age of Reform",
        "4.12": "African Americans in the Early Republic",
        "4.13": "The Society of the South in the Early Republic",
        "4.14": "Causation in Period 4" } },
      { id: 5, name: "Period 5: 1844–1877", topics: {
        "5.1": "Contextualizing Period 5",
        "5.2": "Manifest Destiny",
        "5.3": "The Mexican–American War",
        "5.4": "The Compromise of 1850",
        "5.5": "Sectional Conflict: Regional Differences",
        "5.6": "Failure of Compromise",
        "5.7": "Election of 1860 and Secession",
        "5.8": "Military Conflict in the Civil War",
        "5.9": "Government Policies During the Civil War",
        "5.10": "Reconstruction",
        "5.11": "Failure of Reconstruction",
        "5.12": "Comparison in Period 5" } },
      { id: 6, name: "Period 6: 1865–1898", topics: {
        "6.1": "Contextualizing Period 6",
        "6.2": "Westward Expansion: Economic Development",
        "6.3": "Westward Expansion: Social and Cultural Development",
        "6.4": "The “New South”",
        "6.5": "Technological Innovation",
        "6.6": "The Rise of Industrial Capitalism",
        "6.7": "Labor in the Gilded Age",
        "6.8": "Immigration and Migration in the Gilded Age",
        "6.9": "Responses to Immigration in the Gilded Age",
        "6.10": "Development of the Middle Class",
        "6.11": "Reform in the Gilded Age",
        "6.12": "Controversies over the Role of Government in the Gilded Age",
        "6.13": "Politics in the Gilded Age",
        "6.14": "Continuity and Change in Period 6" } },
      { id: 7, name: "Period 7: 1890–1945", topics: {
        "7.1": "Contextualizing Period 7",
        "7.2": "Imperialism: Debates",
        "7.3": "The Spanish–American War",
        "7.4": "The Progressives",
        "7.5": "World War I: Military and Diplomacy",
        "7.6": "World War I: Home Front",
        "7.7": "1920s: Innovations in Communication and Technology",
        "7.8": "1920s: Cultural and Political Controversies",
        "7.9": "The Great Depression",
        "7.10": "The New Deal",
        "7.11": "Interwar Foreign Policy",
        "7.12": "World War II: Mobilization",
        "7.13": "World War II: Military",
        "7.14": "Postwar Diplomacy",
        "7.15": "Comparison in Period 7" } },
      { id: 8, name: "Period 8: 1945–1980", topics: {
        "8.1": "Contextualizing Period 8",
        "8.2": "The Cold War from 1945 to 1980",
        "8.3": "The Red Scare",
        "8.4": "Economy after 1945",
        "8.5": "Culture after 1945",
        "8.6": "Early Steps in the Civil Rights Movement (1940s and 1950s)",
        "8.7": "America as a World Power",
        "8.8": "The Vietnam War",
        "8.9": "The Great Society",
        "8.10": "The African American Civil Rights Movement (1960s)",
        "8.11": "The Civil Rights Movement Expands",
        "8.12": "Youth Culture of the 1960s",
        "8.13": "The Environment and Natural Resources from 1968 to 1980",
        "8.14": "Society in Transition",
        "8.15": "Continuity and Change in Period 8" } },
      { id: 9, name: "Period 9: 1980–Present", topics: {
        "9.1": "Contextualizing Period 9",
        "9.2": "Reagan and Conservatism",
        "9.3": "The End of the Cold War",
        "9.4": "A Changing Economy",
        "9.5": "Migration and Immigration in the 1990s and 2000s",
        "9.6": "Challenges of the 21st Century",
        "9.7": "Causation in Period 9" } }
    ]
  },
  {
    id: "human-geography", name: "Human Geography", color: "#0a6791",
    source: "AP Human Geography Course and Exam Description",
    exam: { 1: 9, 2: 14.5, 3: 14.5, 4: 14.5, 5: 14.5, 6: 14.5, 7: 14.5 },
    units: [
      { id: 1, name: "Unit 1: Thinking Geographically", topics: {
        "1.1": "Introduction to Maps",
        "1.2": "Geographic Data",
        "1.3": "The Power of Geographic Data",
        "1.4": "Spatial Concepts",
        "1.5": "Human–Environmental Interaction",
        "1.6": "Scales of Analysis",
        "1.7": "Regional Analysis" } },
      { id: 2, name: "Unit 2: Population and Migration Patterns and Processes", topics: {
        "2.1": "Population Distribution",
        "2.2": "Consequences of Population Distribution",
        "2.3": "Population Composition",
        "2.4": "Population Dynamics",
        "2.5": "The Demographic Transition Model",
        "2.6": "Malthusian Theory",
        "2.7": "Population Policies",
        "2.8": "Women and Demographic Change",
        "2.9": "Aging Populations",
        "2.10": "Causes of Migration",
        "2.11": "Forced and Voluntary Migration",
        "2.12": "Effects of Migration" } },
      { id: 3, name: "Unit 3: Cultural Patterns and Processes", topics: {
        "3.1": "Introduction to Culture",
        "3.2": "Cultural Landscapes",
        "3.3": "Cultural Patterns",
        "3.4": "Types of Diffusion",
        "3.5": "Historical Causes of Diffusion",
        "3.6": "Contemporary Causes of Diffusion",
        "3.7": "Diffusion of Religion and Language",
        "3.8": "Effects of Diffusion" } },
      { id: 4, name: "Unit 4: Political Patterns and Processes", topics: {
        "4.1": "Introduction to Political Geography",
        "4.2": "Political Processes",
        "4.3": "Political Power and Territoriality",
        "4.4": "Defining Political Boundaries",
        "4.5": "The Function of Political Boundaries",
        "4.6": "Internal Boundaries",
        "4.7": "Forms of Governance",
        "4.8": "Defining Devolutionary Factors",
        "4.9": "Challenges to Sovereignty",
        "4.10": "Consequences of Centrifugal and Centripetal Forces" } },
      { id: 5, name: "Unit 5: Agriculture and Rural Land-Use Patterns and Processes", topics: {
        "5.1": "Introduction to Agriculture",
        "5.2": "Settlement Patterns and Survey Methods",
        "5.3": "Agricultural Origins and Diffusions",
        "5.4": "The Second Agricultural Revolution",
        "5.5": "The Green Revolution",
        "5.6": "Agricultural Production Regions",
        "5.7": "Spatial Organization of Agriculture",
        "5.8": "Von Thünen Model",
        "5.9": "The Global System of Agriculture",
        "5.10": "Consequences of Agricultural Practices",
        "5.11": "Challenges of Contemporary Agriculture",
        "5.12": "Women in Agriculture" } },
      { id: 6, name: "Unit 6: Cities and Urban Land-Use Patterns and Processes", topics: {
        "6.1": "The Origin and Influences of Urbanization",
        "6.2": "Cities Across the World",
        "6.3": "Cities and Globalization",
        "6.4": "The Size and Distribution of Cities",
        "6.5": "The Internal Structure of Cities",
        "6.6": "Density and Land Use",
        "6.7": "Infrastructure",
        "6.8": "Urban Sustainability",
        "6.9": "Urban Data",
        "6.10": "Challenges of Urban Changes",
        "6.11": "Challenges of Urban Sustainability" } },
      { id: 7, name: "Unit 7: Industrial and Economic Development Patterns and Processes", topics: {
        "7.1": "The Industrial Revolution",
        "7.2": "Economic Sectors and Patterns",
        "7.3": "Measures of Development",
        "7.4": "Women and Economic Development",
        "7.5": "Theories of Development",
        "7.6": "Trade and the World Economy",
        "7.7": "Changes as a Result of the World Economy",
        "7.8": "Sustainable Development" } }
    ]
  },
  {
    id: "personal-finance", name: "Personal Finance", color: "#69307a",
    source: "NGPF Semester Course",
    units: [
      { id: 1, name: "Unit 1: Making Money Decisions", topics: {
        "1.1": "Your Values and Money",
        "1.2": "Your Brain and Money",
        "1.3": "Making Financial Decisions" } },
      { id: 2, name: "Unit 2: Banking", topics: {
        "2.1": "Checking Accounts",
        "2.2": "Savings Accounts",
        "2.3": "Beware of Banking Fees",
        "2.4": "Being Unbanked",
        "2.5": "Strategies to Save",
        "2.6": "Challenges to Saving",
        "2.7": "Digital Banking" } },
      { id: 3, name: "Unit 3: Investing", topics: {
        "3.1": "Intro to Investing",
        "3.2": "Why Should I Invest?",
        "3.3": "What is the Stock Market?",
        "3.4": "Stocks and Bonds",
        "3.5": "Managing Risk",
        "3.6": "Investing in Funds",
        "3.7": "Start Investing",
        "3.8": "The Importance of Investing for Retirement",
        "3.9": "How to Invest for Retirement",
        "3.10": "Revisit Stax" } },
      { id: 4, name: "Unit 4: Types of Credit", topics: {
        "4.1": "Intro to Credit",
        "4.2": "Young People & Credit Cards",
        "4.3": "Using Credit Cards Wisely",
        "4.4": "Loan Fundamentals",
        "4.5": "Auto Loans & Mortgages",
        "4.6": "Predatory Lending" } },
      { id: 5, name: "Unit 5: Managing Credit", topics: {
        "5.1": "Debt Management",
        "5.2": "Your Credit Report",
        "5.3": "Your Credit Score",
        "5.4": "Building Credit From Scratch" } },
      { id: 6, name: "Unit 6: Paying for College", topics: {
        "6.1": "The Cost of Attending College",
        "6.2": "Applying for the FAFSA",
        "6.3": "Scholarships and Grants",
        "6.4": "Subsidized vs. Unsubsidized Student Loans",
        "6.5": "Private Student Loans",
        "6.6": "Financial Aid Packages",
        "6.7": "Student Loan Repayment",
        "6.8": "Time for Payback" } },
      { id: 7, name: "Unit 7: Career", topics: {
        "7.1": "Career Exploration",
        "7.2": "Finding a Job",
        "7.3": "Resumes and Cover Letters",
        "7.4": "Interview Tips",
        "7.5": "The Interview",
        "7.6": "Starting a New Job" } },
      { id: 8, name: "Unit 8: Insurance", topics: {
        "8.1": "Intro to Insurance",
        "8.2": "Auto Insurance",
        "8.3": "Renters & Homeowners Insurance",
        "8.4": "How Health Insurance Works",
        "8.5": "How to Access Health Insurance",
        "8.6": "Other Types of Insurance" } },
      { id: 9, name: "Unit 9: Taxes", topics: {
        "9.1": "Taxes and Your Paystub",
        "9.2": "How Your Taxes Are Spent",
        "9.3": "The Tax Cycle and Job Paperwork",
        "9.4": "Teens and Taxes",
        "9.5": "How to File Your Taxes",
        "9.6": "Time to File" } },
      { id: 10, name: "Unit 10: Budgeting", topics: {
        "10.1": "Budgeting Basics",
        "10.2": "Budgeting Strategies",
        "10.3": "Budgeting for Food and Rent",
        "10.4": "Sharing Living Expenses",
        "10.5": "Budgeting for Transportation",
        "10.6": "Your First Budget" } },
      { id: 11, name: "Unit 11: Consumer Skills", topics: {
        "11.1": "Your Money & Social Media",
        "11.2": "Advertisements & Dark Patterns",
        "11.3": "Comparison Shopping",
        "11.4": "Identity Theft",
        "11.5": "Scams & Fraud" } }
    ]
  }
];
