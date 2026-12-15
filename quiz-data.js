// Gender and Society (GnS) — Complete Quiz Bank, Flashcards & Study Reviewer
// Sources: All 8 GnS Modules (1-Legal-basis through 8-Issues-Gender-is-a-Development-Issue)

const GNS_DATA = {
  meta: {
    title: "Gender & Society (GnS) Reviewer",
    subtitle: "Complete 8-Module Gender & Society Exam Reviewer",
    sources: [
      "1-Legal-basis.pptx",
      "2-GAD-Basic-concepts.pdf",
      "3-SOGIE.pdf",
      "4-Sexuality.pdf",
      "5a-Theories.pdf",
      "6-Approaches-GenderAnalysis.pptx",
      "7-Approaches-Others.pptx",
      "8-Issues-Gender-is-a-Development-Issue.pdf"
    ]
  },

  topics: [
    { id: "mod1-legal", name: "Mod. 1: Legal Basis & Paradigms", short: "M1: Legal Basis", deck: "Mod 1" },
    { id: "mod2-concepts", name: "Mod. 2: Basic Gender Concepts", short: "M2: Basic Concepts", deck: "Mod 2" },
    { id: "mod3-sogie", name: "Mod. 3: SOGIE", short: "M3: SOGIE", deck: "Mod 3" },
    { id: "mod4-sexuality", name: "Mod. 4: Human Sexuality", short: "M4: Sexuality", deck: "Mod 4" },
    { id: "mod5-theories", name: "Mod. 5: Gender Theories", short: "M5: Theories", deck: "Mod 5" },
    { id: "ga-basics", name: "Mod. 6A: Gender Analysis Basics", short: "M6A: GA Basics", deck: "Mod 6" },
    { id: "ga-levels", name: "Mod. 6B: Levels, Flow & Situational Analysis", short: "M6B: Levels & Flow", deck: "Mod 6" },
    { id: "ga-questions", name: "Mod. 6C: Roles, Resources & Power", short: "M6C: Roles & Power", deck: "Mod 6" },
    { id: "ga-tools", name: "Mod. 6D: Capacities, Process & 24-Hr Profile", short: "M6D: 24-Hr & Process", deck: "Mod 6" },
    { id: "other-core", name: "Mod. 7A: Sensitivity, Mainstreaming, RBA & Social Protection", short: "M7A: Sensitivity & RBA", deck: "Mod 7" },
    { id: "other-gad", name: "Mod. 7B: Equality, Empowerment & GAD", short: "M7B: Equality & GAD", deck: "Mod 7" },
    { id: "mod8-dev-laws", name: "Mod. 8: Development, MDGs/SDGs & PH Laws", short: "M8: Dev & Laws", deck: "Mod 8" }
  ],

  questions: [
    // ================= TOPIC 1: GENDER ANALYSIS BASICS =================
    {
      id: 1,
      topic: "ga-basics",
      type: "mcq",
      question: "According to the Gender Analysis presentation, what is the formula that defines Gender Analysis?",
      choices: [
        "Data & Information + Analysis + Gender Perspective = Gender Analysis",
        "Sex-Disaggregated Data + Policy + Implementation = Gender Analysis",
        "Gender Roles + Power Relations + Empowerment = Gender Analysis",
        "Observation + Interviews + Gender Sensitivity = Gender Analysis"
      ],
      answer: 0,
      explanation: "Slide 2 illustrates Gender Analysis with the equation: Data & Information + Analysis + Gender Perspective = Gender Analysis."
    },
    {
      id: 2,
      topic: "ga-basics",
      type: "mcq",
      question: "Which statement BEST describes 'Analysis' as introduced in the Gender Analysis deck?",
      choices: [
        "A legal framework for enforcing equal pay in workplaces",
        "The examination and interpretation of data; a tool for documenting and understanding information",
        "A workshop solely for measuring household income",
        "A political movement aimed at replacing traditional leaders"
      ],
      answer: 1,
      explanation: "Analysis is defined as the examination and interpretation of data, a tool for documenting and understanding, and a process of looking at data and information."
    },
    {
      id: 3,
      topic: "ga-basics",
      type: "mcq",
      question: "Gender analysis is primarily conducted at what stage of a planning process?",
      choices: [
        "Only after a project fails to meet its targets",
        "At the beginning of a planning process",
        "Exclusively during final financial auditing",
        "Only after policies have been enacted into law"
      ],
      answer: 1,
      explanation: "Gender analysis is the process of asking or investigating key questions at the beginning of a planning process to identify gaps, understand why they persist, and choose actions to address them."
    },
    {
      id: 4,
      topic: "ga-basics",
      type: "mcq",
      question: "Gender analysis is described as a tool for achieving what overarching goal?",
      choices: [
        "Economic privatization",
        "Gender neutrality",
        "Gender equality",
        "Cultural uniformity"
      ],
      answer: 2,
      explanation: "Slide 3 explicitly states: 'Gender analysis is a tool for achieving gender equality.'"
    },
    {
      id: 5,
      topic: "ga-basics",
      type: "mcq",
      question: "Which of the following is NOT one of the six key disaggregation questions listed under 'Why Gender Analysis?'",
      choices: [
        "WHO DOES WHAT",
        "WHO HAS WHAT",
        "WHO GAINS and WHO LOSES",
        "WHO PAYS TAXES"
      ],
      answer: 3,
      explanation: "The six questions for disaggregating factors are: WHO DOES WHAT, WHO HAS WHAT, WHO DECIDES, HOW, WHO GAINS, and WHO LOSES."
    },
    {
      id: 6,
      topic: "ga-basics",
      type: "mcq",
      question: "Why do organizations conduct a gender analysis regarding their proposed or existing PPAs (Programs, Projects, and Activities)?",
      choices: [
        "To identify gender issues and design strategies to address them",
        "To eliminate the need for community consultation",
        "To prove that men and women have identical daily routines",
        "To reduce the budget allocated to social welfare"
      ],
      answer: 0,
      explanation: "Gender analysis is a tool to understand social processes, respond with informed and equitable options, identify gender issue/s, and design strategies relevant to proposed/existing PPAs."
    },
    {
      id: 7,
      topic: "ga-basics",
      type: "mcq",
      question: "Which of the following is a specific reason for doing a gender analysis?",
      choices: [
        "To rely on assumptions when designing interventions",
        "To identify and respond to negative unintended consequences of a programme",
        "To focus exclusively on women while ignoring men, girls, and boys",
        "To replace qualitative research with financial reports"
      ],
      answer: 1,
      explanation: "Specific reasons include avoiding assumptions, understanding women, men, girls, and boys separately, making gender mainstreaming possible, and identifying/responding to negative unintended consequences."
    },
    {
      id: 8,
      topic: "ga-basics",
      type: "tf",
      question: "True or False: Gender analysis seeks to understand situations separately for women, men, girls, and boys—not just women alone.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Gender analysis explicitly examines the roles, needs, priorities, and situations separately for women, men, girls, and boys."
    },
    {
      id: 9,
      topic: "ga-basics",
      type: "mcq",
      question: "Which structural influences does a gender analysis help us understand?",
      choices: [
        "Only biological and genetic factors",
        "Cultural, social, political, economic, and environmental structures",
        "Only household budgets and tax brackets",
        "Solely religious doctrines"
      ],
      answer: 1,
      explanation: "Slide 7 lists understanding the influence of cultural, social, political, economic, and environmental structures as a specific reason for doing a gender analysis."
    },
    {
      id: 10,
      topic: "ga-basics",
      type: "tf",
      question: "True or False: One specific reason for doing a gender analysis is to make gender mainstreaming possible and obtain data that makes the case for gender equality.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Slide 8 highlights both making gender mainstreaming possible and obtaining data/information that makes the case for gender equality and women's empowerment."
    },

    // ================= TOPIC 2: LEVELS, FLOW & SITUATIONAL ANALYSIS =================
    {
      id: 11,
      topic: "ga-levels",
      type: "mcq",
      question: "Which tools belong to the 'Household and Community Level' of gender analysis?",
      choices: [
        "Harmonized GAD Guidelines (HGDG) only",
        "Gender gaps, Gender Analysis Matrix (GAM), and 24-hour activity profile",
        "GMEF and GeRL Ka Ba Self Assessment",
        "Magna Carta of Women and Social Insurance"
      ],
      answer: 1,
      explanation: "Household and community level tools are: Gender gaps, Gender Analysis Matrix (GAM), and 24-hour activity profile."
    },
    {
      id: 12,
      topic: "ga-levels",
      type: "mcq",
      question: "Which gender analysis tool is used specifically at the 'Project or Program' level?",
      choices: [
        "24-hour activity profile",
        "Gender Analysis Matrix (GAM)",
        "Harmonized GAD Guidelines (HGDG)",
        "GeRL Ka Ba Self Assessment"
      ],
      answer: 2,
      explanation: "At the Project or Program level, the tool listed is the Harmonized GAD Guidelines (HGDG)."
    },
    {
      id: 13,
      topic: "ga-levels",
      type: "mcq",
      question: "PCW's Gender Mainstreaming Evaluation Framework (GMEF) and the GeRL Ka Ba Self Assessment are used at which level of gender analysis?",
      choices: [
        "Household and community level",
        "Project or program level",
        "Organization or institution level",
        "Individual psychological level"
      ],
      answer: 2,
      explanation: "At the Organization or Institution level, the tools are PCW's Gender Mainstreaming Evaluation Framework (GMEF) and Gender-responsive LGUs (GeRL Ka Ba Self Assessment)."
    },
    {
      id: 14,
      topic: "ga-levels",
      type: "mcq",
      question: "What does the acronym HGDG stand for in Gender Analysis?",
      choices: [
        "Household Gender Data Guide",
        "Harmonized GAD Guidelines",
        "Humanitarian Gender Development Group",
        "Health and Gender Disaggregation Grid"
      ],
      answer: 1,
      explanation: "HGDG stands for Harmonized GAD (Gender and Development) Guidelines, used at the project or program level."
    },
    {
      id: 15,
      topic: "ga-levels",
      type: "mcq",
      question: "What is the correct sequence of the cyclical 'Gender Analysis-Planning Flow'?",
      choices: [
        "GAD goals and targets -> Situation analysis -> Strategy implementation",
        "Situation analysis -> Development and implementation of strategy -> GAD goals and targets (monitoring & assessment)",
        "Budgeting -> Policy approval -> Situation analysis",
        "Data gathering -> Public voting -> Termination of project"
      ],
      answer: 1,
      explanation: "The flow goes: (1) Situation analysis (ID gender issues & investigate causes) -> (2) Development and implementation of strategy (address issues/causes & create opportunities) -> (3) GAD goals and targets (monitoring performance/results & assessment of interventions), which feeds back into Situation analysis."
    },
    {
      id: 16,
      topic: "ga-levels",
      type: "mcq",
      question: "In the 4-step Situational Analysis framework (using Family Planning / Maternal Health as an example), what is Step 1?",
      choices: [
        "Analyze the differential impact of programs or project interventions",
        "Surface the differential situation of men and women",
        "Calculate the total hospital operating costs",
        "Assign productive roles to men and reproductive roles to women"
      ],
      answer: 1,
      explanation: "The 4 steps of Situational Analysis are: (1) Surface the differential situation, (2) Identify differential roles and responsibilities, (3) Analyze differential access to resources, and (4) Analyze differential impact of programs/interventions."
    },
    {
      id: 17,
      topic: "ga-levels",
      type: "mcq",
      question: "In the Family Planning situational analysis case study, why was the available data on couples' access (70% public, 28% private) insufficient for gender analysis?",
      choices: [
        "It only counted private hospitals",
        "There was no sex-disaggregated data showing whether men or women accessed supplies more often",
        "It excluded rural health units (RHUs)",
        "The percentages did not add up to 100%"
      ],
      answer: 1,
      explanation: "Only data on couples' access was available—there was no sex-disaggregated data to see who actually visits the facility more often (males or females) and why."
    },
    {
      id: 18,
      topic: "ga-levels",
      type: "mcq",
      question: "In Step 2 of the Situational Analysis (differential roles), what positive role is suggested for men regarding a birthing woman's delivery?",
      choices: [
        "Deciding alone that she should deliver at home",
        "Assuming the role of an enabler, encouraging her to deliver at a hospital or health center",
        "Leaving all maternal health decisions entirely to hilots",
        "Avoiding involvement because birth is a reproductive role"
      ],
      answer: 1,
      explanation: "Slide 12 asks: 'Should men assume the role of an enabler, encouraging the birthing woman to deliver at the hospital/health center?'"
    },
    {
      id: 19,
      topic: "ga-levels",
      type: "mcq",
      question: "Which of the following are listed as factors contributing to maternal deaths in the presentation?",
      choices: [
        "Overcrowded cities, high literacy, and excessive prenatal visits",
        "Distance to health facilities, 'wait & see' attitude, and late referrals",
        "Too many birthing facilities and lack of hilots",
        "Men's over-participation in family planning"
      ],
      answer: 1,
      explanation: "Slide 16 (Maternal and child health / Ayod) lists three factors contributing to maternal deaths: Distance to health facilities, Wait & see attitude, and Late referrals."
    },
    {
      id: 20,
      topic: "ga-levels",
      type: "mcq",
      question: "In Step 4 of Situational Analysis (differential impact of Responsible Parenthood and Family Planning), how might having the 'desired' number of children differently benefit women and men?",
      choices: [
        "Lesser number of dependents for men; more time for productive work and better health for women",
        "Higher wages for men; more household chores for women",
        "No measurable impact on either men or women",
        "Reduced access to health facilities for both"
      ],
      answer: 0,
      explanation: "Slide 15 contrasts potential impacts: for men, a lesser number of dependents; for women, more time for productive work and better health."
    },

    // ================= TOPIC 3: ROLES, RESOURCES & POWER =================
    {
      id: 21,
      topic: "ga-questions",
      type: "mcq",
      question: "Which of the following lists ALL FOUR categories of Guiding Questions in Gender Analysis?",
      choices: [
        "Roles & Responsibilities, Participation & Power, Resources, Capacities & Vulnerabilities",
        "Income, Education, Health, and Legal Status",
        "Productive, Reproductive, Leisure, and Politics",
        "Access, Control, Ownership, and Inheritance"
      ],
      answer: 0,
      explanation: "Slide 17 presents the four guiding question categories: Roles & Responsibilities, Participation & Power, Resources, and Capacities & Vulnerabilities."
    },
    {
      id: 22,
      topic: "ga-questions",
      type: "mcq",
      question: "Which of the following is one of the 'Core Questions – The Absolute Minimum' in Gender Analysis?",
      choices: [
        "What is the GDP growth rate of the country?",
        "Who owns and controls what resources?",
        "How many laws were passed last year?",
        "Which political party holds the majority?"
      ],
      answer: 1,
      explanation: "The 6 Core Questions (Absolute Minimum) are: What are the differences between women/men/girls/boys? Why do they exist? What do they do (where/when)? Who owns and controls what resources? Who makes decisions? What can be changed and how?"
    },
    {
      id: 23,
      topic: "ga-questions",
      type: "mcq",
      question: "Which of the following is an example of a PRODUCTIVE role?",
      choices: [
        "Fetching water and fuel for household cooking",
        "Caring for sick or elderly family members",
        "Cash crop agriculture, wage work, construction, and self-employment",
        "Washing clothes and cleaning the home"
      ],
      answer: 2,
      explanation: "Productive roles include wage/salaried work, self-employment, subsistence production, cash crop agriculture, construction, fishing, and community leadership."
    },
    {
      id: 24,
      topic: "ga-questions",
      type: "mcq",
      question: "Which of the following activities falls under REPRODUCTIVE roles?",
      choices: [
        "Fishing for market sale",
        "Domestic work (cooking, cleaning, fetching water/fuel), childcare, and caring for the sick or elderly",
        "Salaried office employment",
        "Commercial construction"
      ],
      answer: 1,
      explanation: "Slide 22 defines reproductive roles as domestic work (cooking, cleaning, washing, fetching water and fuel), childcare, and care of persons who are sick or elderly."
    },
    {
      id: 25,
      topic: "ga-questions",
      type: "mcq",
      question: "In Gender Analysis of Resources, what is the exact difference between ACCESS and CONTROL?",
      choices: [
        "Access means legal ownership; Control means temporary borrowing",
        "Access refers to the ability to use a resource; Control refers to the ability to make decisions about who uses and benefits from the resource",
        "Access applies only to men; Control applies only to women",
        "Access and Control mean the exact same thing"
      ],
      answer: 1,
      explanation: "Slide 25 & 26: Access = ability to use a resource. Control = ability to make decisions about who uses and benefits from the resource."
    },
    {
      id: 26,
      topic: "ga-questions",
      type: "mcq",
      question: "A woman is allowed to farm her family's land every day, but her husband alone decides what crops to plant and keeps all cash earned from selling the harvest. This illustrates:",
      choices: [
        "She has both access and control over the land",
        "She has access to the land, but lacks control over the resource and its benefits",
        "She has control over the land, but no access",
        "Neither access nor control exists in this household"
      ],
      answer: 1,
      explanation: "Being able to use the land = Access. Not being able to decide how it is used or who gets the benefits/cash = lack of Control."
    },
    {
      id: 27,
      topic: "ga-questions",
      type: "mcq",
      question: "What columns appear in the Sample Matrix for 'Resources' (Slide 28)?",
      choices: [
        "Activity, When, Where, How, Result",
        "Resource / Asset, Who has access, Who controls, Who benefits, How do they benefit",
        "Women, Men, Girls, Boys",
        "Activities, Time, Time Spent, Gender Roles"
      ],
      answer: 1,
      explanation: "The Sample Matrix for Resources has 5 columns: Resource / Asset | Who has access | Who controls | Who benefits | How do they benefit."
    },
    {
      id: 28,
      topic: "ga-questions",
      type: "mcq",
      question: "What columns appear in the Sample Matrix for 'Roles & Responsibilities' (Slide 24)?",
      choices: [
        "Activity, When, Where, How, Result (grouped under Reproductive and Productive for Women and Men)",
        "Resource, Access, Control, Benefits",
        "Capacities, Vulnerabilities, Coping Mechanisms",
        "Policy, Budget, Impact, Validation"
      ],
      answer: 0,
      explanation: "Slide 24 shows two tables (Women and Men), each divided into Reproductive and Productive rows, with columns: Activity | When | Where | How | Result."
    },
    {
      id: 29,
      topic: "ga-questions",
      type: "mcq",
      question: "Which of the following is a key concern examined under 'Participation & Power' questions?",
      choices: [
        "How many calories each household member consumes",
        "Decision-making authority, equal influence over common resources, participation in public domains/organizations, and whether women's voices are heard",
        "The physical condition of roads leading to health centers",
        "How much time is spent collecting firewood"
      ],
      answer: 1,
      explanation: "Participation & Power examines who makes decisions, limitations to decision-making, influence over common resources, membership in formal/informal groups, and whose voices are heard."
    },
    {
      id: 30,
      topic: "ga-questions",
      type: "tf",
      question: "True or False: Under Resources Questions, gender analysis also examines whether widows, single women, and female heads of households can own, inherit, and control property independently.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Slide 27 specifically asks whether different women (widows, single women, female heads of households) can own, occupy, inherit, and control assets like housing or land independently."
    },

    // ================= TOPIC 4: CAPACITIES, PROCESS & 24-HR PROFILE =================
    {
      id: 31,
      topic: "ga-tools",
      type: "mcq",
      question: "Under 'Capacities & Vulnerabilities' questions, what do CAPACITIES refer to?",
      choices: [
        "The financial debt a household can carry",
        "Knowledge, skills, and strengths—and whether women, men, girls, or boys face obstacles or under-utilisation in using them",
        "The maximum number of people living in one house",
        "Only formal university degrees"
      ],
      answer: 1,
      explanation: "Capacities focus on knowledge, skills, and strengths possessed by women, men, girls, and boys, any obstacles they face in using them, and whether they are under-utilised."
    },
    {
      id: 32,
      topic: "ga-tools",
      type: "mcq",
      question: "Which of the following is NOT listed as one of the four examples of hunger/food insecurity coping mechanisms?",
      choices: [
        "Dietary changes (eating less preferred or less expensive food)",
        "Food-seeking (collecting wild foods)",
        "Rationing (limiting intake, reducing or skipping meals)",
        "Investing in commercial real estate"
      ],
      answer: 3,
      explanation: "Slide 34 lists 4 coping mechanisms: (1) dietary changes, (2) food-seeking (collecting wild foods), (3) reducing the number of household members (sending members away), and (4) rationing."
    },
    {
      id: 33,
      topic: "ga-tools",
      type: "mcq",
      question: "Sending family members away during a food shortage is classified under which hunger coping mechanism?",
      choices: [
        "Dietary changes",
        "Food-seeking",
        "Reducing the number of household members",
        "Rationing"
      ],
      answer: 2,
      explanation: "Slide 34 specifically gives '(sending members away)' as the example for 'reducing the number of household members'."
    },
    {
      id: 34,
      topic: "ga-tools",
      type: "mcq",
      question: "When conducting a gender analysis ('Tools & Methods'), why should several data collection methods (desk review, interviews, group discussions) be used?",
      choices: [
        "To ensure that both age- and sex-disaggregated quantitative data and qualitative information are collected",
        "To make the research process take longer",
        "To avoid talking to community stakeholders directly",
        "To collect only quantitative numbers and ignore personal experiences"
      ],
      answer: 0,
      explanation: "Slide 37 emphasizes using multiple methods (desk review, interviews, group discussions) to gather both age- and sex-disaggregated quantitative data and qualitative information."
    },
    {
      id: 35,
      topic: "ga-tools",
      type: "mcq",
      question: "Which 'intangible issues' should gender analysis tools be able to examine?",
      choices: [
        "Road width and bridge materials",
        "Inequalities, discrimination, oppression, exercise of rights, and social justice",
        "Crop prices and weather forecasts",
        "Electricity consumption and internet speed"
      ],
      answer: 1,
      explanation: "Slide 37 asks: 'Will the tools enable examination of such intangible issues as inequalities, discrimination, oppression, exercise of rights and social justice?'"
    },
    {
      id: 36,
      topic: "ga-tools",
      type: "tf",
      question: "True or False: When validating a gender analysis, the individuals or groups who review it should be representative and gender-aware.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Slide 38 ('Analysis') asks how the gender analysis will be validated and whether the reviewers are representative and gender-aware."
    },
    {
      id: 37,
      topic: "ga-tools",
      type: "mcq",
      question: "What are the FOUR activity categories used when applying the '24-Hour Activity Profile'?",
      choices: [
        "Productive, Reproductive, Community work, and Leisure",
        "Access, Control, Participation, and Power",
        "Morning, Afternoon, Evening, and Night",
        "Economic, Political, Cultural, and Environmental"
      ],
      answer: 0,
      explanation: "Slides 44–45 break down the 24-Hour Activity Profile into four categories: Productive, Reproductive, Community work, and Leisure."
    },
    {
      id: 38,
      topic: "ga-tools",
      type: "mcq",
      question: "In the 24-Hour Activity Profile, which category is described as 'crucial to human survival yet often devalued' and includes 'formation of values and transmission of traditions'?",
      choices: [
        "Productive work",
        "Reproductive work",
        "Community work",
        "Leisure"
      ],
      answer: 1,
      explanation: "Slide 44 describes Reproductive work as care and maintenance of the household/family, including formation of values and transmission of traditions—crucial to human survival yet often devalued."
    },
    {
      id: 39,
      topic: "ga-tools",
      type: "mcq",
      question: "In the 24-Hour Activity Profile, which category involves production of goods and services for consumption and trade, usually with a cash value?",
      choices: [
        "Productive",
        "Reproductive",
        "Community work",
        "Leisure"
      ],
      answer: 0,
      explanation: "Slide 44 defines Productive work as involving the production of goods and services for consumption and trade, usually with a cash value."
    },
    {
      id: 40,
      topic: "ga-tools",
      type: "mcq",
      question: "In the 24-Hour Activity Profile, organizing social events, ceremonies, and participating in groups with considerable volunteer time—serving as a venue for decision-making—is classified as:",
      choices: [
        "Productive work",
        "Reproductive work",
        "Community work",
        "Leisure"
      ],
      answer: 2,
      explanation: "Slide 45 defines Community work as organizing social events/services/ceremonies/celebrations, participation in groups/organizations, involving considerable volunteer time, and serving as a venue for decision-making."
    },
    {
      id: 41,
      topic: "ga-tools",
      type: "mcq",
      question: "In the 24-Hour Activity Profile, how is 'Leisure' defined?",
      choices: [
        "Unpaid volunteer work for community celebrations",
        "Time for oneself; recreation; recharging physically, mentally, and spiritually",
        "Childcare and teaching family traditions",
        "Part-time self-employment"
      ],
      answer: 1,
      explanation: "Slide 45 defines Leisure as time for oneself, recreation, and recharging physically, mentally, and spiritually."
    },
    {
      id: 42,
      topic: "ga-tools",
      type: "mcq",
      question: "What are the four columns in the 24-Hour Activity Profiling workshop table (Slide 46)?",
      choices: [
        "Activities, Time, Time Spent, Gender Roles",
        "Resource, Access, Control, Benefit",
        "Women, Men, Girls, Boys",
        "Problem, Cause, Strategy, Indicator"
      ],
      answer: 0,
      explanation: "Slide 46's workshop table has 4 columns: Activities | Time | Time Spent | Gender Roles."
    },

    // ================= TOPIC 5: SENSITIVITY, MAINSTREAMING, RBA & SOCIAL PROTECTION =================
    {
      id: 43,
      topic: "other-core",
      type: "mcq",
      question: "Which approach encompasses the ability (skills, knowledge, and attitudes) to acknowledge and make existing gender differences, issues, and inequalities visible (UNIFEM, 2007)?",
      choices: [
        "Social Protection",
        "Gender Sensitivity",
        "Substantive Equality",
        "Rights-Based Approach"
      ],
      answer: 1,
      explanation: "Gender Sensitivity is defined (UNIFEM, 2007 as cited in Velez et al., 2020) as the ability (skills, knowledge, and attitudes) to acknowledge and make existing gender differences, issues, and inequalities visible."
    },
    {
      id: 44,
      topic: "other-core",
      type: "mcq",
      question: "Gender Sensitivity can be read as part of an awareness spectrum ranging from:",
      choices: [
        "Gender passive to gender aggressive",
        "Gender negative to gender transformative",
        "Gender neutral to gender exclusive",
        "De jure to de facto"
      ],
      answer: 1,
      explanation: "Deck 7, Slide 3 states that Gender Sensitivity can be read as a part within an awareness spectrum, ranging from gender negative to gender transformative."
    },
    {
      id: 45,
      topic: "other-core",
      type: "tf",
      question: "True or False: Gender Sensitivity always guarantees the achievement of long-term transformations of unequal gender relations.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Deck 7, Slide 4 explicitly notes that Gender Sensitivity promotes equal participation and fair distribution of benefits, 'but it does not necessarily imply the achievement of long-term transformations of unequal gender relations.'"
    },
    {
      id: 46,
      topic: "other-core",
      type: "mcq",
      question: "What does 'Gender Sensitivity' involve as a mental framework?",
      choices: [
        "Accepting traditional gender roles without question",
        "A critical questioning of the underlying assumptions and constructions supporting gender roles, norms, and access to resources",
        "Replacing all cross-cultural analysis with local customs",
        "Focusing only on legal documents rather than everyday life"
      ],
      answer: 1,
      explanation: "Slide 4 describes Gender Sensitivity as a mental framework involving critical questioning of underlying assumptions and constructions supporting gender roles, norms, and access to resources."
    },
    {
      id: 47,
      topic: "other-core",
      type: "mcq",
      question: "Which approach is defined as the strategy to make women's and men's concerns and experiences an integral dimension of the design, implementation, monitoring, and evaluation of policies and programs in all political, economic, and societal spheres?",
      choices: [
        "Gender Sensitivity",
        "Gender Mainstreaming",
        "Social Protection",
        "24-Hour Activity Profiling"
      ],
      answer: 1,
      explanation: "Deck 7, Slide 5 defines Gender Mainstreaming as integrating women's and men's concerns and experiences into design, implementation, monitoring, and evaluation across all spheres so both benefit equally and inequality is not perpetuated."
    },
    {
      id: 48,
      topic: "other-core",
      type: "mcq",
      question: "Gender Mainstreaming also refers to the process of assessing the implications for women and men of:",
      choices: [
        "Only women-specific charity projects",
        "Any planned action, including legislation, policies, or programs in all areas and at all levels",
        "Private household chores only",
        "International treaties only"
      ],
      answer: 1,
      explanation: "Slide 5 states it is the process of assessing the implications for women and men of any planned action, including legislation, policies, or programs in all areas and at all levels."
    },
    {
      id: 49,
      topic: "other-core",
      type: "mcq",
      question: "Which approach recognizes every human being both as a person and as a rights-holder, striving to secure freedom, well-being, and dignity within human rights standards, principles, duties, and obligations?",
      choices: [
        "Social Protection",
        "Rights-Based Approach",
        "Gender Analysis Matrix",
        "Gender Sensitivity"
      ],
      answer: 1,
      explanation: "Deck 7, Slide 6 defines the Rights-Based Approach as recognizing every human being both as a person and as a rights-holder within human rights standards, principles, duties, and obligations."
    },
    {
      id: 50,
      topic: "other-core",
      type: "mcq",
      question: "What are the FOUR components of Social Protection listed in the presentation?",
      choices: [
        "Education, healthcare, housing, and transportation",
        "Labor market programs, social insurance, social welfare, and social safety nets",
        "Productive work, reproductive work, community work, and leisure",
        "Design, implementation, monitoring, and evaluation"
      ],
      answer: 1,
      explanation: "Deck 7, Slide 7 lists the 4 components of Social Protection: labor market programs, social insurance, social welfare, and social safety nets."
    },
    {
      id: 51,
      topic: "other-core",
      type: "mcq",
      question: "What is the main purpose of Social Protection policies and programs?",
      choices: [
        "To reduce poverty and vulnerability to risks, enhance the social status and rights of women (especially the marginalized), protect livelihood/income, and improve capacity to manage risk",
        "To assess legislation for gender bias",
        "To measure how many hours women spend on leisure",
        "To replace all government welfare with private charity"
      ],
      answer: 0,
      explanation: "Slide 7 defines Social Protection as policies and programs that reduce poverty and vulnerability to risks, enhance social status/rights of women (especially marginalized), protect livelihoods and against hazards/sudden income loss, and improve capacity to manage risk."
    },

    // ================= TOPIC 6: EQUALITY, EMPOWERMENT & GAD =================
    {
      id: 52,
      topic: "other-gad",
      type: "mcq",
      question: "Under the Magna Carta of Women, what is 'Substantive Equality'?",
      choices: [
        "Equality that exists only on paper in written statutes",
        "Full and equal enjoyment of rights and freedom encompassing de jure and de facto equality, as well as equality in outcomes",
        "Treating everyone identically regardless of differing needs",
        "Providing financial aid exclusively to employed men"
      ],
      answer: 1,
      explanation: "Deck 7, Slide 8 defines Substantive Equality as the full and equal enjoyment of rights and freedom under the Magna Carta of Women, encompassing de jure (in law), de facto (in reality/practice), and equality in outcomes."
    },
    {
      id: 53,
      topic: "other-gad",
      type: "mcq",
      question: "In the definition of Gender Equality, what does the State recognize about all human beings?",
      choices: [
        "That men and women should occupy separate economic spheres",
        "That all human beings are free and equal in dignity and rewards",
        "That equality applies only to political voting rights",
        "That development benefits should be distributed based on seniority"
      ],
      answer: 1,
      explanation: "Slide 8 states Gender Equality asserts equal conditions to realize full human potential, with the State recognizing that all human beings are free and equal in dignity and rewards."
    },
    {
      id: 54,
      topic: "other-gad",
      type: "mcq",
      question: "Which concept refers to the provision, availability, and accessibility of opportunities, services, and human rights enabling women to actively participate in political, economic, social, and cultural development—with equal access to ownership, management, and control of resources?",
      choices: [
        "Social Protection",
        "Women Empowerment",
        "Gender Sensitivity",
        "Situational Analysis"
      ],
      answer: 1,
      explanation: "Deck 7, Slide 9 defines Women Empowerment in these exact terms, emphasizing equal access to ownership, management, and control of production, material, and informational resources and benefits."
    },
    {
      id: 55,
      topic: "other-gad",
      type: "mcq",
      question: "In the context of Women Empowerment (and GAD), women are viewed as:",
      choices: [
        "Passive beneficiaries waiting for assistance",
        "Active agents of development and not just beneficiaries, enabling them to make decisions based on their own views and perspectives",
        "Solely responsible for household reproductive roles",
        "Secondary participants in community decision-making"
      ],
      answer: 1,
      explanation: "Both Women Empowerment (Slide 10) and GAD (Slide 12) emphasize that women are active agents of development and not just passive beneficiaries/recipients."
    },
    {
      id: 56,
      topic: "other-gad",
      type: "mcq",
      question: "Women Empowerment is also defined as the process and condition by which women mobilize to:",
      choices: [
        "Avoid political participation",
        "Understand, identify, and overcome gender discrimination to achieve equality in welfare and equal access to resources",
        "Maintain traditional household divisions of labor",
        "Replace men in all leadership positions"
      ],
      answer: 1,
      explanation: "Slide 10 states Women Empowerment is the process and condition by which women mobilize to understand, identify, and overcome gender discrimination to achieve equality in welfare and equal access to resources."
    },
    {
      id: 57,
      topic: "other-gad",
      type: "mcq",
      question: "How is Gender and Development (GAD) defined in the presentation?",
      choices: [
        "A short-term cash assistance program for rural families",
        "Development perspectives and processes that are participatory and empowering, equitable, sustainable, free from violence, respectful of human rights, and supportive of self-determination and actualization of human potential",
        "A statistical survey measuring population growth",
        "A private-sector corporate hiring quota"
      ],
      answer: 1,
      explanation: "Deck 7, Slide 11 defines GAD as development perspectives and processes that are participatory, empowering, equitable, sustainable, free from violence, respectful of human rights, and supportive of self-determination and actualization of human potential."
    },
    {
      id: 58,
      topic: "other-gad",
      type: "mcq",
      question: "Which of the following is NOT one of the five aims of Gender and Development (GAD) listed on Slide 12?",
      choices: [
        "Transform society's social, economic, and political structures",
        "Question the validity of the gender roles ascribed to women and men",
        "Stress the need for women to organize and participate in political processes to strengthen their legal rights",
        "Preserve traditional gender roles without questioning their validity"
      ],
      answer: 3,
      explanation: "GAD specifically aims to QUESTION the validity of the gender roles ascribed to women and men—not preserve them uncritically."
    },
    {
      id: 59,
      topic: "other-gad",
      type: "mcq",
      question: "Why does GAD stress the need for women to organize themselves and participate in political processes?",
      choices: [
        "To strengthen their legal rights",
        "To eliminate social safety nets",
        "To focus only on reproductive household work",
        "To avoid using gender analysis tools"
      ],
      answer: 0,
      explanation: "Slide 12's fifth aim of GAD: 'Stresses the need of women to organize themselves and participate in political processes to strengthen their legal rights.'"
    },
    {
      id: 60,
      topic: "other-gad",
      type: "tf",
      question: "True or False: GAD aims to achieve gender equality as a fundamental value that should be reflected in development choices.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! The very first aim of GAD on Slide 12 is to 'Achieve gender equality as a fundamental value that should be reflected in development choices.'"
    },
    {
      id: 61,
      topic: "ga-levels",
      type: "mcq",
      question: "What does the acronym GMEF stand for, and which agency developed it?",
      choices: [
        "Gender Mainstreaming Evaluation Framework — Philippine Commission on Women (PCW)",
        "Gender Matrix for Economic Forecasting — Department of Finance",
        "Global Maternal Equality Fund — World Health Organization",
        "Gender Monitoring and Empowerment Form — Local Government Units"
      ],
      answer: 0,
      explanation: "Deck 6, Slide 9 lists PCW's Gender Mainstreaming Evaluation Framework (GMEF) as an organization/institution-level gender analysis tool."
    },
    {
      id: 62,
      topic: "ga-levels",
      type: "mcq",
      question: "The 'GeRL Ka Ba Self Assessment' tool is used at the organization/institution level to assess:",
      choices: [
        "Household food rationing practices",
        "Gender-responsive Local Government Units (LGUs)",
        "Private hospital birthing costs",
        "Individual 24-hour leisure schedules"
      ],
      answer: 1,
      explanation: "Deck 6, Slide 9 lists 'Gender-responsive LGUs (GeRL Ka Ba Self Assessment)' under the Organization or Institution level of gender analysis."
    },
    {
      id: 63,
      topic: "ga-levels",
      type: "mcq",
      question: "What does GAM stand for, and at which level of gender analysis is it used?",
      choices: [
        "Gender Analysis Matrix — Household and community level",
        "Gender Action Model — Project or program level",
        "Global Advocacy Mechanism — Organization or institution level",
        "Gender Assessment Manual — National legislative level"
      ],
      answer: 0,
      explanation: "GAM stands for Gender Analysis Matrix, used at the Household and Community level alongside Gender gaps and the 24-hour activity profile."
    },
    {
      id: 64,
      topic: "ga-levels",
      type: "mcq",
      question: "In Step 3 of Situational Analysis (differential access to resources), which factors are listed as affecting women's access to a birthing facility (and why some still prefer hilots)?",
      choices: [
        "Availability of a birthing facility, access road, money, woman's level of education, and knowledge/information",
        "Tax rates, internet speed, and social media access",
        "Only the woman's age and marital status",
        "Hospital branding and television advertisements"
      ],
      answer: 0,
      explanation: "Deck 6, Slides 13–14 highlight 5 factors affecting access to a birthing facility: availability of facility, access road (e.g., muddy roads/broken bridges), money, woman's level of education, and knowledge/information."
    },
    {
      id: 65,
      topic: "ga-questions",
      type: "mcq",
      question: "Under Roles & Responsibilities at the household level (food security and nutrition), which specific nutritional states are examined?",
      choices: [
        "Only whether the household owns farmland",
        "Who is hungry, food insecure, undernourished, overnourished, or micro-nutrient deficient—and why",
        "Only the total monthly grocery bill",
        "Only infant birth weights"
      ],
      answer: 1,
      explanation: "Deck 6, Slide 23 asks: Who is hungry? Who is food insecure? Who is undernourished? Who is overnourished? Who is micro-nutrient deficient? And why?"
    },
    {
      id: 66,
      topic: "ga-questions",
      type: "mcq",
      question: "Asking questions about productive and reproductive activities helps understand all of the following EXCEPT:",
      choices: [
        "What women and men do in their daily or routine activities",
        "The distribution of work inside and outside the house",
        "The time, effort, tedium, and results of activities",
        "National import and export tariff policies"
      ],
      answer: 3,
      explanation: "Deck 6, Slide 19 lists 5 things productive/reproductive questions help understand: daily/routine activities, distribution of work inside & outside the house, time & effort spent, tedium of activities, and results of activities."
    },
    {
      id: 67,
      topic: "ga-tools",
      type: "mcq",
      question: "When assessing vulnerability to hunger, food insecurity, or malnutrition under 'Capacities & Vulnerabilities', which factors should be considered?",
      choices: [
        "Individual food consumption (quality & quantity), food preparation/processing practices, physical activity levels, seasonality, and specific food requirements",
        "Only average national rainfall",
        "Only the number of supermarkets in the province",
        "Only household electricity consumption"
      ],
      answer: 0,
      explanation: "Deck 6, Slide 32 lists: individual food consumption (quality and quantity), food preparation and processing practices, physical activity levels, seasonality, and specific food requirements."
    },
    {
      id: 68,
      topic: "ga-tools",
      type: "mcq",
      question: "Under 'Tools & Methods' when conducting a gender analysis, why is it important to have a diverse team (e.g., women interviewing women and men facilitating all-men discussions when appropriate)?",
      choices: [
        "To reflect stakeholder diversity and ensure data collection is safe, perceived as safe, and effective",
        "To double the cost of the survey",
        "To prevent qualitative data from being recorded",
        "To avoid consulting community stakeholders"
      ],
      answer: 0,
      explanation: "Deck 6, Slide 37 stresses that data collection must be safe (and perceived as safe) and that teams should reflect stakeholder diversity, allowing women to interview women and men to facilitate all-men discussions when appropriate and effective."
    },
    {
      id: 69,
      topic: "other-core",
      type: "mcq",
      question: "Gender Sensitivity includes understanding how gender roles are socially constructed and incorporates what type of analysis to raise awareness of obstacles to gender equality?",
      choices: [
        "Cross-cultural analysis",
        "Financial ratio analysis",
        "Genetic analysis",
        "Market share analysis"
      ],
      answer: 0,
      explanation: "Deck 7, Slide 3 states that Gender Sensitivity understands how gender roles are socially constructed and 'incorporates a cross-cultural analysis to raise awareness of obstacles for gender equality.'"
    },
    {
      id: 70,
      topic: "other-gad",
      type: "mcq",
      question: "Under Substantive Equality (Magna Carta of Women), what do 'de jure' and 'de facto' equality mean?",
      choices: [
        "De jure = equality in law; De facto = equality in practice/reality (alongside equality in outcomes)",
        "De jure = equality at home; De facto = equality at work",
        "De jure = temporary equality; De facto = optional equality",
        "De jure = equality for men; De facto = equality for women"
      ],
      answer: 0,
      explanation: "Deck 7, Slide 8 explains that Substantive Equality encompasses de jure equality (in law), de facto equality (in actual practice/reality), and equality in outcomes."
    },

    // ================= MODULE 1: LEGAL BASIS & PARADIGMS (Q71–Q84) =================
    {
      id: 71,
      topic: "mod1-legal",
      type: "mcq",
      question: "Which CHED issuance establishes the Policies and Guidelines on Gender and Development in the Commission on Higher Education and Higher Education Institutions (HEIs)?",
      choices: [
        "CMO No. 01, Series of 2015",
        "Executive Order No. 348, Series of 1989",
        "Presidential Decree No. 633",
        "Memorandum Circular 2020-05"
      ],
      answer: 0,
      explanation: "Mod 1, Slide 2: CMO No. 01, Series of 2015 establishes the Policies and Guidelines on Gender and Development in CHED and Higher Education Institutions (HEIs)."
    },
    {
      id: 72,
      topic: "mod1-legal",
      type: "mcq",
      question: "Which international treaty is known as the 'International Bill of Rights for Women' and consists of a preamble and 30 articles?",
      choices: [
        "Beijing Platform for Action (BPFA)",
        "UN-CEDAW (Convention on the Elimination of All Forms of Discrimination Against Women)",
        "Universal Declaration of Human Rights (UDHR)",
        "Millennium Development Goals (MDGs)"
      ],
      answer: 1,
      explanation: "Mod 1, Slide 3: UN-CEDAW (adopted 1979; Philippines signed July 15, 1980, ratified August 5, 1981) is the International Bill of Rights for Women with a preamble and 30 articles."
    },
    {
      id: 73,
      topic: "mod1-legal",
      type: "mcq",
      question: "According to UN-CEDAW Part 1, Article 1, 'discrimination against women' includes any distinction, exclusion, or restriction made on the basis of sex that impairs women's human rights:",
      choices: [
        "Only if the woman is unmarried",
        "Irrespective of their marital status, on a basis of equality of men and women",
        "Only within the political and military spheres",
        "Only when committed by private corporations"
      ],
      answer: 1,
      explanation: "Mod 1, Slide 4: CEDAW Article 1 explicitly applies 'irrespective of their marital status, on a basis of equality of men and women' in political, economic, social, cultural, civil, or any other field."
    },
    {
      id: 74,
      topic: "mod1-legal",
      type: "mcq",
      question: "The Beijing Platform for Action (BPFA) of September 1995 resulted from which major international conference?",
      choices: [
        "Fourth UN World Conference on Women",
        "UN Conference on Environment and Development in Rio",
        "International Conference on Population and Development in Cairo",
        "World Summit on Social Development"
      ],
      answer: 0,
      explanation: "Mod 1, Slide 7: The Beijing Platform for Action (BPFA, September 1995) resulted from the Fourth UN World Conference on Women."
    },
    {
      id: 75,
      topic: "mod1-legal",
      type: "mcq",
      question: "Which provision of the 1987 Philippine Constitution states that 'The State recognizes the role of women in nation-building, and shall ensure the fundamental equality before the law of women and men'?",
      choices: [
        "Article XIV, Section 4",
        "Article II, Section 14",
        "Article III, Section 1",
        "Article XIII, Section 11"
      ],
      answer: 1,
      explanation: "Mod 1, Slide 9: 1987 Philippine Constitution, Article II, Section 14 recognizes women's role in nation-building and ensures fundamental equality before the law."
    },
    {
      id: 76,
      topic: "mod1-legal",
      type: "mcq",
      question: "Under which constitutional provision is CHED mandated to institutionalize GAD mainstreaming in higher education based on the State's power to 'exercise reasonable supervision and regulation of all educational institutions'?",
      choices: [
        "1987 Constitution, Article II, Section 14",
        "1987 Constitution, Article XIV, Section 4",
        "Presidential Decree No. 633",
        "Executive Order No. 273"
      ],
      answer: 1,
      explanation: "Mod 1, Slide 13 cites the 1987 Philippine Constitution, Article XIV, Section 4 as the constitutional basis for CHED's supervision and regulation of all educational institutions."
    },
    {
      id: 77,
      topic: "mod1-legal",
      type: "mcq",
      question: "Which agency was identified by the March 2010 implementing guidelines of RA 9710 (Magna Carta of Women) to develop gender-sensitive curricula, gender-fair instructional materials, and scholarship programs for marginalized women and girls?",
      choices: [
        "Department of Labor and Employment (DOLE)",
        "Commission on Higher Education (CHED)",
        "Department of Health (DOH)",
        "National Economic and Development Authority (NEDA)"
      ],
      answer: 1,
      explanation: "Mod 1, Slide 12: The March 2010 implementing guidelines of RA 9710 (enacted September 2009) mandated CHED to carry out these higher-education GAD functions."
    },
    {
      id: 78,
      topic: "mod1-legal",
      type: "mcq",
      question: "In CMO No. 01, Series of 2015, which mechanism is an interacting and interdependent group of people in all government instrumentalities tasked to catalyze, coordinate, and monitor GAD plans and programs?",
      choices: [
        "GAD Resource Center",
        "GAD Focal Point System (GFPS)",
        "Gender-Responsive Research Program (GRRP)",
        "Gender Analysis Matrix (GAM)"
      ],
      answer: 1,
      explanation: "Mod 1, Slide 14 defines the GAD Focal Point System (GFPS) as the group tasked to catalyze and accelerate gender mainstreaming and monitor GAD plans and PAPs."
    },
    {
      id: 79,
      topic: "mod1-legal",
      type: "mcq",
      question: "What minimum percentage of an agency's total budget allocation must be utilized for its annual GAD Plan and Budget (GPB)?",
      choices: [
        "At least 1%",
        "At least 5%",
        "At least 10%",
        "At least 20%"
      ],
      answer: 1,
      explanation: "Mod 1, Slide 15 & Mod 8, Slide 35: All government instrumentalities must utilize at least 5% of their total budget allocation for GAD Plans and Budgets."
    },
    {
      id: 80,
      topic: "mod1-legal",
      type: "mcq",
      question: "What was the Philippine Commission on Women (PCW) originally called when it first established GAD Resource Centers in select state universities and colleges?",
      choices: [
        "National Commission on the Role of Filipino Women (NCRFW)",
        "National Women's Development Board (NWDB)",
        "Philippine Council for Gender Equality (PCGE)",
        "Bureau of Women and Minors (BWM)"
      ],
      answer: 0,
      explanation: "Mod 1, Slide 16: GAD Resource Centers were employed earlier by the PCW when it was still called the National Commission on the Role of Filipino Women (NCRFW)."
    },
    {
      id: 81,
      topic: "mod1-legal",
      type: "mcq",
      question: "Under CMO No. 01, what is the difference between Gender-Responsive Curricular Programs (GRCP) and Gender-Responsive Research Programs (GRRP)?",
      choices: [
        "GRCP prevents gender discrimination in instruction, research, extension, and marketing; GRRP is collaborative HEI research empowering communities toward gender-responsive development",
        "GRCP applies only to elementary schools; GRRP applies only to private corporations",
        "GRCP manages the 5% budget; GRRP handles student scholarships",
        "GRCP is international law; GRRP is a UN treaty"
      ],
      answer: 0,
      explanation: "Mod 1, Slides 17–18 define GRCP (curriculum preventing discrimination in instruction, research, extension, and marketing) and GRRP (collaborative HEI research empowering communities)."
    },
    {
      id: 82,
      topic: "mod1-legal",
      type: "mcq",
      question: "In the Paradigm Shift of Philippine Development Frameworks, which 1970s–1980s framework assumed development automatically benefits everyone, focused on welfare/health/education, and saw the creation of NCRFW via PD 633 (1975)?",
      choices: [
        "Women in Development (WID)",
        "Women and Development (WAD)",
        "Gender and Development (GAD)",
        "Rights-Based Approach (RBA)"
      ],
      answer: 0,
      explanation: "Mod 1, Slide 19: Women in Development (WID, 1970s–1980s) focused on integration & welfare without changing underlying social structures, marked by PD 633 (1975) creating NCRFW."
    },
    {
      id: 83,
      topic: "mod1-legal",
      type: "mcq",
      question: "Why did the Women and Development (WAD) framework of the late 1980s (marked by EO 348 / PDPW 1989–1992) prove insufficient, leading to the shift to GAD?",
      choices: [
        "It prohibited women from earning income or accessing credit",
        "It often resulted in a 'double burden' for women and could not fix systemic inequality by focusing on women in isolation",
        "It completely dismantled the 1987 Constitution",
        "It focused solely on men's roles in the household"
      ],
      answer: 1,
      explanation: "Mod 1, Slides 20 & 23: WAD advanced women's economic participation (EO 348, PDPW 1989–1992) but often created a 'double burden' (productive work + full unpaid domestic labor) without addressing unequal power dynamics."
    },
    {
      id: 84,
      topic: "mod1-legal",
      type: "tf",
      question: "True or False: Republic Act No. 7192 (1992) served as the legislative bridge to the Gender and Development (GAD) paradigm in the Philippines, followed by EO 273 (PPGD 1995–2025) and RA 9710 (2009).",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Mod 1, Slides 21 & 23 explain that RA 7192 (1992) served as the legislative bridge to GAD, cemented by EO 273 (1995) and RA 9710 (2009)."
    },

    // ================= MODULE 2: BASIC GENDER CONCEPTS (Q85–Q96) =================
    {
      id: 85,
      topic: "mod2-concepts",
      type: "mcq",
      question: "In Module 2 (Basic Gender Concepts), how are Sex and Gender distinguished?",
      choices: [
        "Sex refers to biological attributes (XY/XX chromosomes, hormones, organs; maleness/femaleness), while Gender refers to socially learned behavior and expectations (masculinity/femininity)",
        "Sex refers to clothing preferences, while Gender refers to chromosomes and hormones",
        "Sex is socially learned, while Gender is biologically fixed at birth",
        "Sex and Gender are identical terms with no distinction"
      ],
      answer: 0,
      explanation: "Mod 2, Pages 7–10: Sex covers biological attributes (XY/XX, androgen/estrogen, organs; maleness/femaleness), whereas Gender refers to expectations associated with the two sexes and socially learned behavior (masculinity/femininity)."
    },
    {
      id: 86,
      topic: "mod2-concepts",
      type: "mcq",
      question: "Which set of traits is traditionally associated with the female gender role (femininity) vs. the male gender role (masculinity) in the module?",
      choices: [
        "Female: submissiveness, modesty, nurturance; Male: aggressiveness, arrogance, strength",
        "Female: aggressiveness, strength, authority; Male: modesty, submissiveness, patience",
        "Female: logic, dominance, ambition; Male: caregiving, fragility, silence",
        "Both roles are traditionally assigned identical traits"
      ],
      answer: 0,
      explanation: "Mod 2, Pages 11–12 list female gender traits as submissiveness, modesty, and nurturance, and male gender traits as aggressiveness, arrogance, and strength."
    },
    {
      id: 87,
      topic: "mod2-concepts",
      type: "mcq",
      question: "What is 'Gender Role Socialization'?",
      choices: [
        "The biological process of chromosome pairing before birth",
        "The process of learning and internalizing culturally approved ways of thinking, feeling, and behaving according to one's sex-gender",
        "A government policy requiring equal representation in Congress",
        "The legal registration of marriage certificates"
      ],
      answer: 1,
      explanation: "Mod 2, Page 13 defines Gender Role Socialization as learning and internalizing culturally approved ways of thinking, feeling, and behaving according to one's sex-gender."
    },
    {
      id: 88,
      topic: "mod2-concepts",
      type: "mcq",
      question: "Which FIVE social institutions are listed in Module 2 as shaping Gender Socialization?",
      choices: [
        "Family, School, Church, Media, and State",
        "Banks, Hospitals, Factories, Courts, and Unions",
        "Sports, Tourism, Agriculture, Mining, and Trade",
        "Police, Military, Barangay, Senate, and NGOs"
      ],
      answer: 0,
      explanation: "Mod 2, Page 14 lists the 5 agents shaping gender socialization: Family, School, Church, Media, and State."
    },
    {
      id: 89,
      topic: "mod2-concepts",
      type: "mcq",
      question: "Which of the following is NOT one of the 'Three Aspects of Gender Roles' listed in Module 2?",
      choices: [
        "Positions within social structure/hierarchy indicating where women and men belong",
        "Behaviors prescribed for women and men",
        "Proper relationship between roles",
        "Genetic determination of personality traits"
      ],
      answer: 3,
      explanation: "Mod 2, Page 15 lists the 3 aspects: (1) positions in social structure/hierarchy, (2) prescribed behaviors, and (3) proper relationship between roles."
    },
    {
      id: 90,
      topic: "mod2-concepts",
      type: "tf",
      question: "True or False: While childbearing falls biologically on females, childrearing and housekeeping need not be exclusively female roles.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Mod 2, Page 16 states: 'Childbearing will always fall on the female line; however childrearing & housekeeping need not.'"
    },
    {
      id: 91,
      topic: "mod2-concepts",
      type: "mcq",
      question: "According to Module 2, what do traditional gender roles deny to women and to men respectively?",
      choices: [
        "Deny women access to the public world (work, achievement, independence, power); deny men access to being nurturant, emotive, and domestic-life oriented",
        "Deny women access to childbearing; deny men access to paid employment",
        "Deny women access to family life; deny men access to politics",
        "They limit only women and have no limiting effect on men"
      ],
      answer: 0,
      explanation: "Mod 2, Pages 17–19 explain that traditional roles deny women work/achievement/independence/power and deny men nurturant/emotive/domestic life, limiting the potential of all human beings."
    },
    {
      id: 92,
      topic: "mod2-concepts",
      type: "tf",
      question: "True or False: Behavioral scientists agree that gender roles are inborn biological instincts and therefore cannot change over time.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Mod 2, Page 21 states: 'GENDER ROLES ARE NOT INBORN, THEY ARE LEARNED. THUS, THEY DO CHANGE!'"
    },
    {
      id: 93,
      topic: "mod2-concepts",
      type: "mcq",
      question: "Once gender roles are internalized, what are the THREE ways pervasive mechanisms of social control act upon them?",
      choices: [
        "Reinforced, Maintained, and Sanctioned",
        "Ignored, Deleted, and Replaced",
        "Taxed, Audited, and Subsidized",
        "Legislated, Litigated, and Repealed"
      ],
      answer: 0,
      explanation: "Mod 2, Page 22 states that once internalized, gender roles are further REINFORCED, MAINTAINED, and SANCTIONED by pervasive mechanisms of social control."
    },
    {
      id: 94,
      topic: "mod2-concepts",
      type: "mcq",
      question: "In the 'Public and Private Divide' (Page 23), what happens when women do paid work vs. when men enter traditionally female fields?",
      choices: [
        "Women's paid work is often an extension of ascribed domestic functions and less valued; men's sexual orientation is often questioned when entering women's fields",
        "Women's domestic work is paid more than corporate jobs; men in women's fields receive automatic promotions",
        "Both women and men are encouraged equally to cross traditional divides",
        "Men are assigned exclusively to home and family concerns"
      ],
      answer: 0,
      explanation: "Mod 2, Page 23 contrasts the private sphere (women: home/family, paid work as extension of domestic functions, less valued) with the public sphere (men: paid work/politics, sexual orientation questioned in women's fields)."
    },
    {
      id: 95,
      topic: "mod2-concepts",
      type: "mcq",
      question: "Which list contains ALL SIX Manifestations of Gender Bias presented in Module 2?",
      choices: [
        "Marginalization, Subordination, Multiple burden, Gender stereotyping, Violence against women/person, and Effects on Personhood",
        "Taxation, Inflation, Unemployment, Migration, Poverty, and Debt",
        "Production, Reproduction, Community Work, Leisure, Access, and Control",
        "Attraction, Behavior, Identity, Expression, Sensuality, and Intimacy"
      ],
      answer: 0,
      explanation: "Mod 2, Page 24 lists the 6 Manifestations of Gender Bias: Marginalization, Subordination, Multiple burden, Gender stereotyping, Violence against women/person, and Effects on Personhood."
    },
    {
      id: 96,
      topic: "mod2-concepts",
      type: "mcq",
      question: "Which hormone pair is associated with Male vs. Female biological sex in Module 2?",
      choices: [
        "Male: Androgen (testosterone); Female: Estrogen (progesterone)",
        "Male: Estrogen (progesterone); Female: Androgen (testosterone)",
        "Male: Insulin; Female: Melatonin",
        "Male: Cortisol; Female: Adrenaline"
      ],
      answer: 0,
      explanation: "Mod 2, Page 7 pairs Male with XY chromosomes, Androgen (testosterone), and Penis/Testes; Female with XX chromosomes, Estrogen (progesterone), and Vagina/Ovary."
    },

    // ================= MODULE 3: SOGIE (Q97–Q106) =================
    {
      id: 97,
      topic: "mod3-sogie",
      type: "mcq",
      question: "How is 'Sexual Orientation' defined in the SOGIE module (based on the YAFS5 Field Manual)?",
      choices: [
        "One's internal sense of being a man, woman, neither, or both",
        "The person's physical, romantic, emotional, aesthetic, and/or other form of attraction to others",
        "The biological chromosomes assigned at birth",
        "The clothes and hairstyles a person chooses to wear"
      ],
      answer: 1,
      explanation: "Mod 3, Page 2 defines Sexual Orientation as 'the person's physical, romantic, emotional, aesthetic, and/or other form of attraction to others.'"
    },
    {
      id: 98,
      topic: "mod3-sogie",
      type: "mcq",
      question: "What are the THREE Major Dimensions of Sexual Orientation?",
      choices: [
        "Sexual attraction, Sexual behavior, and Self-identification",
        "Chromosomes, Hormones, and Reproductive organs",
        "Productive, Reproductive, and Community roles",
        "Gender identity, Gender expression, and Biological sex"
      ],
      answer: 0,
      explanation: "Mod 3, Page 3 lists the 3 major dimensions of sexual orientation: Sexual attraction, Sexual behavior, and Self-identification."
    },
    {
      id: 99,
      topic: "mod3-sogie",
      type: "mcq",
      question: "Which sexual orientation term describes someone who experiences little or no sexual desire, though they may still desire nonsexual romantic connection?",
      choices: [
        "Bisexual",
        "Asexual",
        "Pansexual",
        "Cisgender"
      ],
      answer: 1,
      explanation: "Mod 3, Pages 7–8 define Asexual as someone who experiences little or no sexual desire, but may also desire nonsexual romantic connection."
    },
    {
      id: 100,
      topic: "mod3-sogie",
      type: "mcq",
      question: "How does 'Pansexual' differ from 'Bisexual' in Module 3?",
      choices: [
        "Bisexual refers to attraction to both men and women; Pansexual refers to being open to attraction to members of all sexual orientations and/or gender identities",
        "Bisexual refers to attraction to no one; Pansexual refers to attraction to one gender only",
        "Bisexual is a gender identity; Pansexual is a biological sex",
        "There is no difference between the two definitions"
      ],
      answer: 0,
      explanation: "Mod 3, Pages 6 & 9: Bisexual = attracted to both men and women; Pansexual = open with attraction to members of all sexual orientations and/or gender identities."
    },
    {
      id: 101,
      topic: "mod3-sogie",
      type: "mcq",
      question: "What does 'Gender Identity' refer to?",
      choices: [
        "One's internal sense of being a man, woman, neither of these, both, or other genders, which may differ from sex assigned at birth",
        "Only the external clothing and grooming style expected by society",
        "A person's romantic attraction to another individual",
        "The legal sex printed on a passport only"
      ],
      answer: 0,
      explanation: "Mod 3, Page 10 defines Gender Identity as 'one's internal sense of being a man, woman, neither of these, both or other genders' and notes it may differ from sex assigned at birth."
    },
    {
      id: 102,
      topic: "mod3-sogie",
      type: "mcq",
      question: "In Module 3, what is a 'Transwoman' (transgender woman) vs. a 'Transman' (transgender man)?",
      choices: [
        "Transwoman = assigned male at birth (AMAB); Transman = assigned female at birth (AFAB)",
        "Transwoman = assigned female at birth (AFAB); Transman = assigned male at birth (AMAB)",
        "Both terms refer exclusively to cisgender individuals",
        "Transwoman refers only to sexual orientation, not gender identity"
      ],
      answer: 0,
      explanation: "Mod 3, Page 11: Trans female / transwoman = assigned male at birth; Trans male / transman = assigned female at birth."
    },
    {
      id: 103,
      topic: "mod3-sogie",
      type: "mcq",
      question: "What does the term 'Cisgender / Cis' mean?",
      choices: [
        "Non-trans; someone who exclusively identifies as their sex assigned at birth",
        "Someone whose gender identity varies over time",
        "Someone attracted to all gender identities",
        "Someone whose gender expression rejects all societal norms"
      ],
      answer: 0,
      explanation: "Mod 3, Page 12 defines Cisgender/Cis as 'non-trans; someone who exclusively identifies as their sex assigned at birth.'"
    },
    {
      id: 104,
      topic: "mod3-sogie",
      type: "mcq",
      question: "Which term describes a gender identity that varies over time?",
      choices: [
        "Cisgender",
        "Gender fluid",
        "Asexual",
        "Lesbian"
      ],
      answer: 1,
      explanation: "Mod 3, Page 16 defines Gender fluid as 'a gender identity which refers to a gender which varies over time.'"
    },
    {
      id: 105,
      topic: "mod3-sogie",
      type: "mcq",
      question: "How does 'Gender non-binary' differ from 'Gender non-conforming' in Module 3?",
      choices: [
        "Gender non-binary is a spectrum of gender identities not exclusively male or female; Gender non-conforming is a gender EXPRESSION that does not conform to societal expectations and gender norms",
        "Gender non-binary refers to clothing; Gender non-conforming refers to biological hormones",
        "Gender non-binary means cisgender; Gender non-conforming means asexual",
        "They are identical terms for sexual attraction"
      ],
      answer: 0,
      explanation: "Mod 3, Pages 13–14 distinguish Gender non-binary (spectrum of gender identities outside the male/female binary) from Gender non-conforming (gender expression not conforming to societal norms)."
    },
    {
      id: 106,
      topic: "mod3-sogie",
      type: "tf",
      question: "True or False: 'Gender queer' refers to a person who feels that their gender identity does not fit into the socially constructed norms associated with their sex assigned at birth.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Mod 3, Page 15 gives this exact definition of Gender queer."
    },

    // ================= MODULE 4: HUMAN SEXUALITY (Q107–Q118) =================
    {
      id: 107,
      topic: "mod4-sexuality",
      type: "mcq",
      question: "Which of the following is NOT one of the negative or double-standard notions on sex discussed in Module 4?",
      choices: [
        "Sex is Earthly (arouses 'lower natures' and carnal desires)",
        "Sex is Sin (touching bodies for pleasure is wicked)",
        "Sex is Dirty and Sex is Trouble",
        "Sex is a purely scientific construct unrelated to culture"
      ],
      answer: 3,
      explanation: "Mod 4, Pages 6–8 discuss four negative/double-standard notions: Sex is Earthly, Sex is Sin, Sex is Dirty, and Sex is Trouble (and Page 17 notes human sexuality is affected by culture)."
    },
    {
      id: 108,
      topic: "mod4-sexuality",
      type: "mcq",
      question: "In the 'Genderbread Person' model (Module 4, Page 12), how are the four aspects described?",
      choices: [
        "Identity ('who you think you are'), Expression ('how you demonstrate who you are'), Biological Sex ('the equipment under the hood'), and Attraction ('who you are romantically and sexually into')",
        "Sensuality, Intimacy, Reproduction, and Sexualization",
        "Chromosomes, Hormones, Marriage, and Occupation",
        "Productive, Reproductive, Community, and Leisure"
      ],
      answer: 0,
      explanation: "Mod 4, Pages 11–12 introduce the Genderbread Person with those four components: who you think you are (identity), how you demonstrate it (expression), equipment under the hood (sex), and who you're into (attraction)."
    },
    {
      id: 109,
      topic: "mod4-sexuality",
      type: "mcq",
      question: "According to the World Health Organization (WHO) definition cited in Module 4, human sexuality is influenced by:",
      choices: [
        "Only biological hormones and genetics",
        "Interactions of biological, psychological, social, economic, political, cultural, legal, historical, and religious/spiritual factors",
        "Only peer pressure during adulthood",
        "Solely legal marriage contracts"
      ],
      answer: 1,
      explanation: "Mod 4, Page 16 quotes WHO: sexuality consists of sex, gender identity/role, sexual orientation, eroticism, pleasure, intimacy, and reproduction, influenced by biological, psychological, social, economic, political, cultural, legal, historical, and religious/spiritual factors."
    },
    {
      id: 110,
      topic: "mod4-sexuality",
      type: "tf",
      question: "True or False: According to the WHO definition of sexuality, every single dimension of sexuality (thoughts, fantasies, behavior, reproduction, etc.) must be experienced or expressed by every person.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Mod 4, Page 16 explicitly notes: 'Sexuality is composed of all of the mentioned dimensions, but not all of these dimensions can be experienced or expressed.'"
    },
    {
      id: 111,
      topic: "mod4-sexuality",
      type: "mcq",
      question: "Why is ADOLESCENCE described as the 'most critical stage of development' in Module 4?",
      choices: [
        "Because values are formed and become fixed at this stage alongside major bodily, emotional, social, and psychological changes and identity confusion",
        "Because physical growth completely stops before age 12",
        "Because adolescents never experience identity crisis or risk-taking",
        "Because cultural norms no longer affect people after age 13"
      ],
      answer: 0,
      explanation: "Mod 4, Page 18 states adolescence is the most critical stage because values are formed and become fixed, major bodily/emotional/social/psychological changes occur, causing confusion ('no longer a child, not yet an adult') and risk-taking."
    },
    {
      id: 112,
      topic: "mod4-sexuality",
      type: "mcq",
      question: "Which list correctly names ALL FIVE 'Circles of Sexuality' in Module 4?",
      choices: [
        "Sensuality, Intimacy, Sexual Identity, Sexual Health & Reproduction, and Sexualization",
        "Sex, Gender, Orientation, Expression, and Behavior",
        "Family, School, Church, Media, and State",
        "Infancy, Childhood, Adolescence, Adulthood, and Senescence"
      ],
      answer: 0,
      explanation: "Mod 4, Page 20 lists the 5 Circles of Sexuality: Sensuality, Intimacy, Sexual Identity, Sexual Health & Reproduction, and Sexualization."
    },
    {
      id: 113,
      topic: "mod4-sexuality",
      type: "mcq",
      question: "In the Circles of Sexuality, what does 'Circle 1: Sensuality' cover?",
      choices: [
        "Body image, awareness/feeling about one's own and others' bodies, and experiencing pleasure",
        "Using sex to manipulate or control other people",
        "Factual anatomy and capacity to conceive children",
        "Emotional risk-taking and vulnerability without physical awareness"
      ],
      answer: 0,
      explanation: "Mod 4, Page 21: Circle 1 (Sensuality) involves body image, awareness/feelings about bodies (attraction), and enjoying physical pleasure."
    },
    {
      id: 114,
      topic: "mod4-sexuality",
      type: "mcq",
      question: "Which of the following is an aspect of 'Circle 2: Sexual Intimacy'?",
      choices: [
        "Sharing (emotional closeness), caring, liking/loving, emotional risk-taking, and vulnerability",
        "Flirting, seduction, sexual harassment, rape, and incest",
        "Menstruation, contraception, and pregnancy anatomy",
        "Biological chromosomes and puberty hormones"
      ],
      answer: 0,
      explanation: "Mod 4, Page 22 defines Sexual Intimacy as the ability to be emotionally close and accept closeness in return—covering sharing, caring, loving, emotional risk-taking, and vulnerability."
    },
    {
      id: 115,
      topic: "mod4-sexuality",
      type: "tf",
      question: "True or False: Under Circle 3 (Sexual Identity), same-gender sexual play, crushes on same-gender adults, or fantasies around puberty are normal and are NOT necessarily related to adult sexual orientation.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Mod 4, Page 23 explicitly highlights in all-caps that these puberty experiences are 'NORMAL AND ARE NOT NECESSARILY RELATED TO SEXUAL ORIENTATION.'"
    },
    {
      id: 116,
      topic: "mod4-sexuality",
      type: "tf",
      question: "True or False: According to Module 4 (Page 24), being transgender is classified as a sexual orientation.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Mod 4, Page 24 explicitly states: 'A Transgender is an identity not a sexual orientation.'"
    },
    {
      id: 117,
      topic: "mod4-sexuality",
      type: "mcq",
      question: "Which Circle of Sexuality covers factual information about reproduction, reproductive/sexual anatomy, and behaviors/attitudes making sexual relationships healthy and enjoyable?",
      choices: [
        "Circle 1: Sensuality",
        "Circle 2: Sexual Intimacy",
        "Circle 4: Reproduction & Sexual Health",
        "Circle 5: Sexualization"
      ],
      answer: 2,
      explanation: "Mod 4, Page 25 defines Circle 4 (Reproduction & Sexual Health) as a person's capacity to reproduce and the behaviors, factual info, anatomy, and attitudes for healthy sexual relationships."
    },
    {
      id: 118,
      topic: "mod4-sexuality",
      type: "mcq",
      question: "What is 'Circle 5: Sexualization', and what spectrum of behaviors does it span?",
      choices: [
        "Behaving sexually to influence, manipulate, or control others ('shadowy' side), spanning from flirting and seduction to sexual harassment, rape, and incest",
        "The healthy emotional bond between two caring partners",
        "The biological capacity to reproduce during adulthood",
        "Feeling good about one's own body image"
      ],
      answer: 0,
      explanation: "Mod 4, Page 26 describes Sexualization as the 'shadowy' side where people behave sexually to influence, manipulate, or control others—ranging from flirting/seduction to sexual harassment, rape, and incest."
    },

    // ================= MODULE 5: GENDER THEORIES (Q119–Q132) =================
    {
      id: 119,
      topic: "mod5-theories",
      type: "mcq",
      question: "In Module 5 (Theories), how do Macro-level and Micro-level theories differ?",
      choices: [
        "Macro-level relates to large-scale issues and large groups; Micro-level looks at very specific relationships between individuals or small groups",
        "Macro-level examines individuals only; Micro-level examines global economies",
        "Macro-level means symbolic interactionism; Micro-level means conflict theory",
        "There is no difference between macro and micro levels"
      ],
      answer: 0,
      explanation: "Mod 5, Page 2: Macro-level relates to large-scale issues and large groups of people, while Micro-level looks at specific relationships between individuals or small groups."
    },
    {
      id: 120,
      topic: "mod5-theories",
      type: "mcq",
      question: "What are 'Paradigms' as defined in Module 5?",
      choices: [
        "Philosophical and theoretical frameworks used within a discipline to formulate theories, generalizations, and experiments",
        "Specific government laws regulating classroom instruction",
        "Biological traits passed from parents to children",
        "Statistical tools used only in economics"
      ],
      answer: 0,
      explanation: "Mod 5, Page 2 defines Paradigms as philosophical and theoretical frameworks used within a discipline to formulate theories, generalizations, and supporting experiments."
    },
    {
      id: 121,
      topic: "mod5-theories",
      type: "mcq",
      question: "Which sociological theory is a MICRO-LEVEL approach focusing on communication, language, and symbols—and views even the 'self' as a changing symbol?",
      choices: [
        "Structural-Functionalism",
        "Conflict Theory",
        "Symbolic-Interactionism",
        "Women in Development (WID)"
      ],
      answer: 2,
      explanation: "Mod 5, Page 5: Symbolic-Interactionism is a micro-level theory focusing on relationships, language/symbols, and the self as a changing symbol shaped by interpreting others' reactions."
    },
    {
      id: 122,
      topic: "mod5-theories",
      type: "mcq",
      question: "Which proponent coined the term 'symbolic-interactionism', and which proponent is known for 'Dramaturgy'?",
      choices: [
        "Herbert Blumer coined the term; Erving Goffman is known for Dramaturgy (and George Herbert Mead for social construction of reality)",
        "Karl Marx coined the term; Emile Durkheim is known for Dramaturgy",
        "Talcott Parsons coined the term; Robert Merton is known for Dramaturgy",
        "Max Weber coined the term; Georg Simmel is known for Dramaturgy"
      ],
      answer: 0,
      explanation: "Mod 5, Page 8: George Herbert Mead (social construction of reality), Herbert Blumer (coined 'symbolic-interactionism'), Erving Goffman (Dramaturgy), plus Constructivism."
    },
    {
      id: 123,
      topic: "mod5-theories",
      type: "mcq",
      question: "What is 'Constructivism' as an extension of Symbolic-Interactionism?",
      choices: [
        "It proposes that reality is cognitively constructed through social interactions, and lasting constructs are those with widely agreed-upon meanings",
        "It argues that society is purely biological with zero social influence",
        "It states that conflict is always caused by warfare",
        "It holds that social institutions never change"
      ],
      answer: 0,
      explanation: "Mod 5, Page 8 defines Constructivism as an extension of symbolic interactionism proposing that reality is cognitively constructed through interactions and widely agreed-upon meanings."
    },
    {
      id: 124,
      topic: "mod5-theories",
      type: "mcq",
      question: "Which gender issues are specifically explained by Symbolic-Interactionism in Module 5 (Pages 9–11)?",
      choices: [
        "Gender stereotypes & labeling, gendered spaces & interactions, and gender identity & self-concept crisis",
        "International trade deficits and structural adjustment loans",
        "Rape crisis centers and maternity leave extensions",
        "Chromosomal pairing and hormone production"
      ],
      answer: 0,
      explanation: "Mod 5, Pages 9–11 apply Symbolic-Interactionism to: (1) Gender Stereotypes and Labeling, (2) Gendered Spaces and Interactions, and (3) Gender Identity and Self-Concept Crisis."
    },
    {
      id: 125,
      topic: "mod5-theories",
      type: "mcq",
      question: "Which theory views society as a structure with interrelated parts (family, government, school, church, market, mass media, civil society, health) designed to meet biological and social needs?",
      choices: [
        "Symbolic-Interactionism",
        "Structural-Functionalism",
        "Conflict Theory",
        "Constructivism"
      ],
      answer: 1,
      explanation: "Mod 5, Page 12 defines Structural-Functionalism as seeing society as a structure of interrelated parts designed to meet biological and social needs."
    },
    {
      id: 126,
      topic: "mod5-theories",
      type: "mcq",
      question: "Match the Structural-Functionalism proponent to their key concept:",
      choices: [
        "Emile Durkheim (institutions maintain stability); Talcott Parsons (equilibrium, 'normal' vs. 'pathological'); Robert Merton (manifest & latent functions, dysfunctions)",
        "Karl Marx (equilibrium); Herbert Blumer (dysfunctions); Erving Goffman (class struggle)",
        "Max Weber (manifest functions); Ludwig Gumplowicz (symbols)",
        "George Herbert Mead (social institutions); Frankfurt School (equilibrium)"
      ],
      answer: 0,
      explanation: "Mod 5, Page 13 lists: Herbert Spencer (Social Institutions), Emile Durkheim (maintaining stability), Alfred Radcliffe-Brown (function), Talcott Parsons (equilibrium, 'normal' & 'pathological'), Robert Merton (manifest/latent functions & dysfunctions)."
    },
    {
      id: 127,
      topic: "mod5-theories",
      type: "mcq",
      question: "How does Structural-Functionalism view the 'gendered division of labor' (and its drawback on Page 15)?",
      choices: [
        "As a way to efficiently organize tasks (men in physical/technical roles, women in nurturing/caregiving), though it prevents individuals from assuming comfortable, creative, self-identifying roles",
        "As a capitalist plot that must be dismantled through violent revolution",
        "As purely a matter of personal flirting styles in public spaces",
        "As proof that education has no role in socialization"
      ],
      answer: 0,
      explanation: "Mod 5, Page 15 ('Imprisonment from Gendered Division of Labor') explains how functionalism sees task efficiency while noting assigned roles stifle individual creativity."
    },
    {
      id: 128,
      topic: "mod5-theories",
      type: "mcq",
      question: "Which MACRO-LEVEL theory views society as made up of different social classes competing for limited social, material, and political resources (food, housing, employment, education, leisure)?",
      choices: [
        "Structural-Functionalism",
        "Conflict Theory",
        "Symbolic-Interactionism",
        "Dramaturgy"
      ],
      answer: 1,
      explanation: "Mod 5, Page 18 defines Conflict Theory as a macro-level approach viewing society as a competition for limited social, material, and political resources."
    },
    {
      id: 129,
      topic: "mod5-theories",
      type: "mcq",
      question: "Which Conflict Theory proponent expanded conflict beyond economics to inequalities in political power, social structure, social mobility, and perceived legitimacy of power?",
      choices: [
        "Max Weber",
        "Herbert Spencer",
        "Talcott Parsons",
        "Erving Goffman"
      ],
      answer: 0,
      explanation: "Mod 5, Page 21 highlights Max Weber (political power, social structure, mobility, legitimacy of power), along with Karl Marx, Ludwig Gumplowicz, Georg Simmel, and the Frankfurt School."
    },
    {
      id: 130,
      topic: "mod5-theories",
      type: "mcq",
      question: "Which group developed 'Critical Theory' to explain what is wrong in current social reality, identify change agents, and provide practical goals for social transformation?",
      choices: [
        "The Frankfurt School",
        "The Chicago School",
        "The Functionalist Guild",
        "The UN General Assembly"
      ],
      answer: 0,
      explanation: "Mod 5, Page 21: The Frankfurt School developed Critical Theory to address structural issues causing inequality and provide practical goals for social transformation."
    },
    {
      id: 131,
      topic: "mod5-theories",
      type: "mcq",
      question: "Which set of FIVE gender issues is explained by Conflict Theory in Module 5 (Pages 22–26)?",
      choices: [
        "Gender pay gap, Division of labor, Gender-based violence, Reproductive rights, and Political representation",
        "Chromosomes, Hormones, Body image, Sensuality, and Sexual play",
        "Maternal mortality, Food rationing, Birthing roads, and Hilots",
        "HGDG scoring, GMEF, GeRL Ka Ba, and GAD budgets"
      ],
      answer: 0,
      explanation: "Mod 5, Pages 22–26 apply Conflict Theory to: Gender pay gap, Division of labor, Gender-based violence, Reproductive rights, and Political representation."
    },
    {
      id: 132,
      topic: "mod5-theories",
      type: "tf",
      question: "True or False: According to Georg Simmel under Conflict Theory, conflict can actually help integrate and stabilize society.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Mod 5, Page 21 explicitly notes: 'Georg Simmel - conflict can help integrate and stabilize the society.'"
    },

    // ================= MODULE 8: DEVELOPMENT, MDGs/SDGs & PH LAWS (Q133–Q150) =================
    {
      id: 133,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "In Module 8, how does a 'Gender Issue' differ from a 'Gender Concern'?",
      choices: [
        "A gender issue arises from gender roles characterized by unequal burden of work and unequal distribution of resources (central to development); a gender concern involves concerns on women that do not necessarily entail problems for development programs",
        "A gender issue affects men only; a gender concern affects women only",
        "A gender issue is legally criminal; a gender concern is purely biological",
        "There is no difference between the two terms"
      ],
      answer: 0,
      explanation: "Mod 8, Page 2 defines Gender Issues (unequal burden of work & unequal distribution of resources, central to development) vs. Gender Concerns (concerns on women not necessarily entailing problems for development programs)."
    },
    {
      id: 134,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "Which 1994 conference in Cairo, Egypt produced the paradigm shift that population policies should no longer be equated merely with family planning, but placed in the context of sustainable development and women's advancement?",
      choices: [
        "1994 International Conference on Population and Development (ICPD)",
        "1992 UNCED Earth Summit",
        "1995 World Summit on Social Development (WSSD)",
        "1974 World Population Conference"
      ],
      answer: 0,
      explanation: "Mod 8, Pages 7 & 10: The 1994 ICPD in Cairo (180 countries, 1,200 NGOs) shifted population policy away from narrow family planning to sustainable development and empowering women as decision-makers."
    },
    {
      id: 135,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "Which 1995 conference declared that poverty is not just economic and social inequity but also gender inequity, highlighting the 'feminization of poverty'?",
      choices: [
        "1995 World Summit on Social Development (WSSD)",
        "1948 Universal Declaration of Human Rights",
        "1965 Belgrade World Population Conference",
        "2012 Rio+20 Conference"
      ],
      answer: 0,
      explanation: "Mod 8, Page 8: The 1995 WSSD stated poverty is also gender inequity and women's economic and political empowerment is necessary to address the increasing feminization of poverty."
    },
    {
      id: 136,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "Compare the Millennium Development Goals (MDGs) and the Sustainable Development Goals (SDGs):",
      choices: [
        "MDGs: 8 goals (2000 Millennium Declaration, 191 states, target 2015, MDG 3 on gender equality); SDGs: 17 goals (born Rio 2012, adopted 2015, target 2030, 'Leave No One Behind', SDG 5 on Gender Equality)",
        "MDGs: 17 goals targeting 2030; SDGs: 8 goals targeting 2015",
        "MDGs were created in 2015; SDGs were created in 1948",
        "Neither MDGs nor SDGs include a specific goal on gender equality"
      ],
      answer: 0,
      explanation: "Mod 8, Pages 14–24: MDGs = 8 goals (Sept 8, 2000, 191 states, target 2015, MDG #3); SDGs = 17 goals (born Rio 2012, adopted 2015, target 2030, 'Leave No One Behind', SDG #5)."
    },
    {
      id: 137,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "Under Memorandum Circular 2020-05, which statement about the minimum 5% GAD Budget (Section 36(a) of MCW) is TRUE?",
      choices: [
        "It may be drawn from MOOE, CO, and/or PS; compliance is determined by agency as a whole (not per regional unit); NEP is used for regular agencies while COB is used for GOCCs",
        "It must come exclusively from Capital Outlay (CO) and never from PS or MOOE",
        "Every individual regional or field office must independently reach 5% even if the central agency already exceeds 5%",
        "GPBs below 5% are automatically approved by PCW without review"
      ],
      answer: 0,
      explanation: "Mod 8, Pages 35–39: The ≥5% GAD budget may be drawn from MOOE, CO, and/or PS; compliance is measured by agency (based on NEP, or COB for GOCCs); GPBs below 5% are not reviewed/endorsed by PCW."
    },
    {
      id: 138,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "Using the Harmonized Gender and Development Guidelines (HGDG) for budget attribution (MC 2020-05), what is the minimum HGDG score required for a program/project to be eligible, and what amount is attributable if a ₱50 million program scores 16.5 out of 20?",
      choices: [
        "Minimum score 4.0; 16.5/20 = 82.5% → ₱41,250,000.00 attributable to GAD",
        "Minimum score 10.0; 16.5/20 = 82.5% → ₱8,250,000.00 attributable to GAD",
        "Minimum score 4.0; 16.5/20 = 50% → ₱25,000,000.00 attributable to GAD",
        "No minimum score required; 100% of any project is automatically attributed"
      ],
      answer: 0,
      explanation: "Mod 8, Pages 41–42: Programs scoring below 4.0 are ineligible. Formula: (16.5 / 20) × 100% = 82.5%; 82.5% × ₱50,000,000 = ₱41,250,000.00."
    },
    {
      id: 139,
      topic: "mod8-dev-laws",
      type: "tf",
      question: "True or False: Under MC 2020-05, direct GAD activities of an agency must still be subjected to HGDG assessment before being included in the GAD Plan and Budget.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Mod 8, Page 40 explicitly states: 'Direct GAD activities of the agency shall no longer be subjected to the HGDG assessment' (only major programs/projects being attributed use HGDG)."
    },
    {
      id: 140,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "Which Philippine law prohibits discrimination with respect to terms and conditions of employment (e.g., promotion, training, benefits) solely on the basis of sex?",
      choices: [
        "RA 6725",
        "RA 6949",
        "RA 7882",
        "RA 8505"
      ],
      answer: 0,
      explanation: "Mod 8, Page 44: RA 6725 (Prohibition on Discrimination Against Women) bans employment discrimination in promotion, training, and benefits solely on account of sex."
    },
    {
      id: 141,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "What does RA 6949 declare on March 8 of every year?",
      choices: [
        "National Women's Day as a special working holiday",
        "Anti-Sexual Harassment Day as a non-working holiday",
        "Expanded Maternity Leave Day",
        "International Population Day"
      ],
      answer: 0,
      explanation: "Mod 8, Pages 45–46: RA 6949 declares March 8 every year as National Women's Day, a special working holiday."
    },
    {
      id: 142,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "Match the pre-2000 Philippine gender/protection laws (RA 7610, RA 7882, RA 7877) to their subject matter:",
      choices: [
        "RA 7610 = Special Protection of Children Against Abuse/Exploitation; RA 7882 = Assistance to Women in Micro & Cottage Businesses; RA 7877 = Anti-Sexual Harassment Act of 1995",
        "RA 7610 = Micro Business Assistance; RA 7882 = Anti-Rape Law; RA 7877 = Child Protection",
        "RA 7610 = Anti-Trafficking; RA 7882 = National Women's Day; RA 7877 = Expanded Maternity Leave",
        "RA 7610 = VAWC; RA 7882 = Magna Carta of Women; RA 7877 = WID Act"
      ],
      answer: 0,
      explanation: "Mod 8, Pages 48–51: RA 7610 (Child Abuse/Exploitation), RA 7882 (Women in Micro & Cottage Businesses), RA 7877 (Anti-Sexual Harassment Act, signed Feb 14, 1995)."
    },
    {
      id: 143,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "What is the key difference between RA 8353 (1997) and RA 8505 (1998)?",
      choices: [
        "RA 8353 is the Anti-Rape Law of 1997 (punishing carnal knowledge by force, threat, intimidation, fraudulent machination, or grave abuse of authority); RA 8505 is the Rape Victim Assistance and Protection Act of 1998 (mandating a rape crisis center in every province and city)",
        "RA 8353 mandates rape crisis centers; RA 8505 defines child pornography",
        "RA 8353 covers workplace sexual harassment; RA 8505 covers micro-business loans",
        "RA 8353 was repealed by RA 8505 in 1998"
      ],
      answer: 0,
      explanation: "Mod 8, Pages 52–53: RA 8353 = Anti-Rape Law of 1997 (reclusion perpetua/life imprisonment); RA 8505 = Rape Victim Assistance and Protection Act of 1998 (rape crisis center in every province & city)."
    },
    {
      id: 144,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "Which pair of post-2000 laws addresses Anti-Trafficking in Persons (2003) and Anti-Violence Against Women and Their Children (2004)?",
      choices: [
        "RA 9208 (Anti-Trafficking in Persons Act of 2003) and RA 9262 (Anti-VAWC Act of 2004)",
        "RA 9710 (2003) and RA 11210 (2004)",
        "RA 6725 (2003) and RA 6949 (2004)",
        "RA 7192 (2003) and EO 273 (2004)"
      ],
      answer: 0,
      explanation: "Mod 8, Pages 54–55: RA 9208 = Anti-Trafficking in Persons Act of 2003; RA 9262 = Anti-Violence Against Women and their Children Act of 2004."
    },
    {
      id: 145,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "Under RA 9710 (Magna Carta of Women), what gender balance is targeted for third-level government positions, and what minimum women composition is required in development planning and program implementation?",
      choices: [
        "50-50 gender balance in third-level government positions; at least 40% women in all levels of development planning and program implementation",
        "30-70 balance in third-level positions; at least 10% in development planning",
        "100% women in third-level positions; 25% in development planning",
        "No numerical targets are specified in RA 9710"
      ],
      answer: 0,
      explanation: "Mod 8, Page 59: RA 9710 targets a 50-50 gender balance in third-level government positions (within 5 years) and at least 40% women in all levels of development planning and program implementation."
    },
    {
      id: 146,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "Under RA 9710 (Magna Carta of Women), how much special leave benefit with full pay is granted to women employees who undergo surgery caused by gynecological disorders, and what is the service requirement?",
      choices: [
        "Two (2) months with full pay, provided they have rendered at least 6 months of continuous aggregate employment service for the last 12 months",
        "15 days with half pay, with no prior service requirement",
        "105 days with full pay, available only to solo parents",
        "6 months unpaid leave after 5 years of service"
      ],
      answer: 0,
      explanation: "Mod 8, Page 60: RA 9710 grants 2 months leave with full pay for gynecological surgery, provided at least 6 months continuous aggregate service in the last 12 months."
    },
    {
      id: 147,
      topic: "mod8-dev-laws",
      type: "tf",
      question: "True or False: Under the Magna Carta of Women (RA 9710), expelling or prohibiting enrollment of women students and faculty due to pregnancy out of marriage is outlawed.",
      choices: ["True", "False"],
      answer: 0,
      explanation: "True! Mod 8, Page 62 explicitly states that expulsion, non-readmission, prohibiting enrollment, and other discrimination against women students and faculty due to pregnancy out of marriage is outlawed."
    },
    {
      id: 148,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "Which of the following is ALSO a salient feature of RA 9710 (Magna Carta of Women) in Module 8?",
      choices: [
        "Non-discrimination in military/police promotions and pay, non-derogatory portrayal of women in media/film, and equal status for men and women in land titling, stewardship contracts, and patents",
        "Exemption of women from paying income tax",
        "Mandatory retirement at age 45 for female public servants",
        "Restricting land titles solely to male heads of household"
      ],
      answer: 0,
      explanation: "Mod 8, Pages 61, 63–64 cover military/police equality, non-discriminatory media portrayal, and equal status in land titling, stewardship contracts, and patents."
    },
    {
      id: 149,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "Under RA 11210 (105-Day Expanded Maternity Leave Law), what benefits are provided beyond the 105 days of paid maternity leave?",
      choices: [
        "An option to extend for an additional 30 days of unpaid leave, plus an additional 15 days of paid maternity leave for female solo parents",
        "Only 60 days paid leave (78 days for C-section) with no extension",
        "30 days of paid paternity leave and no solo-parent benefit",
        "15 days unpaid leave only"
      ],
      answer: 0,
      explanation: "Mod 8, Pages 65–66: RA 11210 extends the previous 60/78-day leave to 105 days paid, adds an optional 30-day unpaid extension, and grants an additional 15 days paid leave to female solo parents."
    },
    {
      id: 150,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "Under Executive Order No. 273 (Philippine Plan for Gender-Responsive Development, 1995–2025), government agencies and GOCCs at all levels are directed to incorporate GAD concerns in:",
      choices: [
        "Annual agency plans, medium/long-term development plans, sectoral performance assessment reports, and public investment plans",
        "Only private-sector corporate annual reports",
        "Only local barangay fiesta budgets",
        "Only university entrance examinations"
      ],
      answer: 0,
      explanation: "Mod 8, Page 30: EO 273 directs all agencies, bureaus, offices, and GOCCs at national, sub-national, and local levels to include GAD concerns in annual plans, medium/long-term plans, performance reports, and public investment plans."
    },
    {
      id: 151,
      topic: "mod1-legal",
      type: "mcq",
      question: "What are the exact UN-CEDAW milestone dates for the Philippines listed in Module 1?",
      choices: [
        "Adopted 1979; signed July 15, 1980; ratified August 5, 1981; entered into force September 3, 1981",
        "Adopted 1985; signed July 15, 1986; ratified August 5, 1987; entered into force September 3, 1988",
        "Adopted 1995; signed September 8, 2000; ratified March 8, 2004; entered into force September 2009",
        "Adopted 1948; signed June 12, 1954; ratified August 5, 1965; entered into force September 3, 1974"
      ],
      answer: 0,
      explanation: "Mod 1, Slide 3 lists the UN-CEDAW timeline: 1979 adopted by UN General Assembly; July 15, 1980 Philippines signed; August 5, 1981 ratified; September 3, 1981 entered into force."
    },
    {
      id: 152,
      topic: "mod4-sexuality",
      type: "mcq",
      question: "In the Genderbread Person v4 diagram (Module 4, Pages 13–15), which body parts map to the four components, and which three categories appear under 'Sex Assigned At Birth'?",
      choices: [
        "Brain = Identity, Heart = Attraction, Outline = Expression, Pelvis = Anatomical Sex; Sex Assigned At Birth = Female, Intersex, Male",
        "Heart = Identity, Brain = Expression, Hands = Attraction, Eyes = Anatomical Sex; Sex Assigned At Birth = Feminine, Neutral, Masculine",
        "Brain = Anatomical Sex, Heart = Identity, Outline = Attraction, Pelvis = Expression; Sex Assigned At Birth = Cisgender, Binary, Queer",
        "Spine = Identity, Stomach = Attraction, Face = Expression, Feet = Anatomical Sex; Sex Assigned At Birth = Girl, Boy, Adult"
      ],
      answer: 0,
      explanation: "Mod 4, Pages 13–15: The Genderbread Person v4 maps Brain to Gender Identity, Heart to Attraction (sexually & romantically), dashed Outline to Gender Expression, Pelvis symbol to Anatomical Sex, and lists Female, Intersex, and Male under Sex Assigned At Birth."
    },
    {
      id: 153,
      topic: "mod4-sexuality",
      type: "mcq",
      question: "Who is the author of the quote featured in Module 4 (Page 28): 'Sexuality is not a leisure or part-time activity. It is a way of being.'?",
      choices: [
        "Alexander Lowen",
        "Sam Killermann",
        "George Herbert Mead",
        "Talcott Parsons"
      ],
      answer: 0,
      explanation: "Mod 4, Page 28 displays the quote 'Sexuality is not a leisure or part-time activity. It is a way of being.' attributed to Alexander Lowen."
    },
    {
      id: 154,
      topic: "mod5-theories",
      type: "mcq",
      question: "Which proponent-to-concept match is ACCURATE based on Module 5 (Theories)?",
      choices: [
        "Ludwig Gumplowicz = war & conquest as basis of civilization; Herbert Spencer = Social Institutions; Alfred Radcliffe-Brown = function",
        "Ludwig Gumplowicz = Dramaturgy; Herbert Spencer = Critical Theory; Alfred Radcliffe-Brown = equilibrium",
        "Ludwig Gumplowicz = social construction of reality; Herbert Spencer = coined symbolic-interactionism; Alfred Radcliffe-Brown = manifest functions",
        "Ludwig Gumplowicz = latent dysfunctions; Herbert Spencer = class conflict; Alfred Radcliffe-Brown = gender pay gap"
      ],
      answer: 0,
      explanation: "Mod 5, Pages 13 & 21: Herbert Spencer (Social Institutions) and Alfred Radcliffe-Brown (function) are Structural-Functionalism proponents; Ludwig Gumplowicz (war and conquest as the basis of civilization) is a Conflict Theory proponent."
    },
    {
      id: 155,
      topic: "mod5-theories",
      type: "tf",
      question: "True or False: In Module 5, Conflict Theory is a micro-level theory while Symbolic-Interactionism is a macro-level theory.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Mod 5, Pages 5, 12, and 18 classify Symbolic-Interactionism as a MICRO-level theory, while Structural-Functionalism and Conflict Theory are MACRO-level theories."
    },
    {
      id: 156,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "Which set accurately matches the UN milestones in Module 8 (Pages 5 & 7)?",
      choices: [
        "1948 UDHR Art. 2 = rights without distinction of sex; 1992 UNCED = links environmental sustainability, poverty eradication & gender equality; 1993 UN Human Rights Conf = women's rights are human rights in private & public domains",
        "1948 UDHR Art. 2 = 17 SDGs; 1992 UNCED = Beijing Platform for Action; 1993 UN Human Rights Conf = Magna Carta of Women",
        "1948 UDHR Art. 2 = feminization of poverty; 1992 UNCED = 8 MDGs; 1993 UN Human Rights Conf = ICPD Cairo",
        "1948 UDHR Art. 2 = population policy shift; 1992 UNCED = CEDAW ratification; 1993 UN Human Rights Conf = World Population Plan of Action"
      ],
      answer: 0,
      explanation: "Mod 8, Pages 5 & 7: 1948 UDHR Art. 2 (entitled to rights without distinction of race, colour, sex); 1992 UNCED (links environment, poverty eradication, and gender equality); 1993 UN Human Rights Conference (women's rights are human rights in both private and public domains)."
    },
    {
      id: 157,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "Which sequence accurately tracks the UN World Population Conferences listed in Module 8 (Pages 9–10)?",
      choices: [
        "1954 Rome (pop growth) → 1965 Belgrade (fertility in planning) → 1974 (World Population Plan of Action) → 1984 Mexico City (socio-economic impact) → 1994 Cairo ICPD (sustainable development shift)",
        "1954 Cairo (sustainable dev) → 1965 Rome (CEDAW) → 1974 Belgrade (MDGs) → 1984 New York (SDGs) → 1994 Mexico City (family planning only)",
        "1948 Paris → 1963 Belgrade → 1979 Cairo → 1989 Rome → 1995 Beijing",
        "1954 Mexico City → 1965 Rome → 1974 Cairo → 1984 Belgrade → 1994 Rio"
      ],
      answer: 0,
      explanation: "Mod 8, Pages 9–10 trace: 1954 Rome (consequence/necessity of pop change) → 1965 Belgrade (fertility as policy issue) → 1974 (World Population Plan of Action) → 1984 Mexico City (socio-economic impact) → 1994 Cairo ICPD (balance of population & sustainable development)."
    },
    {
      id: 158,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "In the Policy Approaches to Women/Gender matrix (Module 8, Pages 11–12), how did approaches progress across eras, and what do PGN and SGN stand for?",
      choices: [
        "1940s–60s Pre-WID Welfare → 1970s WID Equity & Anti-Poverty → 1980s–90s WID Efficiency → 1990s GAD Efficiency, Equity & Anti-Poverty; PGN = Practical Gender Needs, SGN = Strategic Gender Needs",
        "1940s–60s GAD Equity → 1970s Pre-WID Welfare → 1980s–90s GAD Anti-Poverty → 1990s WID Welfare; PGN = Public Gender Norms, SGN = Social Gender Norms",
        "1940s–60s WID Efficiency → 1970s GAD Welfare → 1980s–90s WID Equity → 1990s Pre-WID; PGN = Political Gender Network, SGN = State Gender Needs",
        "1940s–60s MDGs → 1970s SDGs → 1980s–90s BPFA → 1990s CEDAW; PGN = Primary Gender Number, SGN = Secondary Gender Number"
      ],
      answer: 0,
      explanation: "Mod 8, Pages 11–12 chart: 1940s–60s Pre-WID Welfare; 1970s WID Equity & Anti-Poverty; 1980s–90s WID Efficiency; 1990s GAD Efficiency, Equity & Anti-Poverty — analyzing PGN (Practical Gender Needs) and SGN (Strategic Gender Needs)."
    },
    {
      id: 159,
      topic: "mod8-dev-laws",
      type: "mcq",
      question: "Which sequence correctly matches the Historical Progress of GAD Mainstreaming across Philippine Administrations in Module 8 (Page 26)?",
      choices: [
        "Marcos (1975–86): organizing women & eliminating discriminatory laws → Aquino (1986–92): advocacy & dev planning → Ramos (1992–98): enabling mechanisms & long-term planning/budgeting → Estrada (1998–2000): tooling & institutional mechanisms → Arroyo (2000+): more tools, M&E",
        "Marcos (1975–86): 5% GAD budget → Aquino (1986–92): monitoring & evaluation → Ramos (1992–98): organizing women → Estrada (1998–2000): advocacy → Arroyo (2000+): eliminating discriminatory laws",
        "Marcos (1975–86): advocacy → Aquino (1986–92): tooling → Ramos (1992–98): organizing women → Estrada (1998–2000): M&E → Arroyo (2000+): enabling mechanisms",
        "Marcos (1975–86): M&E → Aquino (1986–92): long-term budgeting → Ramos (1992–98): tooling → Estrada (1998–2000): organizing women → Arroyo (2000+): advocacy"
      ],
      answer: 0,
      explanation: "Mod 8, Page 26 table: Marcos (1975–86) Organizing women & eliminating discriminatory laws; Aquino (1986–92) Advocacy & Development Planning; Ramos (1992–98) Enabling mechanisms & Long-term planning/budgeting; Estrada (1998–2000) Tooling & institutional mechanisms; Arroyo (2000–present) More tools, Monitoring & evaluation."
    },
    {
      id: 160,
      topic: "mod8-dev-laws",
      type: "tf",
      question: "True or False: Under the 17 Sustainable Development Goals (SDGs), Gender Equality is Goal #3, while under the 8 Millennium Development Goals (MDGs), it was Goal #5.",
      choices: ["True", "False"],
      answer: 1,
      explanation: "False! Mod 8, Pages 16 & 24 show it is the reverse: MDG #3 was 'Promote gender equality and empower women', and SDG #5 is 'Gender Equality'."
    }
  ],

  flashcards: [
    {
      topic: "ga-basics",
      front: "Formula for Gender Analysis",
      back: "Data & Information + Analysis + Gender Perspective = Gender Analysis"
    },
    {
      topic: "ga-basics",
      front: "What is Gender Analysis?",
      back: "A tool for achieving gender equality; the process of asking/investigating key questions at the beginning of a planning process to identify gender gaps, understand why they exist/persist, and choose actions to reduce them."
    },
    {
      topic: "ga-basics",
      front: "6 Disaggregation Questions in 'Why Gender Analysis?'",
      back: "1. WHO DOES WHAT\n2. WHO HAS WHAT\n3. WHO DECIDES\n4. HOW\n5. WHO GAINS\n6. WHO LOSES"
    },
    {
      topic: "ga-levels",
      front: "3 Levels of Gender Analysis & Their Tools",
      back: "• Household & Community: Gender gaps, GAM (Gender Analysis Matrix), 24-hour activity profile\n• Project / Program: HGDG (Harmonized GAD Guidelines)\n• Organization / Institution: PCW's GMEF & GeRL Ka Ba Self Assessment"
    },
    {
      topic: "ga-levels",
      front: "Gender Analysis–Planning Flow (3 Cyclical Stages)",
      back: "1. Situation Analysis (ID gender issues & causes)\n2. Development & Implementation of Strategy (address issues & create opportunities)\n3. GAD Goals & Targets (monitoring performance/results & assessment) → loops back to Situation Analysis"
    },
    {
      topic: "ga-levels",
      front: "4 Steps of Situational Analysis",
      back: "1. Surface the differential situation of men & women\n2. Identify differential roles & responsibilities\n3. Analyze differential access to resources\n4. Analyze differential impact of programs/interventions"
    },
    {
      topic: "ga-levels",
      front: "3 Factors Contributing to Maternal Deaths (Case Slide)",
      back: "1. Distance to health facilities\n2. 'Wait & see' attitude\n3. Late referrals"
    },
    {
      topic: "ga-questions",
      front: "4 Categories of Guiding Questions",
      back: "1. Roles & Responsibilities (activities)\n2. Participation & Power (involvement & decision-making)\n3. Resources (access & control of assets)\n4. Capacities & Vulnerabilities (knowledge/skills & coping with adversity)"
    },
    {
      topic: "ga-questions",
      front: "Core Questions — The Absolute Minimum (6)",
      back: "1. What are the differences (situations, needs, interests)?\n2. Why do the differences exist?\n3. What do women & men do? Where? When?\n4. Who owns & controls what resources?\n5. Who makes decisions? When? About what?\n6. What can be changed? How?"
    },
    {
      topic: "ga-questions",
      front: "Access vs. Control (Resources)",
      back: "• Access = the ability to USE a resource.\n• Control = the ability to MAKE DECISIONS about who uses and benefits from the resource."
    },
    {
      topic: "ga-questions",
      front: "Productive Roles vs. Reproductive Roles",
      back: "• Productive: Goods/services for consumption & trade, usually with cash value (wage work, farming, construction, fishing, community leadership).\n• Reproductive: Care/maintenance of household/family (cooking, cleaning, water/fuel, childcare, eldercare, transmitting values/traditions); crucial to survival yet often devalued."
    },
    {
      topic: "ga-tools",
      front: "4 Hunger / Food Insecurity Coping Mechanisms",
      back: "1. Dietary changes (less preferred / cheaper food)\n2. Food-seeking (collecting wild foods)\n3. Reducing household members (sending members away)\n4. Rationing (limiting intake, reducing/skipping meals)"
    },
    {
      topic: "ga-tools",
      front: "24-Hour Activity Profile (4 Categories)",
      back: "1. Productive (goods/services, cash value)\n2. Reproductive (household care, values/traditions)\n3. Community work (social events, organizations, volunteer time, decision-making venue)\n4. Leisure (time for oneself, recreation, physical/mental/spiritual recharge)"
    },
    {
      topic: "ga-tools",
      front: "3 Areas of 'Questions to Ask When Doing a Gender Analysis'",
      back: "1. Participation (stakeholders, obstacles, whose voices heard)\n2. Tools & Methods (multi-method quant+qual, safety, diverse team, intangible issues like discrimination/oppression)\n3. Analysis (who analyses, sharing, validation by representative & gender-aware reviewers, recommendations)"
    },
    {
      topic: "other-core",
      front: "Gender Sensitivity (UNIFEM, 2007)",
      back: "Ability (skills, knowledge, attitudes) to acknowledge & make gender differences, issues, and inequalities visible. Spectrum: gender negative → gender transformative. Note: does NOT necessarily imply long-term transformation of unequal gender relations."
    },
    {
      topic: "other-core",
      front: "Gender Mainstreaming",
      back: "Strategy making women's & men's concerns/experiences an integral dimension of design, implementation, monitoring, and evaluation of policies/programs across all political, economic, and societal spheres; assessing implications of any planned action at all levels."
    },
    {
      topic: "other-core",
      front: "Rights-Based Approach (RBA)",
      back: "Recognizes every human being both as a person and as a rights-holder; secures freedom, well-being, and dignity of all people within human rights standards, principles, duties, and obligations."
    },
    {
      topic: "other-core",
      front: "Social Protection & Its 4 Components",
      back: "Policies/programs reducing poverty & risk vulnerability and enhancing status/rights of women (esp. marginalized).\n4 Components:\n1. Labor market programs\n2. Social insurance\n3. Social welfare\n4. Social safety nets"
    },
    {
      topic: "other-gad",
      front: "Gender Equality & Substantive Equality",
      back: "• Gender Equality: Equal conditions to realize full human potential; all human beings free & equal in dignity and rewards.\n• Substantive Equality (Magna Carta of Women): Full & equal enjoyment of rights/freedom encompassing de jure (in law), de facto (in practice), AND equality in outcomes."
    },
    {
      topic: "other-gad",
      front: "Women Empowerment",
      back: "Provision/availability/accessibility of opportunities, services, and human rights for equal access to ownership, management, and control of resources. Process by which women mobilize to overcome gender discrimination and become active AGENTS of development (not just beneficiaries)."
    },
    {
      topic: "other-gad",
      front: "Gender and Development (GAD) — Definition",
      back: "Development perspectives and processes that are participatory, empowering, equitable, sustainable, free from violence, respectful of human rights, and supportive of self-determination and actualization of human potential."
    },
    {
      topic: "other-gad",
      front: "5 Aims of GAD",
      back: "1. Achieve gender equality as a fundamental value in development choices\n2. Transform society's social, economic, & political structures\n3. Question validity of ascribed gender roles\n4. Contend women are active agents (not passive recipients)\n5. Stress women organizing & participating in politics to strengthen legal rights"
    },
    {
      topic: "ga-levels",
      front: "Key Gender Analysis Acronyms (GAM, HGDG, GMEF, GeRL Ka Ba)",
      back: "• GAM = Gender Analysis Matrix (Household/Community)\n• HGDG = Harmonized GAD Guidelines (Project/Program)\n• GMEF = PCW's Gender Mainstreaming Evaluation Framework (Org/Institution)\n• GeRL Ka Ba = Gender-responsive LGUs Self Assessment (Org/Institution)"
    },
    {
      topic: "ga-levels",
      front: "5 Factors Affecting Women's Access to a Birthing Facility (Step 3)",
      back: "1. Availability of a birthing facility\n2. Access road\n3. Money\n4. Woman's level of education\n5. Knowledge / Information"
    },
    {
      topic: "other-gad",
      front: "De Jure vs. De Facto Equality (Substantive Equality)",
      back: "• De jure = equality in law (on paper / statutes)\n• De facto = equality in practice / actual reality\n• Substantive Equality (Magna Carta of Women) requires BOTH + equality in outcomes."
    },

    // --- Module 1: Legal Basis & Paradigms (5 cards) ---
    {
      topic: "mod1-legal",
      front: "CMO No. 01, Series of 2015 — 5 Procedures in HEIs",
      back: "1. GAD Focal Point System (GFPS)\n2. GAD Plan and Budget (GPB ≥ 5% of total budget)\n3. GAD Resource Center (started by NCRFW, now PCW)\n4. Gender-Responsive Curricular Programs (GRCP)\n5. Gender-Responsive Research Programs (GRRP)"
    },
    {
      topic: "mod1-legal",
      front: "UN-CEDAW (1979) & BPFA (1995)",
      back: "• UN-CEDAW: 'International Bill of Rights for Women' (preamble + 30 articles). Adopted 1979; PH signed July 15, 1980; ratified Aug 5, 1981. Art. 1 bans sex discrimination regardless of marital status.\n• BPFA (Sept 1995): Resulted from 4th UN World Conference on Women."
    },
    {
      topic: "mod1-legal",
      front: "1987 Constitution & RA 9710 (CHED Mandates)",
      back: "• Art. II, Sec. 14: State recognizes women's role in nation-building & fundamental equality.\n• Art. XIV, Sec. 4: Reasonable supervision/regulation of educational institutions.\n• RA 9710 (MCW Sept 2009; guidelines March 2010): Mandated CHED for gender-sensitive curricula, gender-fair materials, capacity-building, and scholarships."
    },
    {
      topic: "mod1-legal",
      front: "Paradigm Shift: WID → WAD → GAD",
      back: "• WID (1970s–80s): Integration & welfare; PD 633 (1975) created NCRFW.\n• WAD (late 1980s): Economic contribution; EO 348 (1989) PDPW 1989–92; caused 'double burden'.\n• GAD (1990s–Present): Relations & structural change; RA 7192 (1992), EO 273 (1995 PPGD), RA 9710 (2009 5% budget)."
    },
    {
      topic: "mod1-legal",
      front: "Why WAD Shifted to GAD",
      back: "WAD focused on women in isolation, creating a 'double burden' (paid work + full unpaid domestic labor). GAD shifted focus to unequal gender relations/power dynamics and gender mainstreaming across all laws, budgets, and projects."
    },

    // --- Module 2: Basic Gender Concepts (5 cards) ---
    {
      topic: "mod2-concepts",
      front: "Sex vs. Gender",
      back: "• Sex: Biological (XY vs XX chromosomes, Androgen/Testosterone vs Estrogen/Progesterone, Penis/Testes vs Vagina/Ovary; maleness/femaleness).\n• Gender: Expectations associated with the two sexes; socially learned behavior (masculinity/femininity)."
    },
    {
      topic: "mod2-concepts",
      front: "Traditional Traits & Gender Role Socialization",
      back: "• Female traits: Submissiveness, modesty, nurturance.\n• Male traits: Aggressiveness, arrogance, strength.\n• Socialization: Learning/internalizing culturally approved thinking, feeling, behaving.\n• 5 Shaping Agents: Family, School, Church, Media, State."
    },
    {
      topic: "mod2-concepts",
      front: "How Gender Roles Are Maintained & Changed",
      back: "• 3 Aspects: Position in hierarchy, prescribed behaviors, proper relationship between roles.\n• Gender roles are NOT inborn—they are LEARNED, thus they DO CHANGE!\n• Once internalized: Reinforced, Maintained, and Sanctioned by social control."
    },
    {
      topic: "mod2-concepts",
      front: "Public vs. Private Divide & Childbearing vs. Childrearing",
      back: "• Childbearing is biologically female, but childrearing & housekeeping need not be.\n• Women: Private/home sphere (paid work = extension of domestic role, less valued).\n• Men: Public sphere (paid work/politics; sexual orientation questioned in women's fields)."
    },
    {
      topic: "mod2-concepts",
      front: "6 Manifestations of Gender Bias",
      back: "1. Marginalization\n2. Subordination\n3. Multiple burden\n4. Gender stereotyping\n5. Violence against women/person\n6. Effects on Personhood"
    },

    // --- Module 3: SOGIE (5 cards) ---
    {
      topic: "mod3-sogie",
      front: "Sexual Orientation & Its 3 Major Dimensions",
      back: "Physical, romantic, emotional, aesthetic attraction to others (YAFS5 Manual).\n3 Dimensions:\n1. Sexual attraction\n2. Sexual behavior\n3. Self-identification (e.g., lesbian, gay, bisexual)"
    },
    {
      topic: "mod3-sogie",
      front: "5 Common Sexual Orientation Terms",
      back: "• Lesbian: Women attracted primarily to women\n• Gay: Men attracted primarily to men\n• Bisexual: Attracted to both men and women\n• Asexual: Little/no sexual desire (may want nonsexual romance)\n• Pansexual: Open to all sexual orientations & gender identities"
    },
    {
      topic: "mod3-sogie",
      front: "Gender Identity, Trans & Cisgender",
      back: "• Gender Identity: Internal sense of being man, woman, neither, both, or other.\n• Transwoman: Assigned male at birth (AMAB).\n• Transman: Assigned female at birth (AFAB).\n• Cisgender/Cis: Non-trans; exclusively identifies with sex assigned at birth."
    },
    {
      topic: "mod3-sogie",
      front: "Non-Binary vs. Non-Conforming",
      back: "• Gender non-binary: Spectrum of gender identities outside the male/female binary.\n• Gender non-conforming: Gender EXPRESSION that does not conform to societal expectations/norms."
    },
    {
      topic: "mod3-sogie",
      front: "Gender Queer vs. Gender Fluid",
      back: "• Gender queer: Feels their gender identity does not fit socially constructed norms for their birth-assigned sex.\n• Gender fluid: A gender identity that varies over time."
    },

    // --- Module 4: Human Sexuality (5 cards) ---
    {
      topic: "mod4-sexuality",
      front: "4 Negative / Double-Standard Notions on Sex",
      back: "1. Sex is Earthly (lower carnal desires)\n2. Sex is Sin (pleasure is wicked)\n3. Sex is Dirty (genitals/bodies are unclean)\n4. Sex is Trouble (causes embarrassment, dishonors family)"
    },
    {
      topic: "mod4-sexuality",
      front: "The Genderbread Person (4 Aspects)",
      back: "1. Gender Identity: Who you think you are\n2. Gender Expression: How you demonstrate who you are\n3. Biological Sex: 'The equipment under the hood'\n4. Sexual/Romantic Attraction: Who you are romantically and sexually into"
    },
    {
      topic: "mod4-sexuality",
      front: "WHO Definition of Sexuality & Adolescence",
      back: "• WHO: Encompasses sex, gender identity/role, orientation, eroticism, pleasure, intimacy, reproduction—shaped by biological, psychological, social, economic, political, cultural, legal, historical, religious/spiritual factors (not all dimensions need be experienced).\n• Adolescence: Most critical stage where values become fixed; identity crisis & risk-taking."
    },
    {
      topic: "mod4-sexuality",
      front: "Circles of Sexuality (1–3): Sensuality, Intimacy, Identity",
      back: "1. Sensuality: Body image, body awareness & pleasure.\n2. Sexual Intimacy: Emotional closeness (sharing, caring, loving, emotional risk-taking, vulnerability).\n3. Sexual Identity: Sense of being male/female + orientation. Puberty same-gender play/crushes are normal. Transgender = identity, NOT orientation."
    },
    {
      topic: "mod4-sexuality",
      front: "Circles of Sexuality (4–5): Reproduction & Sexualization",
      back: "4. Reproduction & Sexual Health: Capacity to reproduce, anatomy, factual info, healthy relationship behaviors.\n5. Sexualization: 'Shadowy' side—behaving sexually to influence, manipulate, or control others (flirting, seduction, sexual harassment, rape, incest)."
    },

    // --- Module 5: Gender Theories (5 cards) ---
    {
      topic: "mod5-theories",
      front: "Theory, Macro vs. Micro Level, & Paradigms",
      back: "• Theory: Explains how two or more facts relate.\n• Macro-level: Large-scale issues & large groups.\n• Micro-level: Specific relationships between individuals or small groups.\n• Paradigms: Philosophical/theoretical frameworks within a discipline."
    },
    {
      topic: "mod5-theories",
      front: "Symbolic-Interactionism (Micro-Level)",
      back: "• Meaning exchanged via language & symbols; even the 'self' is a changing symbol.\n• Proponents: Mead (social construction of reality), Blumer (coined term), Goffman (Dramaturgy), Constructivism.\n• Gender issues: Stereotypes/labeling, gendered spaces, gender identity & self-concept crisis."
    },
    {
      topic: "mod5-theories",
      front: "Structural-Functionalism (Macro-Level)",
      back: "• Society = interrelated parts (family, govt, school, church, market, media, civil society, health) meeting needs.\n• Proponents: Spencer, Durkheim (stability), Radcliffe-Brown (function), Parsons (equilibrium), Merton (manifest/latent functions, dysfunctions).\n• Gender issues: Family/education dysfunctions, gendered division of labor, institutionalized inequalities."
    },
    {
      topic: "mod5-theories",
      front: "Conflict Theory (Macro-Level) & Proponents",
      back: "• Society = social classes competing for limited resources.\n• Proponents: Marx (social conflict), Gumplowicz (war/conquest), Weber (political power/mobility/legitimacy), Simmel (conflict can integrate/stabilize), Frankfurt School (Critical Theory)."
    },
    {
      topic: "mod5-theories",
      front: "5 Gender Issues Explained by Conflict Theory",
      back: "1. Gender pay gap\n2. Division of labor (unpaid domestic vs paid work)\n3. Gender-based violence (control & dominance)\n4. Reproductive rights (contested autonomy)\n5. Political representation (male-dominated institutions)"
    },

    // --- Module 8: Development, MDGs/SDGs & PH Laws (5 cards) ---
    {
      topic: "mod8-dev-laws",
      front: "Gender Issue vs. Gender Concern & UN Milestones",
      back: "• Gender Issue: Unequal burden of work & resource distribution (central to development).\n• Gender Concern: Concerns on women not necessarily entailing development problems.\n• UN Milestones: 1948 UDHR Art. 2; 1979 CEDAW; 1992 UNCED; 1993 Human Rights Conf; 1994 Cairo ICPD (sustainable dev paradigm shift); 1995 WSSD (feminization of poverty)."
    },
    {
      topic: "mod8-dev-laws",
      front: "8 MDGs (2000–2015) vs. 17 SDGs (2015–2030)",
      back: "• MDGs: 8 goals (Sept 8, 2000, 191 states, target 2015); MDG #3 = Promote gender equality & empower women.\n• SDGs: 17 Global Goals (born Rio 2012, adopted 2015, target 2030, 'Leave No One Behind'); SDG #5 = Gender Equality."
    },
    {
      topic: "mod8-dev-laws",
      front: "MC 2020-05: 5% GAD Budget & HGDG Attribution",
      back: "• ≥5% of agency total budget (MOOE/CO/PS); checked at agency level (NEP for agencies, COB for GOCCs).\n• Direct GAD activities do NOT need HGDG.\n• Major programs use HGDG (must score ≥ 4.0 to be eligible): (HGDG Score / Total) × 100% × Program Budget."
    },
    {
      topic: "mod8-dev-laws",
      front: "Key PH Gender Laws (RA 6725 to RA 9262)",
      back: "• RA 6725: Bans sex discrimination in employment\n• RA 6949: March 8 National Women's Day\n• RA 7192: WID & Nation Building Act\n• RA 7610: Child Abuse/Exploitation protection\n• RA 7882: Women in Micro/Cottage Businesses\n• RA 7877: Anti-Sexual Harassment (Feb 14, 1995)\n• RA 8353 / 8505: Anti-Rape (1997) & Rape Crisis Centers (1998)\n• RA 9208 / 9262: Anti-Trafficking (2003) & Anti-VAWC (2004)"
    },
    {
      topic: "mod8-dev-laws",
      front: "RA 9710 (MCW) Salient Features & RA 11210",
      back: "• RA 9710: 50-50 3rd-level govt / ≥40% planning; 2 mos paid gynecological surgery leave (≥6 mos service in last 12 mos); military/police equality; bans expelling pregnant unmarried students/faculty; non-derogatory media; equal land titling.\n• RA 11210: 105-Day Expanded Maternity Leave (+30 days unpaid option; +15 days paid for female solo parents)."
    }
  ],

  reviewer: [
    {
      topic: "mod1-legal",
      title: "Mod. 1: Legal Basis & Paradigm Shifts (WID → WAD → GAD)",
      bullets: [
        "<strong>CMO No. 01, s. 2015:</strong> CHED GAD Policies &amp; Guidelines for HEIs. 5 Procedures: <em>GFPS</em> (GAD Focal Point System), <em>GPB</em> (≥5% budget), <em>GAD Resource Center</em> (NCRFW → PCW), <em>GRCP</em> (Curricular Programs), <em>GRRP</em> (Research Programs).",
        "<strong>International Mandates:</strong> <em>UN-CEDAW</em> (adopted 1979, PH signed 1980, ratified 1981; International Bill of Rights for Women; 30 articles; Art. 1 bans sex discrimination regardless of marital status) &amp; <em>BPFA</em> (Sept 1995, 4th UN World Conference on Women).",
        "<strong>Constitutional &amp; Statutory Mandates:</strong> <em>1987 Constitution</em> Art. II Sec. 14 (equality before the law) &amp; Art. XIV Sec. 4 (CHED supervision); <em>RA 7192</em> (1992); <em>RA 9710</em> Magna Carta of Women (Sept 2009; March 2010 guidelines mandating CHED).",
        "<strong>Paradigm Shift:</strong> <em>WID</em> (1970s–80s integration/welfare, PD 633 NCRFW 1975) → <em>WAD</em> (late 1980s economic contribution, EO 348 PDPW 1989–92, created 'double burden') → <em>GAD</em> (1990s–present structural power &amp; mainstreaming, RA 7192, EO 273 PPGD 1995–2025, RA 9710)."
      ]
    },
    {
      topic: "mod2-concepts",
      title: "Mod. 2: Basic Gender Concepts & Socialization",
      bullets: [
        "<strong>Sex (Biological):</strong> XY/XX chromosomes, Androgen (testosterone) vs. Estrogen (progesterone), Penis/Testes vs. Vagina/Ovary; maleness &amp; femaleness.",
        "<strong>Gender (Socially Learned):</strong> Expectations associated with the two sexes; masculinity (aggressiveness, arrogance, strength) &amp; femininity (submissiveness, modesty, nurturance).",
        "<strong>Socialization:</strong> Shaped by <em>Family, School, Church, Media, State</em>. 3 Aspects: hierarchy position, prescribed behaviors, proper relationship between roles. Gender roles are <strong>learned, not inborn—so they can change</strong>; once internalized they are reinforced, maintained, and sanctioned.",
        "<strong>Public/Private Divide &amp; Bias:</strong> Childbearing is biological, childrearing/housekeeping need not be female-only. Traditional roles deny women work/achievement/power and deny men nurturant/emotive life. <strong>6 Manifestations of Gender Bias:</strong> Marginalization, Subordination, Multiple burden, Gender stereotyping, Violence against women/person, Effects on Personhood."
      ]
    },
    {
      topic: "mod3-sogie",
      title: "Mod. 3: SOGIE (Sexual Orientation, Gender Identity & Expression)",
      bullets: [
        "<strong>Sexual Orientation (YAFS5):</strong> Physical, romantic, emotional, aesthetic attraction. <strong>3 Dimensions:</strong> Sexual attraction, Sexual behavior, Self-identification.",
        "<strong>Orientation Terms:</strong> <em>Lesbian</em> (women → women), <em>Gay</em> (men → men), <em>Bisexual</em> (both men &amp; women), <em>Asexual</em> (little/no sexual desire; may desire nonsexual romance), <em>Pansexual</em> (open to all orientations &amp; gender identities).",
        "<strong>Gender Identity:</strong> Internal sense of being man, woman, neither, both, or other. <em>Transwoman</em> = assigned male at birth; <em>Transman</em> = assigned female at birth; <em>Cisgender/Cis</em> = identifies with sex assigned at birth.",
        "<strong>Other Terms:</strong> <em>Gender non-binary</em> (identities outside male/female binary), <em>Gender non-conforming</em> (expression outside norms), <em>Gender queer</em> (identity outside birth-sex norms), <em>Gender fluid</em> (identity varies over time)."
      ]
    },
    {
      topic: "mod4-sexuality",
      title: "Mod. 4: Human Sexuality & The 5 Circles of Sexuality",
      bullets: [
        "<strong>Negative Notions &amp; Genderbread Person:</strong> 'Sex is Earthly, Sin, Dirty, Trouble.' Genderbread Person: Identity (who you think you are), Expression (how you show it), Biological Sex ('equipment under the hood'), Attraction (who you're into).",
        "<strong>WHO Definition &amp; Adolescence:</strong> Influenced by biological, psychological, social, economic, political, cultural, legal, historical, religious/spiritual factors (not all dimensions need be experienced). <em>Adolescence</em> = most critical stage where values become fixed.",
        "<strong>5 Circles of Sexuality:</strong> (1) <em>Sensuality</em> (body image &amp; pleasure), (2) <em>Sexual Intimacy</em> (sharing, caring, loving, emotional risk-taking, vulnerability), (3) <em>Sexual Identity</em> (puberty same-gender play/crushes normal; <strong>Transgender is an identity, not a sexual orientation</strong>), (4) <em>Reproduction &amp; Sexual Health</em>, (5) <em>Sexualization</em> ('shadowy' side: flirting, seduction, harassment, rape, incest)."
      ]
    },
    {
      topic: "mod5-theories",
      title: "Mod. 5: Gender Theories (Interactionism, Functionalism, Conflict)",
      bullets: [
        "<strong>Foundations:</strong> Theory (explains how facts relate); <em>Macro-level</em> (large-scale groups) vs. <em>Micro-level</em> (individuals/small groups); <em>Paradigms</em> (theoretical frameworks).",
        "<strong>Symbolic-Interactionism (Micro):</strong> Symbols, language, self as changing symbol. Proponents: <em>Mead</em> (social construction of reality), <em>Blumer</em> (coined term), <em>Goffman</em> (Dramaturgy), <em>Constructivism</em>. Issues: stereotypes/labeling, gendered spaces, self-concept crisis.",
        "<strong>Structural-Functionalism (Macro):</strong> Interrelated parts (family, govt, school, church, market, media, civil society, health). Proponents: <em>Spencer, Durkheim, Radcliffe-Brown, Parsons</em> (equilibrium), <em>Merton</em> (manifest/latent functions, dysfunctions). Issues: family/education dysfunctions, gendered division of labor, institutionalized inequalities.",
        "<strong>Conflict Theory (Macro):</strong> Competition for limited resources. Proponents: <em>Marx, Gumplowicz, Weber</em> (power/mobility/legitimacy), <em>Simmel</em> (conflict can integrate/stabilize), <em>Frankfurt School</em> (Critical Theory). Issues: gender pay gap, division of labor, GBV, reproductive rights, political representation."
      ]
    },
    {
      topic: "ga-basics",
      title: "Mod. 6A: Gender Analysis — Definition & Purpose",
      bullets: [
        "<strong>Equation:</strong> Data &amp; Information + Analysis + Gender Perspective = Gender Analysis.",
        "<strong>Analysis:</strong> Examination and interpretation of data; tool for documenting and understanding.",
        "<strong>Gender Analysis:</strong> A tool for achieving gender equality. Investigates key questions at the <em>beginning</em> of a planning process to identify gaps between women, men, girls, and boys, understand why they persist, and choose actions to reduce them.",
        "<strong>6 Disaggregation Questions:</strong> WHO DOES WHAT • WHO HAS WHAT • WHO DECIDES • HOW • WHO GAINS • WHO LOSES.",
        "<strong>Specific Reasons:</strong> Avoid assumptions; understand cultural/social/political/economic/environmental structures; target needs accurately; promote participation &amp; ownership; make gender mainstreaming possible; ensure equitable benefit; catch negative unintended consequences; revise policies/programmes; build data making the case for gender equality."
      ]
    },
    {
      topic: "ga-levels",
      title: "Mod. 6B: Levels, Planning Flow & Situational Analysis",
      bullets: [
        "<strong>Household &amp; Community Level:</strong> Gender gaps, Gender Analysis Matrix (GAM), 24-Hour Activity Profile.",
        "<strong>Project or Program Level:</strong> Harmonized GAD Guidelines (HGDG).",
        "<strong>Organization or Institution Level:</strong> PCW's Gender Mainstreaming Evaluation Framework (GMEF), Gender-responsive LGUs (GeRL Ka Ba Self Assessment).",
        "<strong>Planning Flow (Cycle):</strong> Situation Analysis (ID issues &amp; causes) → Development &amp; Implementation of Strategy (address issues, create opportunities) → GAD Goals &amp; Targets (monitor results &amp; assess interventions) → back to Situation Analysis.",
        "<strong>4 Steps of Situational Analysis:</strong> (1) Surface differential situation, (2) Identify differential roles &amp; responsibilities, (3) Analyze differential access to resources, (4) Analyze differential impact of programs/interventions.",
        "<strong>Maternal Health / FP Case Highlights:</strong> Lack of sex-disaggregated data (70% public, 28% private couple data only); men as <em>enablers</em> for hospital delivery; 3 factors in maternal deaths: <em>distance to health facilities, wait &amp; see attitude, late referrals</em>."
      ]
    },
    {
      topic: "ga-questions",
      title: "Mod. 6C: Guiding Questions — Roles, Resources & Power",
      bullets: [
        "<strong>4 Guiding Domains:</strong> Roles &amp; Responsibilities • Participation &amp; Power • Resources • Capacities &amp; Vulnerabilities.",
        "<strong>Core Questions (Absolute Minimum):</strong> Differences in situations/needs? Why? Who does what/where/when? Who owns &amp; controls resources? Who makes decisions? What can be changed &amp; how?",
        "<strong>Access vs. Control:</strong> <em>Access</em> = ability to use a resource. <em>Control</em> = ability to make decisions about who uses and benefits from it.",
        "<strong>Sample Matrices:</strong> Roles (Activity | When | Where | How | Result); Resources (Resource/Asset | Who has access | Who controls | Who benefits | How do they benefit); Capacities &amp; Vulnerabilities (Women | Men | Girls | Boys).",
        "<strong>Participation &amp; Power:</strong> Household &amp; community decision-making, influence over common resources, public domain involvement, formal/informal organizations, whose voices are heard."
      ]
    },
    {
      topic: "ga-tools",
      title: "Mod. 6D: Capacities, Process & 24-Hour Activity Profile",
      bullets: [
        "<strong>Capacities:</strong> Knowledge, skills, strengths, obstacles to using them, under-utilisation.",
        "<strong>Vulnerabilities &amp; Coping Mechanisms:</strong> (1) Dietary changes (cheaper/less preferred food), (2) Food-seeking (wild foods), (3) Reducing household members (sending members away), (4) Rationing (limiting/reducing/skipping meals).",
        "<strong>Doing a Gender Analysis:</strong> Participation (all stakeholders, removing obstacles) • Tools &amp; Methods (desk review, interviews, group discussions; age/sex-disaggregated quant + qual data; safety; diverse team; intangible issues like discrimination/oppression/rights) • Analysis (validation by representative &amp; gender-aware reviewers).",
        "<strong>24-Hour Activity Profile (4 Categories):</strong> <em>Productive</em> (goods/services, cash value), <em>Reproductive</em> (household care, values/traditions, crucial yet devalued), <em>Community work</em> (social events, groups, volunteer time, decision-making venue), <em>Leisure</em> (time for oneself, recreation, physical/mental/spiritual recharge).",
        "<strong>Workshop Columns:</strong> Activities | Time | Time Spent | Gender Roles."
      ]
    },
    {
      topic: "other-core",
      title: "Mod. 7A: Sensitivity, Mainstreaming, RBA & Social Protection",
      bullets: [
        "<strong>Gender Sensitivity (UNIFEM, 2007):</strong> Skills, knowledge, and attitudes to acknowledge &amp; make gender differences/inequalities visible. Spectrum: <em>gender negative → gender transformative</em>. Mental framework questioning assumptions; does <em>not</em> necessarily imply long-term transformation of unequal gender relations.",
        "<strong>Gender Mainstreaming:</strong> Strategy integrating women's &amp; men's concerns/experiences into design, implementation, monitoring, and evaluation across all political, economic, and societal spheres; assesses implications of any planned action (legislation, policies, programs) at all levels.",
        "<strong>Rights-Based Approach (RBA):</strong> Recognizes every human being as a person and rights-holder; secures freedom, well-being, and dignity within human rights standards, principles, duties, and obligations.",
        "<strong>Social Protection:</strong> Reduces poverty &amp; vulnerability to risks, enhances social status/rights of women (esp. marginalized), protects livelihoods &amp; income. <strong>4 Components:</strong> Labor market programs, Social insurance, Social welfare, Social safety nets."
      ]
    },
    {
      topic: "other-gad",
      title: "Mod. 7B: Gender Equality, Women Empowerment & GAD",
      bullets: [
        "<strong>Gender Equality:</strong> Equal conditions to realize full human potential and contribute to/benefit from development; State recognizes all human beings are free and equal in dignity and rewards.",
        "<strong>Substantive Equality (Magna Carta of Women):</strong> Full &amp; equal enjoyment of rights and freedom encompassing <em>de jure</em> (in law), <em>de facto</em> (in practice), and <em>equality in outcomes</em>.",
        "<strong>Women Empowerment:</strong> Opportunities, services, and human rights giving women equal access to ownership, management, and control of production, material, and informational resources. Women mobilize to overcome discrimination and act as <em>agents of development</em> (not just beneficiaries).",
        "<strong>Gender and Development (GAD):</strong> Participatory, empowering, equitable, sustainable, free from violence, respectful of human rights, supportive of self-determination &amp; human potential.",
        "<strong>5 Aims of GAD:</strong> (1) Gender equality as fundamental value in development choices, (2) Transform social/economic/political structures, (3) Question validity of ascribed gender roles, (4) Women as active agents not passive recipients, (5) Women organizing &amp; participating in political processes to strengthen legal rights."
      ]
    },
    {
      topic: "mod8-dev-laws",
      title: "Mod. 8: Development Policies, MDGs/SDGs, GAD Budget & PH Laws",
      bullets: [
        "<strong>Gender as a Development Issue:</strong> Half the population is female; special needs from sex roles; <em>Gender Issue</em> (unequal burden of work &amp; resource distribution) vs. <em>Gender Concern</em>.",
        "<strong>UN Milestones &amp; Goals:</strong> 1948 UDHR Art. 2; 1992 UNCED; 1993 Human Rights; 1994 Cairo ICPD (sustainable dev paradigm shift); 1995 WSSD (feminization of poverty). <em>8 MDGs</em> (2000–2015, MDG #3) → <em>17 SDGs</em> (Rio 2012, adopted 2015–2030, 'Leave No One Behind', SDG #5).",
        "<strong>MC 2020-05 &amp; 5% GAD Budget:</strong> ≥5% (MOOE/CO/PS) at agency level (NEP for agencies, COB for GOCCs). Direct GAD activities skip HGDG; attributed programs need HGDG ≥ <strong>4.0</strong> (e.g., 16.5/20 = 82.5% × ₱50M = ₱41.25M).",
        "<strong>PH Laws:</strong> <em>RA 6725</em> (employment discrimination), <em>RA 6949</em> (March 8 National Women's Day), <em>RA 7192</em> (WID), <em>RA 7610</em> (child abuse), <em>RA 7882</em> (micro/cottage businesses), <em>RA 7877</em> (Anti-Sexual Harassment, Feb 14, 1995), <em>RA 8353</em> (Anti-Rape 1997), <em>RA 8505</em> (Rape Crisis Centers 1998), <em>RA 9208</em> (Anti-Trafficking 2003), <em>RA 9262</em> (VAWC 2004).",
        "<strong>RA 9710 (MCW) &amp; RA 11210:</strong> 50-50 3rd-level govt / ≥40% planning; 2 mos paid gynecological surgery leave (≥6 mos service in last 12 mos); military/police equality; bans expelling pregnant unmarried students/faculty; equal land titling. <em>RA 11210:</em> 105 days paid maternity leave (+30 days unpaid option; +15 days paid for female solo parents)."
      ]
    }
  ],

  glossaryCategories: [
    { id: "laws", label: "Laws & Mandates" },
    { id: "theorists", label: "Theorists & Paradigms" },
    { id: "concepts", label: "Concepts, SOGIE & Sexuality" },
    { id: "tools", label: "Tools & Approaches" }
  ],

  glossary: [
    // ==================== LAWS & MANDATES ====================
    {
      term: "CMO No. 01, Series of 2015",
      def: "CHED issuance establishing Policies and Guidelines on Gender and Development (GAD) in CHED and Higher Education Institutions (HEIs), covering GFPS, GPB (≥5%), GAD Resource Centers, GRCP, and GRRP.",
      category: "laws",
      module: "Mod 1"
    },
    {
      term: "UN-CEDAW (1979)",
      def: "Convention on the Elimination of All Forms of Discrimination Against Women — known as the 'International Bill of Rights for Women' (preamble + 30 articles). Adopted 1979; Philippines signed July 15, 1980, ratified Aug 5, 1981, entered into force Sept 3, 1981. Article 1 bans sex-based discrimination regardless of marital status.",
      category: "laws",
      module: "Mod 1"
    },
    {
      term: "Beijing Platform for Action / BPFA (Sept 1995)",
      def: "Agenda for women's empowerment resulting from the Fourth UN World Conference on Women, aimed at removing obstacles to women's full participation in public and private decision-making.",
      category: "laws",
      module: "Mod 1"
    },
    {
      term: "1987 Constitution — Article II, Section 14",
      def: "Declares that the State recognizes the role of women in nation-building and shall ensure the fundamental equality before the law of women and men.",
      category: "laws",
      module: "Mod 1"
    },
    {
      term: "1987 Constitution — Article XIV, Section 4",
      def: "Establishes the State's power to exercise reasonable supervision and regulation of all educational institutions — the constitutional basis for CHED's GAD mainstreaming mandate.",
      category: "laws",
      module: "Mod 1"
    },
    {
      term: "Presidential Decree (PD) No. 633 (1975)",
      def: "Created the National Commission on the Role of Filipino Women (NCRFW, now the Philippine Commission on Women / PCW) to oversee women's integration under the WID era.",
      category: "laws",
      module: "Mod 1"
    },
    {
      term: "Executive Order (EO) No. 348 (1989)",
      def: "Approved the Philippine Development Plan for Women (PDPW) 1989–1992, a roadmap addressing women's economic and social contributions during the WAD era.",
      category: "laws",
      module: "Mod 1"
    },
    {
      term: "Executive Order (EO) No. 273 (1995)",
      def: "Adopted the Philippine Plan for Gender-Responsive Development (PPGD) 1995–2025, directing all national/local government agencies and GOCCs to incorporate GAD into annual, medium/long-term, and investment plans.",
      category: "laws",
      module: "Mod 1 & 8"
    },
    {
      term: "Memorandum Circular (MC) 2020-05",
      def: "Guidelines for FY 2021 GAD Plans and Budgets (GPBs): requires at least 5% GAD budget (from MOOE, CO, and/or PS) at the agency level based on NEP (or COB for GOCCs), and sets HGDG attribution rules (minimum score 4.0).",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "RA 6725 — Prohibition on Discrimination Against Women",
      def: "Prohibits discrimination in terms and conditions of employment (promotion, training opportunities, and benefits) solely on the basis of sex.",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "RA 6949 — National Women's Day",
      def: "Declares March 8 of every year as National Women's Day, a special working holiday for government agencies, GOCCs, LGUs, and the private sector.",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "RA 7192 (1992) — Women in Development and Nation-Building Act",
      def: "Promotes integration of women as full and equal partners of men in development, directs agencies to revise regulations to remove gender bias, and bridged the shift to GAD.",
      category: "laws",
      module: "Mod 1 & 8"
    },
    {
      term: "RA 7610 — Special Protection of Children Act",
      def: "Provides stronger deterrence and special protection of children against child abuse, exploitation, and discrimination.",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "RA 7882 — Assistance to Women in Micro & Cottage Businesses",
      def: "Provides assistance to Filipino women in owning, operating, and managing micro and cottage business enterprises.",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "RA 7877 (Feb 14, 1995) — Anti-Sexual Harassment Act of 1995",
      def: "Criminalizes sexual favors demanded as a condition in employment, education, or training environments, or whose refusal diminishes opportunities.",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "RA 8353 (1997) — The Anti-Rape Law of 1997",
      def: "Punishes carnal knowledge through force, threat, intimidation, fraudulent machination, or grave abuse of authority (punishable up to reclusion perpetua or life imprisonment).",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "RA 8505 (1998) — Rape Victim Assistance and Protection Act",
      def: "Mandates government agencies and NGOs to establish and operate a rape crisis center in every province and city to assist victims in recovery and litigation.",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "RA 9208 (2003) — Anti-Trafficking in Persons Act",
      def: "Institutes policies, support mechanisms, and penalties to eliminate trafficking in persons, especially women and children.",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "RA 9262 (2004) — Anti-VAWC Act",
      def: "Anti-Violence Against Women and Their Children Act of 2004 — protects women and their children from physical, sexual, psychological, and economic abuse.",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "RA 9710 (Sept 2009) — Magna Carta of Women (MCW)",
      def: "Comprehensive women's human rights law translating CEDAW locally. Establishes substantive equality (de jure, de facto, outcomes), 5% GAD budget, 50-50 3rd-level govt balance, ≥40% planning participation, 2-month paid gynecological surgery leave (≥6 mos service in last 12 mos), military/police equality, ban on expelling pregnant unmarried students/faculty, non-derogatory media portrayal, and equal land titling.",
      category: "laws",
      module: "Mod 1, 7 & 8"
    },
    {
      term: "RA 11210 — 105-Day Expanded Maternity Leave Law",
      def: "Extends paid maternity leave from 60 days (78 for C-section) to 105 days, with an option for 30 extra days unpaid leave, plus an extra 15 days paid leave for female solo parents.",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "1948 UDHR (Article 2)",
      def: "Universal Declaration of Human Rights — proclaims everyone is entitled to all rights and freedoms without distinction of race, colour, sex, etc.",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "1992 UNCED (Earth Summit)",
      def: "United Nations Conference on Environment and Development — links environmental sustainability, poverty eradication, and gender equality.",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "1993 UN Human Rights Conference",
      def: "Affirmed that women's rights are human rights in both private and public domains.",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "1994 ICPD (Cairo, Egypt)",
      def: "International Conference on Population and Development — paradigm shift placing population inside sustainable development (not just family planning) and empowering women over reproductive decisions.",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "1995 WSSD (World Summit on Social Development)",
      def: "Recognized poverty is also gender inequity and emphasized women's economic and political empowerment to counter the feminization of poverty.",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "UN World Population Conferences (1954–1994)",
      def: "Evolution of global population focus: 1954 Rome (pop growth), 1965 Belgrade (fertility policy), 1974 (World Population Plan of Action), 1984 Mexico City (socio-economic impact), 1994 Cairo ICPD (sustainable development).",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "MDGs (2000–2015)",
      def: "8 Millennium Development Goals adopted by 191 states in Sept 2000 (target 2015) to end human poverty; MDG #3 = Promote gender equality and empower women.",
      category: "laws",
      module: "Mod 8"
    },
    {
      term: "SDGs (2015–2030)",
      def: "17 Sustainable Development Goals ('Global Goals', born Rio 2012, adopted 2015, target 2030) anchored on 'Leave No One Behind'; SDG #5 = Gender Equality.",
      category: "laws",
      module: "Mod 8"
    },

    // ==================== THEORISTS & PARADIGMS ====================
    {
      term: "Theory & Paradigms",
      def: "Theory = a general statement explaining how facts relate and work together. Paradigms = philosophical and theoretical frameworks used in a discipline to formulate theories and experiments.",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "Macro-level vs. Micro-level",
      def: "Macro-level = analyzes large-scale social issues and large groups (Structural-Functionalism, Conflict Theory). Micro-level = analyzes specific interactions between individuals or small groups (Symbolic-Interactionism).",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "WID — Women in Development (1970s–1980s)",
      def: "Early paradigm focused on integrating women into existing economies via welfare, health, and education without changing underlying social structures (marked by PD 633 creating NCRFW in 1975).",
      category: "theorists",
      module: "Mod 1"
    },
    {
      term: "WAD — Women and Development (Late 1980s)",
      def: "Recognized women were already active economic actors whose domestic/informal labor was undervalued (marked by EO 348 / PDPW 1989–1992). Women-only projects often created a 'double burden.'",
      category: "theorists",
      module: "Mod 1"
    },
    {
      term: "GAD Paradigm (1990s–Present)",
      def: "Shifted from 'women' alone to gender relations and unequal power dynamics, using gender mainstreaming across all laws, budgets, and programs (RA 7192, EO 273, RA 9710).",
      category: "theorists",
      module: "Mod 1"
    },
    {
      term: "Pre-WID / WID / GAD Policy Matrix",
      def: "Historical progression of international agency policies: 1940s–60s Pre-WID Welfare → 1970s WID Equity & Anti-Poverty → 1980s–90s WID Efficiency → 1990s GAD Efficiency, Equity, and Anti-Poverty.",
      category: "theorists",
      module: "Mod 8"
    },
    {
      term: "Symbolic-Interactionism (Micro-Level)",
      def: "Focuses on individual relationships and exchange of meaning via language and symbols; views the 'self' as a changing symbol; explains gender stereotypes/labeling, gendered spaces, and identity crisis.",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "George Herbert Mead",
      def: "Proponent of Symbolic-Interactionism — known for the social construction of reality through human interaction.",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "Herbert Blumer",
      def: "Proponent of Symbolic-Interactionism — coined the term 'symbolic-interactionism.'",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "Erving Goffman",
      def: "Proponent of Symbolic-Interactionism — developed Dramaturgy (viewing social interaction like theatrical performance).",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "Constructivism",
      def: "Extension of Symbolic-Interactionism proposing that reality is cognitively constructed by humans, and lasting social constructs are those with widely agreed-upon meanings.",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "Structural-Functionalism (Macro-Level)",
      def: "Views society as a structure of interrelated institutions (family, govt, school, church, market, mass media, civil society, health) working together to meet needs and maintain stability.",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "Herbert Spencer",
      def: "Proponent of Structural-Functionalism — focused on Social Institutions.",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "Emile Durkheim",
      def: "Proponent of Structural-Functionalism — explained how social institutions work together to maintain social stability.",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "Alfred Radcliffe-Brown",
      def: "Proponent of Structural-Functionalism — emphasized the concept of social 'function.'",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "Talcott Parsons",
      def: "Proponent of Structural-Functionalism — focused on social equilibrium and distinguishing 'normal' vs. 'pathological' states.",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "Robert Merton",
      def: "Proponent of Structural-Functionalism — distinguished manifest (intended) functions, latent (unintended) functions, and dysfunctions.",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "Conflict Theory (Macro-Level)",
      def: "Views society as social classes competing for limited social, material, and political resources; explains gender pay gap, division of labor, gender-based violence, reproductive rights, and political representation.",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "Karl Marx",
      def: "Proponent of Conflict Theory — focused on social conflict and class/economic exploitation.",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "Ludwig Gumplowicz",
      def: "Proponent of Conflict Theory — argued that war and conquest are the basis of civilization.",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "Max Weber",
      def: "Proponent of Conflict Theory — added that inequalities in political power, social structure, social mobility, and perceived legitimacy of power also drive conflict.",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "Georg Simmel",
      def: "Proponent of Conflict Theory — argued that conflict can actually help integrate and stabilize society.",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "Frankfurt School (Critical Theory)",
      def: "Conflict Theory thinkers who developed Critical Theory to diagnose structural inequality, identify change agents, and set practical goals for social transformation.",
      category: "theorists",
      module: "Mod 5"
    },
    {
      term: "PH Administrations GAD Thrusts",
      def: "Marcos (1975–86): organizing women & eliminating discriminatory laws → Aquino (1986–92): advocacy & dev planning → Ramos (1992–98): enabling mechanisms & budgeting → Estrada (1998–2000): tooling/institutional mechanisms → Arroyo (2000+): more tools & M&E.",
      category: "theorists",
      module: "Mod 8"
    },

    // ==================== CONCEPTS, SOGIE & SEXUALITY ====================
    {
      term: "Sex vs. Gender",
      def: "Sex = biological attributes (XY/XX chromosomes, Androgen vs. Estrogen, Penis/Testes vs. Vagina/Ovary; maleness/femaleness). Gender = socially learned behavior and expectations (masculinity/femininity).",
      category: "concepts",
      module: "Mod 2"
    },
    {
      term: "Traditional Femininity vs. Masculinity Traits",
      def: "Traditional female traits: submissiveness, modesty, nurturance. Traditional male traits: aggressiveness, arrogance, strength.",
      category: "concepts",
      module: "Mod 2"
    },
    {
      term: "Gender Role Socialization & 5 Agents",
      def: "Process of learning and internalizing culturally approved ways of thinking, feeling, and behaving. Shaped by 5 agents: Family, School, Church, Media, and State — then reinforced, maintained, and sanctioned.",
      category: "concepts",
      module: "Mod 2"
    },
    {
      term: "Public vs. Private Divide",
      def: "Confines women to home/family (with paid work treated as less-valued domestic extensions) and men to paid work/politics (whose orientation is questioned in women's fields). Childbearing is biological, childrearing/housekeeping is not.",
      category: "concepts",
      module: "Mod 2"
    },
    {
      term: "6 Manifestations of Gender Bias",
      def: "(1) Marginalization, (2) Subordination, (3) Multiple burden, (4) Gender stereotyping, (5) Violence against women/person, and (6) Effects on Personhood.",
      category: "concepts",
      module: "Mod 2"
    },
    {
      term: "Sexual Orientation & 3 Dimensions",
      def: "A person's physical, romantic, emotional, or aesthetic attraction to others (YAFS5). 3 Major Dimensions: Sexual attraction, Sexual behavior, and Self-identification.",
      category: "concepts",
      module: "Mod 3"
    },
    {
      term: "Lesbian, Gay & Bisexual",
      def: "Lesbian = women primarily attracted to women; Gay = men primarily attracted to men; Bisexual = individuals attracted to both men and women.",
      category: "concepts",
      module: "Mod 3"
    },
    {
      term: "Asexual & Pansexual",
      def: "Asexual = experiences little or no sexual desire (may still desire nonsexual romantic connection). Pansexual = open to attraction to all sexual orientations and/or gender identities.",
      category: "concepts",
      module: "Mod 3"
    },
    {
      term: "Gender Identity",
      def: "One's internal sense of being a man, woman, neither of these, both, or other genders — which may differ from the sex assigned at birth.",
      category: "concepts",
      module: "Mod 3"
    },
    {
      term: "Trans (Transwoman & Transman) vs. Cisgender",
      def: "Trans = gender identity/expression differs from cultural expectations of birth sex (Transwoman = assigned male at birth; Transman = assigned female at birth). Cisgender/Cis = non-trans; identifies exclusively with birth sex.",
      category: "concepts",
      module: "Mod 3"
    },
    {
      term: "Gender Non-Binary vs. Gender Non-Conforming",
      def: "Gender non-binary = spectrum of gender identities outside the exclusive male/female binary. Gender non-conforming = gender EXPRESSION that does not conform to societal expectations/norms.",
      category: "concepts",
      module: "Mod 3"
    },
    {
      term: "Gender Queer & Gender Fluid",
      def: "Gender queer = feels their gender identity does not fit socially constructed norms for birth sex. Gender fluid = a gender identity that varies over time.",
      category: "concepts",
      module: "Mod 3"
    },
    {
      term: "4 Negative / Double-Standard Notions on Sex",
      def: "Sex is Earthly (lower carnal nature), Sex is Sin (pleasure is wicked), Sex is Dirty (genitals/bodies unclean), and Sex is Trouble (embarrassment, family dishonor).",
      category: "concepts",
      module: "Mod 4"
    },
    {
      term: "The Genderbread Person (v4)",
      def: "Visual model mapping Brain = Gender Identity, Heart = Attraction, Outline = Gender Expression, Pelvis = Anatomical Sex (Female, Intersex, Male). Key rule: Identity ≠ Expression ≠ Sex; Gender ≠ Sexual Orientation.",
      category: "concepts",
      module: "Mod 4"
    },
    {
      term: "WHO Definition of Sexuality & Adolescence",
      def: "Encompasses sex, gender identity/role, orientation, eroticism, pleasure, intimacy, and reproduction shaped by bio-psycho-socio-cultural-legal-spiritual factors (not all dimensions need be experienced). Adolescence = most critical stage where values become fixed.",
      category: "concepts",
      module: "Mod 4"
    },
    {
      term: "Circle 1: Sensuality",
      def: "Body image, awareness and feelings about one's own and others' bodies (attraction), and experiencing physical pleasure.",
      category: "concepts",
      module: "Mod 4"
    },
    {
      term: "Circle 2: Sexual Intimacy",
      def: "Ability to be emotionally close to another person and accept closeness in return — involving sharing, caring, loving, emotional risk-taking, and vulnerability.",
      category: "concepts",
      module: "Mod 4"
    },
    {
      term: "Circle 3: Sexual Identity",
      def: "Understanding of who one is sexually. Same-gender play/crushes around puberty are normal and not necessarily related to orientation. Note: Transgender is an identity, NOT a sexual orientation.",
      category: "concepts",
      module: "Mod 4"
    },
    {
      term: "Circle 4: Reproduction & Sexual Health",
      def: "Capacity to reproduce, factual anatomical information, and behaviors/attitudes that make sexual relationships healthy and enjoyable.",
      category: "concepts",
      module: "Mod 4"
    },
    {
      term: "Circle 5: Sexualization",
      def: "The 'shadowy' side of sexuality — behaving sexually to influence, manipulate, or control others (spanning flirting and seduction to sexual harassment, rape, and incest).",
      category: "concepts",
      module: "Mod 4"
    },
    {
      term: "Alexander Lowen Quote",
      def: "'Sexuality is not a leisure or part-time activity. It is a way of being.' (Module 4, Page 28).",
      category: "concepts",
      module: "Mod 4"
    },

    // ==================== TOOLS & APPROACHES ====================
    {
      term: "Gender Analysis",
      def: "Data & Information + Analysis + Gender Perspective = Gender Analysis. A tool for achieving gender equality conducted at the start of planning to uncover gaps between women, men, girls, and boys.",
      category: "tools",
      module: "Mod 6"
    },
    {
      term: "GFPS, GPB, GRC, GRCP & GRRP (CMO 01)",
      def: "5 CHED GAD procedures: GFPS = GAD Focal Point System; GPB = GAD Plan & Budget (≥5%); GRC = GAD Resource Center (started under NCRFW); GRCP = Gender-Responsive Curricular Programs; GRRP = Gender-Responsive Research Programs.",
      category: "tools",
      module: "Mod 1"
    },
    {
      term: "GAM (Gender Analysis Matrix)",
      def: "Household and community level gender analysis tool used alongside gender gaps and the 24-hour activity profile.",
      category: "tools",
      module: "Mod 6"
    },
    {
      term: "HGDG (Harmonized GAD Guidelines)",
      def: "Project/program level gender analysis tool; also used under MC 2020-05 to attribute major program budgets to GAD (programs scoring below 4.0 are ineligible).",
      category: "tools",
      module: "Mod 6 & 8"
    },
    {
      term: "GMEF & GeRL Ka Ba Self Assessment",
      def: "Organization/institution level gender analysis tools: PCW's Gender Mainstreaming Evaluation Framework (GMEF) and Gender-responsive LGUs (GeRL Ka Ba) Self Assessment.",
      category: "tools",
      module: "Mod 6"
    },
    {
      term: "24-Hour Activity Profile",
      def: "Household/community tool tracking daily time use across 4 categories: Productive, Reproductive, Community work, and Leisure (workshop columns: Activities, Time, Time Spent, Gender Roles).",
      category: "tools",
      module: "Mod 6"
    },
    {
      term: "Productive vs. Reproductive Roles",
      def: "Productive = goods/services for consumption/trade usually with cash value (wage work, cash crops, construction, fishing). Reproductive = household/family care, values & traditions — crucial to survival yet often devalued.",
      category: "tools",
      module: "Mod 6"
    },
    {
      term: "Access vs. Control",
      def: "Access = ability to USE a resource. Control = ability to MAKE DECISIONS about who uses and benefits from the resource.",
      category: "tools",
      module: "Mod 6"
    },
    {
      term: "4 Guiding Domains & Situational Analysis",
      def: "4 Domains: Roles & Responsibilities, Participation & Power, Resources, Capacities & Vulnerabilities. 4 Situational Steps: (1) Differential situation → (2) Roles → (3) Access to resources → (4) Impact.",
      category: "tools",
      module: "Mod 6"
    },
    {
      term: "4 Hunger Coping Mechanisms",
      def: "(1) Dietary changes (less preferred/cheaper food), (2) Food-seeking (collecting wild foods), (3) Reducing household members (sending members away), and (4) Rationing (limiting/skipping meals).",
      category: "tools",
      module: "Mod 6"
    },
    {
      term: "Gender Issue vs. Gender Concern",
      def: "Gender Issue = arises from gender roles with unequal work burden and unequal resource distribution (central to development). Gender Concern = concerns on women not necessarily entailing development program problems.",
      category: "tools",
      module: "Mod 8"
    },
    {
      term: "PGN vs. SGN",
      def: "PGN = Practical Gender Needs (immediate daily survival/living needs). SGN = Strategic Gender Needs (long-term transformation of unequal gender roles and power).",
      category: "tools",
      module: "Mod 8"
    },
    {
      term: "Gender Sensitivity (UNIFEM, 2007)",
      def: "Skills, knowledge, and attitudes to acknowledge and make gender differences/inequalities visible (spectrum: gender negative → gender transformative). Mental framework questioning assumptions; does not necessarily transform unequal relations long-term.",
      category: "tools",
      module: "Mod 7"
    },
    {
      term: "Gender Mainstreaming",
      def: "Strategy integrating women's and men's concerns/experiences into design, implementation, monitoring, and evaluation across all spheres; assesses implications of any planned action at all levels.",
      category: "tools",
      module: "Mod 7"
    },
    {
      term: "Rights-Based Approach (RBA)",
      def: "Recognizes every human being both as a person and as a rights-holder, securing freedom, well-being, and dignity within human rights standards, duties, and obligations.",
      category: "tools",
      module: "Mod 7"
    },
    {
      term: "Social Protection (4 Components)",
      def: "Policies/programs reducing poverty & vulnerability and enhancing women's status/rights via 4 components: (1) Labor market programs, (2) Social insurance, (3) Social welfare, (4) Social safety nets.",
      category: "tools",
      module: "Mod 7"
    },
    {
      term: "Gender Equality & Substantive Equality",
      def: "Gender Equality = equal conditions to realize full human potential; all humans free & equal in dignity and rewards. Substantive Equality (MCW) = de jure (law) + de facto (practice) + equality in outcomes.",
      category: "tools",
      module: "Mod 7"
    },
    {
      term: "Women Empowerment",
      def: "Provision of opportunities, services, and rights for equal ownership, management, and control of resources; women mobilize to overcome discrimination and act as active AGENTS of development, not passive beneficiaries.",
      category: "tools",
      module: "Mod 7"
    },
    {
      term: "Gender and Development (GAD) — Aims",
      def: "Participatory, empowering, equitable, sustainable, violence-free, rights-respecting development. 5 Aims: equality as core value, transform structures, question ascribed gender roles, women as active agents, political organizing for legal rights.",
      category: "tools",
      module: "Mod 7"
    }
  ]
};
