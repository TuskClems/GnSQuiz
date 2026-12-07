// Gender and Society (GnS) — Complete Quiz Bank, Flashcards & Study Reviewer
// Sources: 6-Approaches-GenderAnalysis.pptx & 7-Approaches-Others.pptx

const GNS_DATA = {
  meta: {
    title: "Gender & Society (GnS) Reviewer",
    subtitle: "Gender Analysis & Other Gender-Related Approaches",
    sources: [
      "6-Approaches-GenderAnalysis.pptx",
      "7-Approaches-Others.pptx"
    ]
  },

  topics: [
    { id: "ga-basics", name: "Gender Analysis Basics", short: "GA Basics", deck: "Deck 6" },
    { id: "ga-levels", name: "Levels, Flow & Situational Analysis", short: "Levels & Flow", deck: "Deck 6" },
    { id: "ga-questions", name: "Roles, Resources & Power", short: "Roles & Power", deck: "Deck 6" },
    { id: "ga-tools", name: "Capacities, Process & 24-Hr Profile", short: "24-Hr & Process", deck: "Deck 6" },
    { id: "other-core", name: "Sensitivity, Mainstreaming, RBA & Social Protection", short: "Sensitivity & RBA", deck: "Deck 7" },
    { id: "other-gad", name: "Equality, Empowerment & GAD", short: "Equality & GAD", deck: "Deck 7" }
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
    }
  ],

  reviewer: [
    {
      topic: "ga-basics",
      title: "1. Gender Analysis: Definition & Purpose (Deck 6)",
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
      title: "2. Levels, Planning Flow & Situational Analysis (Deck 6)",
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
      title: "3. Guiding Questions: Roles, Resources & Power (Deck 6)",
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
      title: "4. Capacities, Process & 24-Hour Activity Profile (Deck 6)",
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
      title: "5. Sensitivity, Mainstreaming, RBA & Social Protection (Deck 7)",
      bullets: [
        "<strong>Gender Sensitivity (UNIFEM, 2007):</strong> Skills, knowledge, and attitudes to acknowledge &amp; make gender differences/inequalities visible. Spectrum: <em>gender negative → gender transformative</em>. Mental framework questioning assumptions; does <em>not</em> necessarily imply long-term transformation of unequal gender relations.",
        "<strong>Gender Mainstreaming:</strong> Strategy integrating women's &amp; men's concerns/experiences into design, implementation, monitoring, and evaluation across all political, economic, and societal spheres; assesses implications of any planned action (legislation, policies, programs) at all levels.",
        "<strong>Rights-Based Approach (RBA):</strong> Recognizes every human being as a person and rights-holder; secures freedom, well-being, and dignity within human rights standards, principles, duties, and obligations.",
        "<strong>Social Protection:</strong> Reduces poverty &amp; vulnerability to risks, enhances social status/rights of women (esp. marginalized), protects livelihoods &amp; income. <strong>4 Components:</strong> Labor market programs, Social insurance, Social welfare, Social safety nets."
      ]
    },
    {
      topic: "other-gad",
      title: "6. Gender Equality, Women Empowerment & GAD (Deck 7)",
      bullets: [
        "<strong>Gender Equality:</strong> Equal conditions to realize full human potential and contribute to/benefit from development; State recognizes all human beings are free and equal in dignity and rewards.",
        "<strong>Substantive Equality (Magna Carta of Women):</strong> Full &amp; equal enjoyment of rights and freedom encompassing <em>de jure</em> (in law), <em>de facto</em> (in practice), and <em>equality in outcomes</em>.",
        "<strong>Women Empowerment:</strong> Opportunities, services, and human rights giving women equal access to ownership, management, and control of production, material, and informational resources. Women mobilize to overcome discrimination and act as <em>agents of development</em> (not just beneficiaries).",
        "<strong>Gender and Development (GAD):</strong> Participatory, empowering, equitable, sustainable, free from violence, respectful of human rights, supportive of self-determination &amp; human potential.",
        "<strong>5 Aims of GAD:</strong> (1) Gender equality as fundamental value in development choices, (2) Transform social/economic/political structures, (3) Question validity of ascribed gender roles, (4) Women as active agents not passive recipients, (5) Women organizing &amp; participating in political processes to strengthen legal rights."
      ]
    }
  ]
};
