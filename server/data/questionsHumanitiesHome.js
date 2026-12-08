/**
 * Curated Past Questions for Humanities & Home Management
 * Subjects: Government (25), Christian Religious Studies (25), Home Management (25)
 * Total: 75 questions across JAMB UTME, WAEC WASSCE, and NECO SSCE.
 */

export const HUMANITIES_HOME_QUESTIONS = [
  // =========================================================================
  // GOVERNMENT — JAMB UTME MCQs (9)
  // =========================================================================
  {
    id: "jamb-gov-101",
    exam: "jamb",
    subject: "government",
    year: "2023",
    type: "mcq",
    topic: "Nigerian Constitutional Development",
    difficulty: "easy",
    question:
      "Which colonial constitution introduced the elective principle for the first time in Nigeria?",
    options: {
      A: "Richards Constitution of 1946",
      B: "Clifford Constitution of 1922",
      C: "Macpherson Constitution of 1951",
      D: "Lyttleton Constitution of 1954",
    },
    correctAnswer: "B",
    hint: "This constitution allowed Lagos to elect three members and Calabar one member into the Legislative Council.",
    explanation:
      "The Clifford Constitution of 1922 introduced the elective principle in Nigeria, granting four elected seats (three for Lagos and one for Calabar) in the Legislative Council, which spurred the formation of the NNDP in 1923.",
  },
  {
    id: "jamb-gov-102",
    exam: "jamb",
    subject: "government",
    year: "2022",
    type: "mcq",
    topic: "Pre-Colonial Administration",
    difficulty: "medium",
    question:
      "In the pre-colonial Old Oyo Empire, which institution had the constitutional power to compel a tyrannical Alaafin to commit suicide by presenting an empty calabash?",
    options: {
      A: "The Ogboni cult",
      B: "The Are-Ona-Kakanfo",
      C: "The Oyomesi",
      D: "The Ilari",
    },
    correctAnswer: "C",
    hint: "This was a council of seven hereditary kingmakers led by the Bashorun.",
    explanation:
      "The Oyomesi, led by the Bashorun, served as the council of kingmakers and a major check on the Alaafin's power. If the Alaafin became tyrannical, the Bashorun presented him with an empty calabash (or parrot's eggs), signifying rejection and requiring him to take his own life.",
  },
  {
    id: "jamb-gov-103",
    exam: "jamb",
    subject: "government",
    year: "2021",
    type: "mcq",
    topic: "Pre-Colonial Administration",
    difficulty: "easy",
    question:
      "Which of the following best describes the pre-colonial Igbo political system?",
    options: {
      A: "Highly centralized absolute monarchy",
      B: "Acephalous and segmentary village democracy",
      C: "Theocratic emirate system",
      D: "Constitutional monarchy with a supreme council",
    },
    correctAnswer: "B",
    hint: "Authority was dispersed among village assemblies, elders, age grades, and title holders rather than a single king.",
    explanation:
      "Pre-colonial Igbo society was largely acephalous (stateless/decentralized). Decisions were taken through direct participation at the Oha-na-eze (village assembly), guided by the Council of Elders (Ama-ala), age grades, and Ozo title holders.",
  },
  {
    id: "jamb-gov-104",
    exam: "jamb",
    subject: "government",
    year: "2024",
    type: "mcq",
    topic: "Federalism",
    difficulty: "medium",
    question:
      "Under the 1999 Constitution of the Federal Republic of Nigeria, if a state law conflicts with a valid federal law on a matter in the Concurrent Legislative List, which law prevails?",
    options: {
      A: "The state law prevails within that state",
      B: "Both laws become null and void",
      C: "The federal law prevails to the extent of the inconsistency",
      D: "The National Assembly must hold a referendum",
    },
    correctAnswer: "C",
    hint: "Think of Section 4(5) of the 1999 Constitution and the doctrine of 'covering the field'.",
    explanation:
      "Section 4(5) of the 1999 Constitution states that if any law enacted by a House of Assembly of a State is inconsistent with any law validly made by the National Assembly, the law made by the National Assembly shall prevail, and that other law shall, to the extent of the inconsistency, be void.",
  },
  {
    id: "jamb-gov-105",
    exam: "jamb",
    subject: "government",
    year: "2020",
    type: "mcq",
    topic: "Nigerian Constitutional Development",
    difficulty: "medium",
    question:
      "A major constitutional change introduced by the 1963 Republican Constitution of Nigeria was that",
    options: {
      A: "Nigeria was divided into twelve states",
      B: "The executive presidential system replaced the parliamentary system",
      C: "Appeals to the Judicial Committee of the Privy Council were abolished",
      D: "Regionalism was introduced for the first time",
    },
    correctAnswer: "C",
    hint: "When Nigeria became a republic in 1963, the Supreme Court became the final court of appeal.",
    explanation:
      "The 1963 Republican Constitution severed Nigeria's remaining constitutional link to the British Crown: the President replaced the Queen as Head of State, and the Supreme Court of Nigeria replaced the Judicial Committee of the Privy Council as the highest court of appeal.",
  },
  {
    id: "jamb-gov-106",
    exam: "jamb",
    subject: "government",
    year: "2023",
    type: "mcq",
    topic: "Organs of Government",
    difficulty: "easy",
    question:
      "The power of the courts to declare an act of the legislature or executive unconstitutional is known as",
    options: {
      A: "Delegated legislation",
      B: "Judicial review",
      C: "Parliamentary supremacy",
      D: "Executive privilege",
    },
    correctAnswer: "B",
    hint: "It is a key check exercised by the judiciary over the other two arms of government.",
    explanation:
      "Judicial review is the authority of the judiciary to examine laws passed by the legislature and actions taken by the executive, and to strike them down if they violate the constitution.",
  },
  {
    id: "jamb-gov-107",
    exam: "jamb",
    subject: "government",
    year: "2021",
    type: "mcq",
    topic: "ECOWAS",
    difficulty: "easy",
    question:
      "The Economic Community of West African States (ECOWAS) was formally established on 28 May 1975 by the",
    options: {
      A: "Treaty of Abuja",
      B: "Treaty of Lagos",
      C: "Lomé Convention",
      D: "Sirte Declaration",
    },
    correctAnswer: "B",
    hint: "The founding treaty was signed in Nigeria's former federal capital.",
    explanation:
      "ECOWAS was established on 28 May 1975 when 15 West African heads of state (later joined by Cape Verde to make 16) signed the Treaty of Lagos to promote economic integration across the sub-region.",
  },
  {
    id: "jamb-gov-108",
    exam: "jamb",
    subject: "government",
    year: "2022",
    type: "mcq",
    topic: "United Nations",
    difficulty: "medium",
    question:
      "Which organ of the United Nations is seated at The Hague in the Netherlands?",
    options: {
      A: "The Security Council",
      B: "The Economic and Social Council",
      C: "The International Court of Justice",
      D: "The Trusteeship Council",
    },
    correctAnswer: "C",
    hint: "Unlike the other five principal organs based in New York, this judicial organ sits in Europe.",
    explanation:
      "The International Court of Justice (ICJ), the principal judicial organ of the United Nations, is seated at the Peace Palace in The Hague, Netherlands.",
  },
  {
    id: "jamb-gov-109",
    exam: "jamb",
    subject: "government",
    year: "2024",
    type: "mcq",
    topic: "Pre-Colonial Administration",
    difficulty: "medium",
    question:
      "In the pre-colonial Hausa/Fulani emirate administration, which official served as the chief judge applying Sharia law?",
    options: {
      A: "Waziri",
      B: "Alkali",
      C: "Dogari",
      D: "Galadima",
    },
    correctAnswer: "B",
    hint: "The Waziri was the prime minister and the Dogari was the police chief; who handled the courts?",
    explanation:
      "In the Hausa/Fulani emirate system, the Alkali was the trained Islamic jurist who presided over Sharia courts, while the Emir retained appellate jurisdiction in major cases.",
  },

  // =========================================================================
  // GOVERNMENT — WAEC WASSCE MCQs (8)
  // =========================================================================
  {
    id: "waec-gov-101",
    exam: "waec",
    subject: "government",
    year: "2023",
    type: "mcq",
    topic: "Nigerian Constitutional Development",
    difficulty: "easy",
    question:
      "Which Nigerian constitution first introduced the Executive Presidential system of government?",
    options: {
      A: "1960 Independence Constitution",
      B: "1963 Republican Constitution",
      C: "1979 Constitution",
      D: "1999 Constitution",
    },
    correctAnswer: "C",
    hint: "Nigeria operated a parliamentary system in the First Republic and switched to a presidential system in the Second Republic.",
    explanation:
      "The 1979 Constitution, which ushered in Nigeria's Second Republic under President Shehu Shagari, replaced the British-style parliamentary system with the American-style executive presidential system.",
  },
  {
    id: "waec-gov-102",
    exam: "waec",
    subject: "government",
    year: "2022",
    type: "mcq",
    topic: "Organs of Government",
    difficulty: "medium",
    question:
      "Rules and regulations made by government ministries and agencies under authority granted by an Act of Parliament are called",
    options: {
      A: "Constitutional conventions",
      B: "Delegated legislation",
      C: "Judicial precedents",
      D: "Private member bills",
    },
    correctAnswer: "B",
    hint: "Parliament transfers or 'delegates' some of its law-making power to save time and use technical expertise.",
    explanation:
      "Delegated legislation refers to laws, bye-laws, or statutory instruments made by non-legislative bodies (such as ministers, local governments, or public corporations) under powers conferred on them by an enabling Act of the legislature.",
  },
  {
    id: "waec-gov-103",
    exam: "waec",
    subject: "government",
    year: "2021",
    type: "mcq",
    topic: "African Union",
    difficulty: "medium",
    question:
      "The African Union (AU) was officially launched in July 2002 to replace the OAU in which city?",
    options: {
      A: "Addis Ababa, Ethiopia",
      B: "Sirte, Libya",
      C: "Durban, South Africa",
      D: "Lomé, Togo",
    },
    correctAnswer: "C",
    hint: "The Sirte Declaration (1999) proposed it and Lomé (2000) adopted its Constitutive Act, but the formal launch happened in South Africa.",
    explanation:
      "The African Union (AU) was formally launched on 9 July 2002 in Durban, South Africa, with Thabo Mbeki as its first chairperson, succeeding the Organisation of African Unity (OAU).",
  },
  {
    id: "waec-gov-104",
    exam: "waec",
    subject: "government",
    year: "2020",
    type: "mcq",
    topic: "Federalism",
    difficulty: "easy",
    question:
      "In a federal system of government, subjects that are reserved exclusively for the component states (and not listed in the Exclusive or Concurrent Lists) belong to the",
    options: {
      A: "Residual List",
      B: "Federal List",
      C: "Executive List",
      D: "Reserved Imperial List",
    },
    correctAnswer: "A",
    hint: "These are the 'remaining' powers left to the states after federal and shared powers are listed.",
    explanation:
      "In Nigerian federalism, the Residual Legislative List comprises all matters not included in either the Exclusive or Concurrent Legislative Lists, and these fall within the exclusive legislative competence of the state Houses of Assembly.",
  },
  {
    id: "waec-gov-105",
    exam: "waec",
    subject: "government",
    year: "2023",
    type: "mcq",
    topic: "Pre-Colonial Administration",
    difficulty: "medium",
    question:
      "In the pre-colonial Hausa/Fulani emirate system, the tax levied specifically on cattle owners was known as",
    options: {
      A: "Haraji",
      B: "Jangali",
      C: "Zakat",
      D: "Gandu",
    },
    correctAnswer: "B",
    hint: "Haraji was land/general income tax and Zakat was alms; this one targeted pastoralists.",
    explanation:
      "Jangali was the cattle tax collected from nomadic Fulani herdsmen in the pre-colonial Hausa/Fulani emirates, alongside Haraji (land/income tax) and Zakat (religious alms).",
  },
  {
    id: "waec-gov-106",
    exam: "waec",
    subject: "government",
    year: "2022",
    type: "mcq",
    topic: "Nigerian Constitutional Development",
    difficulty: "medium",
    question:
      "Which colonial constitution first integrated Northern and Southern Nigeria into a single Legislative Council?",
    options: {
      A: "Clifford Constitution of 1922",
      B: "Richards Constitution of 1946",
      C: "Macpherson Constitution of 1951",
      D: "Lyttleton Constitution of 1954",
    },
    correctAnswer: "B",
    hint: "Under the 1922 Clifford Constitution, the North was ruled by proclamation; the 1946 constitution brought them together and created three regions.",
    explanation:
      "The Richards Constitution of 1946 brought Northern and Southern Nigeria together under one central Legislative Council for the first time, while also dividing the country into Northern, Western, and Eastern Regions.",
  },
  {
    id: "waec-gov-107",
    exam: "waec",
    subject: "government",
    year: "2024",
    type: "mcq",
    topic: "United Nations",
    difficulty: "easy",
    question:
      "How many permanent members hold veto power in the United Nations Security Council?",
    options: {
      A: "Three",
      B: "Five",
      C: "Ten",
      D: "Fifteen",
    },
    correctAnswer: "B",
    hint: "They are the USA, UK, France, Russia, and China.",
    explanation:
      "The UN Security Council has 15 members in total: 5 permanent members (China, France, Russia, the United Kingdom, and the United States) who hold veto power, and 10 non-permanent members elected for two-year terms.",
  },
  {
    id: "waec-gov-108",
    exam: "waec",
    subject: "government",
    year: "2021",
    type: "mcq",
    topic: "Organs of Government",
    difficulty: "medium",
    question:
      "Which of the following is a major advantage of a bicameral legislature?",
    options: {
      A: "It completely eliminates political parties",
      B: "It reduces the financial cost of law-making",
      C: "The second chamber provides a check against hasty legislation",
      D: "It merges executive and judicial powers",
    },
    correctAnswer: "C",
    hint: "Having two chambers (such as the Senate and House of Representatives) allows bills to be reviewed twice.",
    explanation:
      "A bicameral legislature allows the upper chamber to revise, refine, and check bills passed by the lower chamber, preventing hasty or ill-considered legislation and protecting minority/regional interests.",
  },

  // =========================================================================
  // GOVERNMENT — NECO SSCE MCQs (4)
  // =========================================================================
  {
    id: "neco-gov-101",
    exam: "neco",
    subject: "government",
    year: "2023",
    type: "mcq",
    topic: "Pre-Colonial Administration",
    difficulty: "easy",
    question:
      "In the pre-colonial Igbo political system, which group was primarily responsible for enforcing community decisions, clearing roads, and defending the village?",
    options: {
      A: "The Ozo title holders",
      B: "The Age Grades (Ebiri/Ogbo)",
      C: "The Obi and his cabinet",
      D: "The Aro oracle priests",
    },
    correctAnswer: "B",
    hint: "These were peer groups organized by birth cohorts who served as the executive arm of the village.",
    explanation:
      "In pre-colonial Igbo society, the Age Grades acted as the main executive and security arm—carrying out public works, enforcing fines and decisions of the elders, and defending the community.",
  },
  {
    id: "neco-gov-102",
    exam: "neco",
    subject: "government",
    year: "2022",
    type: "mcq",
    topic: "ECOWAS",
    difficulty: "medium",
    question:
      "The peacekeeping military monitoring group formed by ECOWAS in 1990 during the Liberian civil war was called",
    options: {
      A: "ECOMOG",
      B: "ECOWAS Parliament",
      C: "AFRICOM",
      D: "AU Peace Corps",
    },
    correctAnswer: "A",
    hint: "Its full name is the Economic Community of West African States Monitoring Group.",
    explanation:
      "ECOMOG (ECOWAS Cease-fire Monitoring Group) was established in 1990 as a multilateral armed force to restore peace and stability in Liberia and later in Sierra Leone and Guinea-Bissau.",
  },
  {
    id: "neco-gov-103",
    exam: "neco",
    subject: "government",
    year: "2021",
    type: "mcq",
    topic: "Federalism",
    difficulty: "medium",
    question:
      "Which of the following items falls under the Exclusive Legislative List in Nigeria's 1999 Constitution?",
    options: {
      A: "Primary education",
      B: "Defence and currency",
      C: "Agricultural development",
      D: "Chieftaincy affairs",
    },
    correctAnswer: "B",
    hint: "Exclusive matters are handled solely by the Federal Government because they affect national sovereignty and security.",
    explanation:
      "Under the Second Schedule, Part I of the 1999 Constitution, defence, currency, foreign affairs, and immigration are on the Exclusive Legislative List—only the National Assembly can legislate on them.",
  },
  {
    id: "neco-gov-104",
    exam: "neco",
    subject: "government",
    year: "2024",
    type: "mcq",
    topic: "Nigerian Constitutional Development",
    difficulty: "medium",
    question:
      "The Lyttleton Constitution of 1954 is historically significant in Nigeria because it",
    options: {
      A: "Abolished the regional Houses of Assembly",
      B: "Established a true federal system with clear division of powers",
      C: "Introduced a unicameral legislature at the centre",
      D: "Made Nigeria a republic within the Commonwealth",
    },
    correctAnswer: "B",
    hint: "After the 1953 Kano Riot and London/Lagos constitutional conferences, regional autonomy was strengthened.",
    explanation:
      "The Lyttleton Constitution of 1954 introduced true federalism in Nigeria by creating Exclusive, Concurrent, and Residual lists, regionalizing the civil service and judiciary, and establishing the office of Premier in each region.",
  },

  // =========================================================================
  // GOVERNMENT — WAEC WASSCE THEORY (2)
  // =========================================================================
  {
    id: "waec-gov-theory-101",
    exam: "waec",
    subject: "government",
    year: "2023",
    type: "theory",
    topic: "Federalism",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "(a) Define federalism. (2 marks)\n(b) State four reasons why Nigeria adopted a federal system of government. (8 marks)",
    hint: "In (a), mention constitutional division of powers between central and component units. In (b), think about Nigeria's size, ethnic diversity, fear of domination, and colonial history.",
    markingScheme: [
      "Definition: A system of government in which constitutional powers are shared between a central government and component units (states/regions), each coordinate and independent within its sphere (2 marks)",
      "Reason 1: Cultural, ethnic, and linguistic diversity requiring unity in diversity (2 marks)",
      "Reason 2: Large geographical size and population making centralized administration difficult (2 marks)",
      "Reason 3: Fear of domination of minority ethnic groups by major ones (2 marks)",
      "Reason 4: Historical/colonial experience (e.g., 1946 regionalism and 1954 Lyttleton Constitution) and economic/administrative convenience (2 marks)",
    ],
    sampleAnswer:
      "(a) Federalism is a system of government in which political and constitutional powers are divided between a central (federal) government and component units (states or regions), such that each level of government is coordinate and legally independent within its assigned sphere.\n\n(b) Four reasons Nigeria adopted federalism are:\n1. Ethnic and Cultural Diversity: With over 250 ethnic groups and diverse religions and languages, federalism allows groups to preserve local identity while remaining united.\n2. Fear of Minority Domination: Smaller ethnic groups feared domination by larger groups under a unitary system; federalism protects local autonomy.\n3. Large Geographical Size and Population: Nigeria's vast landmass and large population make decentralized governance more efficient and closer to the people.\n4. Colonial Constitutional Legacy: British colonial administration introduced regionalism (1946) and culminated in the 1954 Lyttleton Constitution, which entrenched federalism before independence.",
  },
  {
    id: "waec-gov-theory-102",
    exam: "waec",
    subject: "government",
    year: "2022",
    type: "theory",
    topic: "Pre-Colonial Administration",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "Explain five checks and balances on the power of the Alaafin in the pre-colonial Old Oyo Empire.",
    hint: "Recall the roles of the Oyomesi (Bashorun), Ogboni cult, Are-Ona-Kakanfo, and royal wives/palace officials.",
    markingScheme: [
      "The Oyomesi (Council of Seven Kingmakers led by the Bashorun) could reject a tyrannical Alaafin by presenting an empty calabash, compelling him to commit suicide (2 marks)",
      "The Ogboni Cult served as a judicial and religious check, mediating between the Alaafin and Oyomesi and approving major decisions including the rejection of an Alaafin (2 marks)",
      "The Are-Ona-Kakanfo (army commander) was forbidden from entering the capital without permission, preventing military coups, yet could rebel if the Alaafin was oppressive (2 marks)",
      "The Olori (royal wives) and palace officials (Ilari) monitored and advised the Alaafin, while the Aremo (crown prince) was traditionally expected to die with the Alaafin to prevent patricide/coup (2 marks)",
      "Religious taboos and ancestral customs (Oba's sacred status) bound the Alaafin to rule justly according to Yoruba tradition (2 marks)",
    ],
    sampleAnswer:
      "In the pre-colonial Old Oyo Empire, the Alaafin was not an absolute monarch; his powers were checked by several institutions:\n1. The Oyomesi: Led by the Bashorun, this seven-member council of kingmakers advised the Alaafin and had the constitutional power to reject a tyrannical ruler by presenting an empty calabash, compelling him to commit suicide.\n2. The Ogboni Cult: This powerful secret society of elders acted as a check on both the Alaafin and the Oyomesi, ensuring the Oyomesi did not abuse its power to depose the king.\n3. The Are-Ona-Kakanfo: The commander-in-chief of the Oyo army was stationed outside the capital and could not enter Oyo-Ile without permission, preventing palace coups, while also serving as a military counterweight.\n4. Tradition Regarding the Aremo: The crown prince (Aremo) was required to die with his father, discouraging him from plotting against the Alaafin.\n5. Religious and Customary Taboos: The Alaafin was bound by ancestral laws and rituals; violating them cost him legitimacy before the gods and the people.",
  },

  // =========================================================================
  // GOVERNMENT — NECO SSCE THEORY (2)
  // =========================================================================
  {
    id: "neco-gov-theory-101",
    exam: "neco",
    subject: "government",
    year: "2023",
    type: "theory",
    topic: "Organs of Government",
    difficulty: "easy",
    maxMarks: 10,
    question:
      "State five functions of the Legislature in a modern democratic state.",
    hint: "Think beyond law-making: budget approval, oversight of the executive, representation, and ratification of appointments/treaties.",
    markingScheme: [
      "Law-making: Drafting, debating, amending, and passing bills into law (2 marks)",
      "Control of Public Finance: Approving the national budget (appropriation bill) and auditing public expenditure (2 marks)",
      "Executive Oversight: Questioning ministers, conducting committee investigations, and impeaching erring officials (2 marks)",
      "Representation: Articulating the grievances and interests of constituents (2 marks)",
      "Approval of Appointments and Treaties: Confirming ministerial/ambassadorial/judicial nominees and ratifying international treaties (2 marks)",
    ],
    sampleAnswer:
      "Five functions of the Legislature in a modern democratic state are:\n1. Law-Making: Its primary duty is to debate, amend, and pass bills into law for the peace, order, and good governance of the state.\n2. Financial Control: The legislature exercises the 'power of the purse' by scrutinizing and approving the annual budget and authorizing government taxation and spending.\n3. Oversight of the Executive: Through legislative committees, public hearings, and impeachment powers, it holds the executive arm accountable.\n4. Representation: Legislators represent their constituencies, bringing local needs and grievances to the national floor.\n5. Confirmation of Appointments and Treaties: In presidential systems like Nigeria's, the Senate screens and confirms key executive and judicial nominees and ratifies international agreements.",
  },
  {
    id: "neco-gov-theory-102",
    exam: "neco",
    subject: "government",
    year: "2022",
    type: "theory",
    topic: "ECOWAS",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "Highlight five achievements of the Economic Community of West African States (ECOWAS) since its establishment.",
    hint: "Consider free movement of persons, peacekeeping (ECOMOG), regional infrastructure, trade liberalization, and diplomatic mediation.",
    markingScheme: [
      "Free Movement of Persons: Protocol allowing citizens of member states to travel across borders without visas for up to 90 days (2 marks)",
      "Peacekeeping and Conflict Resolution: Deployment of ECOMOG to restore peace in Liberia, Sierra Leone, Guinea-Bissau, and The Gambia (2 marks)",
      "Trade Liberalization: ECOWAS Trade Liberalization Scheme (ETLS) promoting duty-free movement of qualifying goods within the sub-region (2 marks)",
      "Regional Infrastructure: Support for projects like the West African Gas Pipeline, West African Power Pool, and trans-West African highways (2 marks)",
      "Promotion of Democracy and Good Governance: Sanctions against unconstitutional changes of government and election observation missions (2 marks)",
    ],
    sampleAnswer:
      "Five major achievements of ECOWAS since 1975 are:\n1. Free Movement of Persons: Through the ECOWAS Protocol on Free Movement, citizens of member states can travel across West African borders visa-free for up to 90 days.\n2. Peacekeeping and Security: ECOWAS pioneered regional peacekeeping through ECOMOG, helping end civil wars in Liberia and Sierra Leone and resolving political crises such as in The Gambia (2017).\n3. Trade Liberalization: The ECOWAS Trade Liberalization Scheme (ETLS) has reduced tariff barriers on locally manufactured and agricultural goods.\n4. Regional Infrastructure Development: ECOWAS has facilitated cross-border projects including the West African Gas Pipeline, the West African Power Pool, and regional highway networks.\n5. Election Monitoring and Democratic Norms: ECOWAS regularly deploys election observer missions and enforces protocols against unconstitutional seizure of power.",
  },

  // =========================================================================
  // CHRISTIAN RELIGIOUS STUDIES (CRS) — JAMB UTME MCQs (9)
  // =========================================================================
  {
    id: "jamb-crs-101",
    exam: "jamb",
    subject: "crs",
    year: "2023",
    type: "mcq",
    topic: "Creation",
    difficulty: "easy",
    question:
      "According to the first creation account in Genesis 1, on which day did God create the sun, moon, and stars?",
    options: {
      A: "First day",
      B: "Third day",
      C: "Fourth day",
      D: "Sixth day",
    },
    correctAnswer: "C",
    hint: "Light was created on Day 1 and vegetation on Day 3; the luminaries came right after.",
    explanation:
      "In Genesis 1:14–19, God created the two great lights (the sun and the moon) and the stars on the fourth day to separate day from night and serve as signs for seasons, days, and years.",
  },
  {
    id: "jamb-crs-102",
    exam: "jamb",
    subject: "crs",
    year: "2022",
    type: "mcq",
    topic: "Covenant with Abraham",
    difficulty: "easy",
    question:
      "In Genesis 17, what physical sign did God institute as the mark of His everlasting covenant with Abraham and his descendants?",
    options: {
      A: "A rainbow in the clouds",
      B: "Circumcision of every male",
      C: "Keeping the Sabbath day",
      D: "Offering a ram on Mount Moriah",
    },
    correctAnswer: "B",
    hint: "The rainbow was Noah's covenant sign; Abraham's sign was performed on the eighth day for every male child.",
    explanation:
      "In Genesis 17:10–14, God commanded Abraham that every male among them—including eight-day-old infants—be circumcised as the physical sign of the Abrahamic covenant.",
  },
  {
    id: "jamb-crs-103",
    exam: "jamb",
    subject: "crs",
    year: "2021",
    type: "mcq",
    topic: "Leadership of Deborah",
    difficulty: "medium",
    question:
      "During the judgeship of Deborah, who killed Sisera, the commander of King Jabin's army?",
    options: {
      A: "Deborah herself",
      B: "Barak, son of Abinoam",
      C: "Jael, wife of Heber the Kenite",
      D: "Gideon, son of Joash",
    },
    correctAnswer: "C",
    hint: "Deborah prophesied that the Lord would sell Sisera into the hand of a woman (Judges 4:9).",
    explanation:
      "After Barak routed Sisera's army, Sisera fled on foot to the tent of Jael, wife of Heber the Kenite. While he slept, Jael drove a tent peg through his temple (Judges 4:17–21).",
  },
  {
    id: "jamb-crs-104",
    exam: "jamb",
    subject: "crs",
    year: "2024",
    type: "mcq",
    topic: "Monarchy: Saul",
    difficulty: "medium",
    question:
      "Why did God reject Saul as king over Israel in 1 Samuel 15?",
    options: {
      A: "He refused to fight the Philistines at Gilboa",
      B: "He spared King Agag and the best livestock of the Amalekites",
      C: "He married foreign wives who worshipped Baal",
      D: "He built a high place in Jerusalem",
    },
    correctAnswer: "B",
    hint: "Samuel told Saul on this occasion: 'To obey is better than sacrifice.'",
    explanation:
      "God commanded Saul to utterly destroy the Amalekites and all they had, but Saul spared King Agag and the best of the sheep and oxen. Prophet Samuel declared that Saul had rejected the word of the Lord, so the Lord rejected him as king (1 Samuel 15:22–26).",
  },
  {
    id: "jamb-crs-105",
    exam: "jamb",
    subject: "crs",
    year: "2020",
    type: "mcq",
    topic: "Monarchy: David",
    difficulty: "easy",
    question:
      "Which prophet confronted King David over his sin with Bathsheba and Uriah using the parable of the rich man and the poor man's ewe lamb?",
    options: {
      A: "Samuel",
      B: "Elijah",
      C: "Nathan",
      D: "Gad",
    },
    correctAnswer: "C",
    hint: "David famously replied, 'As the Lord lives, the man who has done this deserves to die!' before the prophet said, 'You are the man.'",
    explanation:
      "In 2 Samuel 12:1–13, the Lord sent Prophet Nathan to David. Through the parable of a rich man stealing a poor man's only ewe lamb, Nathan led David to condemn himself and confess his sin.",
  },
  {
    id: "jamb-crs-106",
    exam: "jamb",
    subject: "crs",
    year: "2023",
    type: "mcq",
    topic: "Prophets: Amos",
    difficulty: "medium",
    question:
      "Before God called him to prophesy in the Northern Kingdom of Israel, what was the occupation of Amos?",
    options: {
      A: "A priest at the sanctuary of Bethel",
      B: "A fisherman on the Sea of Galilee",
      C: "A herdsman and dresser of sycamore trees",
      D: "A royal scribe in Samaria",
    },
    correctAnswer: "C",
    hint: "Amos told Amaziah, the priest of Bethel, 'I am no prophet, nor a prophet's son...' (Amos 7:14).",
    explanation:
      "In Amos 7:14–15, Amos explained to Amaziah that he was a herdsman (shepherd) and a dresser of sycamore trees from Tekoa in Judah whom the Lord took from following the flock to prophesy to Israel.",
  },
  {
    id: "jamb-crs-107",
    exam: "jamb",
    subject: "crs",
    year: "2022",
    type: "mcq",
    topic: "Synoptic Gospels",
    difficulty: "easy",
    question:
      "Which of the following Gospels is NOT classified as a Synoptic Gospel?",
    options: {
      A: "Matthew",
      B: "Mark",
      C: "Luke",
      D: "John",
    },
    correctAnswer: "D",
    hint: "'Synoptic' means 'seeing together'—three Gospels share many of the same stories and wording.",
    explanation:
      "Matthew, Mark, and Luke are the three Synoptic Gospels because they share a similar structure, sequence of events, and much common material. The Gospel of John has a distinct theological structure and mostly unique material.",
  },
  {
    id: "jamb-crs-108",
    exam: "jamb",
    subject: "crs",
    year: "2021",
    type: "mcq",
    topic: "Early Church: Acts",
    difficulty: "medium",
    question:
      "Who presided over the Council of Jerusalem in Acts 15 and delivered the final ruling concerning Gentile converts?",
    options: {
      A: "Peter",
      B: "James, the brother of Jesus",
      C: "Paul",
      D: "Barnabas",
    },
    correctAnswer: "B",
    hint: "After Peter, Paul, and Barnabas spoke, this leader of the Jerusalem church summed up the decision.",
    explanation:
      "In Acts 15:13–21, James (the brother of the Lord and leader of the Jerusalem church) presided over the assembly and proposed that Gentile believers should not be burdened with circumcision, but only abstain from idols, sexual immorality, things strangled, and blood.",
  },
  {
    id: "jamb-crs-109",
    exam: "jamb",
    subject: "crs",
    year: "2024",
    type: "mcq",
    topic: "Paul's Epistles",
    difficulty: "easy",
    question:
      "In 2 Thessalonians 3:10, what rule did Paul give to address idleness among believers?",
    options: {
      A: "Sell all your possessions and wait for the Parousia",
      B: "If anyone is not willing to work, let him not eat",
      C: "Support the idle unconditionally from the church treasury",
      D: "Leave Thessalonica and preach in Athens",
    },
    correctAnswer: "B",
    hint: "This verse is a key biblical teaching on the dignity of labour.",
    explanation:
      "In 2 Thessalonians 3:10, Paul reminded the church of his example of working day and night and gave the command: 'If anyone is not willing to work, let him not eat.'",
  },

  // =========================================================================
  // CRS — WAEC WASSCE MCQs (8)
  // =========================================================================
  {
    id: "waec-crs-101",
    exam: "waec",
    subject: "crs",
    year: "2023",
    type: "mcq",
    topic: "Leadership of Joseph",
    difficulty: "easy",
    question:
      "When Joseph revealed his identity to his brothers in Egypt, how did he interpret their earlier betrayal of selling him into slavery?",
    options: {
      A: "He vowed to imprison them for forty years",
      B: "He said God sent him ahead of them to preserve life",
      C: "He blamed Pharaoh's officials for his suffering",
      D: "He demanded that they return to Canaan immediately without grain",
    },
    correctAnswer: "B",
    hint: "Look at Genesis 45:5–8: Joseph saw God's sovereign hand behind his trials.",
    explanation:
      "In Genesis 45:5–8, Joseph comforted his terrified brothers, explaining, 'Do not be distressed or angry with yourselves because you sold me here, for God sent me before you to preserve life.'",
  },
  {
    id: "waec-crs-102",
    exam: "waec",
    subject: "crs",
    year: "2022",
    type: "mcq",
    topic: "Leadership of Moses",
    difficulty: "medium",
    question:
      "At the burning bush (Exodus 3), what name did God reveal to Moses when Moses asked what he should tell the Israelites?",
    options: {
      A: "El Shaddai",
      B: "I AM WHO I AM",
      C: "Jehovah Jireh",
      D: "Adonai Sabaoth",
    },
    correctAnswer: "B",
    hint: "God said: 'Say this to the people of Israel: ___ has sent me to you.'",
    explanation:
      "In Exodus 3:14, God told Moses, 'I AM WHO I AM' (YHWH), signifying His self-existence, eternal presence, and faithfulness to His covenant.",
  },
  {
    id: "waec-crs-103",
    exam: "waec",
    subject: "crs",
    year: "2021",
    type: "mcq",
    topic: "Monarchy: Solomon",
    difficulty: "easy",
    question:
      "When God appeared to King Solomon in a dream at Gibeon and offered him whatever he asked, what did Solomon request?",
    options: {
      A: "Long life and victory over his enemies",
      B: "Wealth and honour above all kings",
      C: "An understanding mind (wisdom) to govern God's people",
      D: "Peace with the king of Tyre",
    },
    correctAnswer: "C",
    hint: "Because he did not ask for wealth or long life, God granted him those as well (1 Kings 3:9–13).",
    explanation:
      "In 1 Kings 3:9, Solomon humbly asked God for an understanding mind to govern Israel and discern between good and evil. Pleased with this unselfish request, God also gave him riches and honour.",
  },
  {
    id: "waec-crs-104",
    exam: "waec",
    subject: "crs",
    year: "2020",
    type: "mcq",
    topic: "Prophets: Elijah",
    difficulty: "medium",
    question:
      "Why did Prophet Elijah confront King Ahab in Naboth's vineyard (1 Kings 21)?",
    options: {
      A: "Ahab had refused to pay taxes to the temple",
      B: "Jezebel had arranged Naboth's false accusation and stoning so Ahab could seize his vineyard",
      C: "Naboth was a prophet of Baal",
      D: "Ahab had sold the vineyard to the king of Syria",
    },
    correctAnswer: "B",
    hint: "Naboth refused to sell his ancestral inheritance, and Jezebel forged letters in Ahab's name.",
    explanation:
      "After Naboth refused to sell his ancestral vineyard, Queen Jezebel plotted with elders to have Naboth falsely accused of cursing God and the king and stoned to death. Elijah confronted Ahab for murdering and taking possession.",
  },
  {
    id: "waec-crs-105",
    exam: "waec",
    subject: "crs",
    year: "2023",
    type: "mcq",
    topic: "Prophets: Hosea",
    difficulty: "medium",
    question:
      "What did the name of Hosea's third child, 'Lo-ammi', symbolize?",
    options: {
      A: "God will scatter Israel",
      B: "Not pitied",
      C: "Not my people",
      D: "The Lord is my salvation",
    },
    correctAnswer: "C",
    hint: "Lo-ruhamah meant 'Not pitied'; this name meant the covenant relationship was broken due to Israel's idolatry.",
    explanation:
      "In Hosea 1:9, God told Hosea to name his son Lo-ammi ('Not my people'), declaring, 'for you are not my people and I am not your God,' symbolizing the consequence of Israel's spiritual adultery—though Hosea later promises restoration.",
  },
  {
    id: "waec-crs-106",
    exam: "waec",
    subject: "crs",
    year: "2022",
    type: "mcq",
    topic: "Synoptic Gospels",
    difficulty: "medium",
    question:
      "During the temptation of Jesus in the wilderness, how did Jesus respond to Satan's demand that He turn stones into bread?",
    options: {
      A: "You shall not put the Lord your God to the test",
      B: "Man shall not live by bread alone, but by every word that proceeds from the mouth of God",
      C: "You shall worship the Lord your God and Him only shall you serve",
      D: "Get behind me, Satan, for you are a hindrance to me",
    },
    correctAnswer: "B",
    hint: "Jesus quoted Deuteronomy 8:3.",
    explanation:
      "In Matthew 4:4 (and Luke 4:4), Jesus resisted the first temptation by quoting Deuteronomy 8:3: 'Man shall not live by bread alone, but by every word that comes from the mouth of God.'",
  },
  {
    id: "waec-crs-107",
    exam: "waec",
    subject: "crs",
    year: "2024",
    type: "mcq",
    topic: "Early Church: Acts",
    difficulty: "easy",
    question:
      "Why were the seven deacons (including Stephen and Philip) appointed in Acts 6?",
    options: {
      A: "To replace the twelve apostles who had been martyred",
      B: "To oversee the daily distribution of food so the apostles could devote themselves to prayer and the word",
      C: "To collect taxes for the Roman governor",
      D: "To lead the missionary journey to Rome",
    },
    correctAnswer: "B",
    hint: "The Hellenist widows were being neglected in the daily distribution.",
    explanation:
      "When the Hellenists complained that their widows were neglected in the daily distribution, the apostles asked the community to select seven men of good repute, full of the Spirit and wisdom, to handle the welfare ministry.",
  },
  {
    id: "waec-crs-108",
    exam: "waec",
    subject: "crs",
    year: "2021",
    type: "mcq",
    topic: "Paul's Epistles",
    difficulty: "medium",
    question:
      "In 1 Corinthians 13, Paul teaches that the greatest of the three abiding Christian virtues—faith, hope, and love—is",
    options: {
      A: "Faith",
      B: "Hope",
      C: "Love (Agape)",
      D: "Speaking in tongues",
    },
    correctAnswer: "C",
    hint: "Paul concludes chapter 13 with: 'So now faith, hope, and love abide, these three; but the greatest of these is ___.'",
    explanation:
      "In 1 Corinthians 13:13, Paul declares that love (agape) is the greatest virtue because without love, spiritual gifts such as prophecy, tongues, and even faith that moves mountains profit nothing.",
  },

  // =========================================================================
  // CRS — NECO SSCE MCQs (4)
  // =========================================================================
  {
    id: "neco-crs-101",
    exam: "neco",
    subject: "crs",
    year: "2023",
    type: "mcq",
    topic: "Leadership of Joshua",
    difficulty: "easy",
    question:
      "Before Joshua led the Israelites into Canaan, what three-fold charge did God give him in Joshua 1:6–9?",
    options: {
      A: "Build a temple, anoint a king, and gather gold",
      B: "Be strong and courageous, and meditate on the Book of the Law day and night",
      C: "Make a treaty with the Canaanites and divide the Levites",
      D: "Fast for forty days and offer twelve bulls",
    },
    correctAnswer: "B",
    hint: "God assured Joshua: 'Have I not commanded you? Be strong and courageous...'",
    explanation:
      "In Joshua 1:6–9, God repeatedly charged Joshua to be strong and courageous and to carefully obey and meditate on the Book of the Law day and night so he would have good success.",
  },
  {
    id: "neco-crs-102",
    exam: "neco",
    subject: "crs",
    year: "2022",
    type: "mcq",
    topic: "Prophets: Elijah",
    difficulty: "easy",
    question:
      "On Mount Carmel (1 Kings 18), how did Elijah prove that the Lord, and not Baal, is the true God?",
    options: {
      A: "He parted the River Jordan with his cloak",
      B: "Fire from the Lord consumed his water-soaked sacrifice, wood, stones, and dust",
      C: "He raised the widow of Zarephath's son on the altar",
      D: "He caused an earthquake that destroyed Samaria",
    },
    correctAnswer: "B",
    hint: "The 450 prophets of Baal cried all day with no answer, and then Elijah drenched his altar three times with water.",
    explanation:
      "After the prophets of Baal failed to get an answer, Elijah repaired the Lord's altar, poured water over the sacrifice three times, and prayed. Fire fell from heaven and consumed everything, leading the people to confess, 'The Lord, He is God!'",
  },
  {
    id: "neco-crs-103",
    exam: "neco",
    subject: "crs",
    year: "2021",
    type: "mcq",
    topic: "Synoptic Gospels",
    difficulty: "medium",
    question:
      "At the Baptism of Jesus in the River Jordan, what descended upon Him like a dove?",
    options: {
      A: "A pillar of fire",
      B: "The Spirit of God",
      C: "An angel from heaven",
      D: "A scroll of Isaiah",
    },
    correctAnswer: "B",
    hint: "This happened right before a voice from heaven said, 'This is my beloved Son, with whom I am well pleased.'",
    explanation:
      "In Matthew 3:16 (and Mark 1:10; Luke 3:22), as Jesus came up from the water, the heavens opened and the Spirit of God descended like a dove and alighted on Him.",
  },
  {
    id: "neco-crs-104",
    exam: "neco",
    subject: "crs",
    year: "2024",
    type: "mcq",
    topic: "Early Church: Acts",
    difficulty: "medium",
    question:
      "Who was the first Christian martyr, stoned to death outside Jerusalem while praying for his persecutors?",
    options: {
      A: "James, son of Zebedee",
      B: "Stephen",
      C: "Barnabas",
      D: "Ananias",
    },
    correctAnswer: "B",
    hint: "A young man named Saul approved of his execution and watched the coats of the witnesses (Acts 7:58–60).",
    explanation:
      "In Acts 7:54–60, Stephen, one of the seven deacons, was stoned to death after his speech before the Sanhedrin. Like Jesus, he prayed, 'Lord, do not hold this sin against them.'",
  },

  // =========================================================================
  // CRS — WAEC WASSCE THEORY (2)
  // =========================================================================
  {
    id: "waec-crs-theory-101",
    exam: "waec",
    subject: "crs",
    year: "2023",
    type: "theory",
    topic: "Prophets: Amos",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "(a) Describe three social evils that Prophet Amos condemned in Israel. (6 marks)\n(b) State two lessons Nigerian leaders and citizens can learn from Amos's message. (4 marks)",
    hint: "In (a), recall how the rich treated the poor, dishonest weights in trade, and corruption in the law courts.",
    markingScheme: [
      "Condemnation 1: Oppression and exploitation of the poor—trampling on the needy and selling the righteous for silver and the needy for a pair of sandals (2 marks)",
      "Condemnation 2: Dishonesty in commerce—using false balances/weights and selling refuse wheat (2 marks)",
      "Condemnation 3: Bribery and perversion of justice in the law courts at the gate (2 marks)",
      "Lesson 1: Leaders must uphold justice, fairness, and integrity in governance and courts (2 marks)",
      "Lesson 2: True worship of God must be accompanied by righteousness and care for the vulnerable, not empty religious rituals (2 marks)",
    ],
    sampleAnswer:
      "(a) Three social evils Prophet Amos condemned in Israel were:\n1. Exploitation of the Poor: The wealthy elite lived in luxury (winter and summer houses, beds of ivory) at the expense of the poor, whom they oppressed and sold into slavery for trivial debts.\n2. Dishonest Business Practices: Merchants were impatient for religious festivals to end so they could tamper with measuring scales, overcharge, and sell inferior grain.\n3. Perversion of Justice: Judges at the city gate accepted bribes and denied justice to the poor and innocent.\n\n(b) Two lessons for Nigeria today:\n1. Religious devotion without moral integrity is unacceptable to God; worship must produce justice and honesty.\n2. Public officials and citizens must shun bribery, corruption, and economic exploitation of the vulnerable.",
  },
  {
    id: "waec-crs-theory-102",
    exam: "waec",
    subject: "crs",
    year: "2022",
    type: "theory",
    topic: "Leadership of Moses",
    difficulty: "easy",
    maxMarks: 10,
    question:
      "(a) Narrate how God called Moses at Mount Horeb (Exodus 3). (6 marks)\n(b) Identify two leadership qualities Moses demonstrated during the Exodus. (4 marks)",
    hint: "Include the burning bush, God's self-revelation, the mission to Pharaoh, and Moses's humility/perseverance.",
    markingScheme: [
      "Moses was tending Jethro's flock near Horeb and saw a bush burning with fire yet not consumed (2 marks)",
      "God called him from the bush, told him to remove his sandals on holy ground, and revealed Himself as the God of Abraham, Isaac, and Jacob (2 marks)",
      "God commissioned Moses to deliver Israel from Egyptian bondage and revealed His name as 'I AM WHO I AM' (2 marks)",
      "Quality 1: Humility and obedience despite initial reluctance (2 marks)",
      "Quality 2: Courage, intercession, and endurance in leading a stubborn people (2 marks)",
    ],
    sampleAnswer:
      "(a) While Moses was tending the flock of his father-in-law Jethro at Horeb, the mountain of God, the angel of the Lord appeared to him in a flame of fire out of a bush that burned without being consumed. When Moses turned aside to look, God called him by name and instructed him to remove his sandals because he was standing on holy ground. God revealed Himself as the God of Abraham, Isaac, and Jacob, stated that He had seen the affliction of Israel in Egypt, and commissioned Moses to go to Pharaoh and bring His people out. When Moses asked for God's name, God replied, 'I AM WHO I AM.'\n\n(b) Two leadership qualities Moses demonstrated:\n1. Intercessory Love: When Israel sinned (such as with the golden calf), Moses pleaded with God to forgive them rather than destroy them.\n2. Courage and Perseverance: He confronted Pharaoh repeatedly and endured the Israelites' constant complaints in the wilderness.",
  },

  // =========================================================================
  // CRS — NECO SSCE THEORY (2)
  // =========================================================================
  {
    id: "neco-crs-theory-101",
    exam: "neco",
    subject: "crs",
    year: "2023",
    type: "theory",
    topic: "Monarchy: David",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "(a) Describe how David spared King Saul's life in the wilderness of En-gedi (1 Samuel 24). (6 marks)\n(b) State two moral lessons Christians can learn from David's action. (4 marks)",
    hint: "Mention Saul entering the cave, David cutting off a corner of Saul's robe, David's refusal to harm the Lord's anointed, and forgiveness.",
    markingScheme: [
      "Saul pursued David with 3,000 men and entered a cave in En-gedi where David and his men were hiding (2 marks)",
      "David's men urged him to kill Saul, but David only quietly cut off a corner of Saul's robe and felt conscience-stricken (2 marks)",
      "David restrained his men, declaring he would not stretch out his hand against the Lord's anointed, and later showed Saul the piece of robe as proof of his innocence (2 marks)",
      "Lesson 1: Respect for constituted authority and leaving vengeance to God (2 marks)",
      "Lesson 2: Forgiveness and returning good for evil toward enemies (2 marks)",
    ],
    sampleAnswer:
      "(a) While Saul was pursuing David with 3,000 chosen men in the wilderness of En-gedi, Saul entered a cave to relieve himself, unaware that David and his men were hiding in its recesses. David's men urged him to kill Saul, but David refused to take Saul's life; instead, he crept up and cut off a corner of Saul's robe. Immediately David's heart smote him for doing even that to the Lord's anointed, and he restrained his men. After Saul left the cave, David stepped out, bowed to the ground, and held up the piece of robe to prove he meant Saul no harm.\n\n(b) Two moral lessons:\n1. Christians should leave vengeance to God rather than taking the law into their own hands.\n2. Believers should show respect for authority and forgive those who persecute them.",
  },
  {
    id: "neco-crs-theory-102",
    exam: "neco",
    subject: "crs",
    year: "2022",
    type: "theory",
    topic: "Early Church: Acts",
    difficulty: "easy",
    maxMarks: 10,
    question:
      "(a) Give an account of the Day of Pentecost in Acts 2:1–13. (6 marks)\n(b) State two effects of the coming of the Holy Spirit on the disciples. (4 marks)",
    hint: "Mention the sound like a mighty rushing wind, tongues of fire, speaking in other tongues, and the boldness of Peter's preaching.",
    markingScheme: [
      "The disciples were gathered together in one place on the Day of Pentecost when a sound like a mighty rushing wind filled the house (2 marks)",
      "Divided tongues as of fire appeared and rested on each of them, and they were all filled with the Holy Spirit (2 marks)",
      "They began to speak in other tongues, so devout Jews from every nation heard them speaking in their own native languages (2 marks)",
      "Effect 1: Boldness and courage to proclaim the Gospel publicly (e.g., Peter's sermon) (2 marks)",
      "Effect 2: Rapid growth and unity of the early church (about 3,000 souls were added that day) (2 marks)",
    ],
    sampleAnswer:
      "(a) On the Day of Pentecost, all the believers were gathered together in one place. Suddenly, a sound like the rush of a mighty wind came from heaven and filled the entire house. Divided tongues as of fire appeared and rested on each of them. They were all filled with the Holy Spirit and began to speak in other languages as the Spirit gave them utterance. Devout Jews from every nation dwelling in Jerusalem were bewildered because each heard the disciples declaring the mighty works of God in his own native tongue, though some mockers accused them of being drunk.\n\n(b) Two effects of the Holy Spirit on the disciples:\n1. Courageous Witnessing: Previously fearful disciples, especially Peter, stood up boldly to preach Christ to the crowd.\n2. Church Growth and Fellowship: About 3,000 people were converted and baptized that day, forming a caring, united Christian community.",
  },

  // =========================================================================
  // HOME MANAGEMENT — WAEC WASSCE MCQs (13)
  // =========================================================================
  {
    id: "waec-hm-101",
    exam: "waec",
    subject: "home-management",
    year: "2023",
    type: "mcq",
    topic: "Family Resource Management",
    difficulty: "easy",
    question:
      "Which of the following is classified as a human resource in family management?",
    options: {
      A: "Family income",
      B: "Time and energy",
      C: "Household furniture",
      D: "Public library",
    },
    correctAnswer: "B",
    hint: "Human resources are internal qualities and abilities possessed by family members, unlike money or physical property.",
    explanation:
      "Human resources include time, energy, skills, knowledge, and attitudes possessed by individuals. Money and furniture are material (non-human) resources, while a public library is a community resource.",
  },
  {
    id: "waec-hm-102",
    exam: "waec",
    subject: "home-management",
    year: "2022",
    type: "mcq",
    topic: "Family Resource Management",
    difficulty: "medium",
    question:
      "Which stage of the family life cycle is characterized by children leaving home for higher education, work, or marriage?",
    options: {
      A: "Beginning family",
      B: "Expanding family",
      C: "Contracting (empty nest) family",
      D: "Child-bearing stage",
    },
    correctAnswer: "C",
    hint: "The family size 'contracts' back down as grown children become independent.",
    explanation:
      "The contracting stage (often called the empty nest stage) occurs when grown children leave home to establish independent lives, leaving the parents together again.",
  },
  {
    id: "waec-hm-103",
    exam: "waec",
    subject: "home-management",
    year: "2021",
    type: "mcq",
    topic: "Nutrition & Meal Planning",
    difficulty: "easy",
    question:
      "A deficiency of Vitamin C (ascorbic acid) in the diet leads to which condition?",
    options: {
      A: "Rickets",
      B: "Scurvy",
      C: "Goitre",
      D: "Beri-beri",
    },
    correctAnswer: "B",
    hint: "This condition causes bleeding gums and slow wound healing; citrus fruits prevent it.",
    explanation:
      "Vitamin C deficiency causes scurvy, characterized by swollen, bleeding gums and poor wound healing. Vitamin D/calcium deficiency causes rickets, iodine deficiency causes goitre, and thiamine (B1) deficiency causes beri-beri.",
  },
  {
    id: "waec-hm-104",
    exam: "waec",
    subject: "home-management",
    year: "2024",
    type: "mcq",
    topic: "Nutrition & Meal Planning",
    difficulty: "medium",
    question:
      "Kwashiorkor in young children is primarily caused by a severe deficiency of",
    options: {
      A: "Carbohydrates",
      B: "Proteins",
      C: "Dietary fibre",
      D: "Vitamin K",
    },
    correctAnswer: "B",
    hint: "Children weaned onto starchy pap without adequate milk, beans, fish, or eggs often develop this.",
    explanation:
      "Kwashiorkor is a form of malnutrition caused primarily by severe protein deficiency, characterized by oedema (swollen belly and feet), discoloured reddish hair, and skin lesions.",
  },
  {
    id: "waec-hm-105",
    exam: "waec",
    subject: "home-management",
    year: "2023",
    type: "mcq",
    topic: "Nutrition & Meal Planning",
    difficulty: "medium",
    question:
      "When planning meals for a pregnant woman, which pair of nutrients should be increased especially to support foetal bone development and prevent maternal anaemia?",
    options: {
      A: "Sodium and Vitamin E",
      B: "Calcium and Iron",
      C: "Sucrose and saturated fat",
      D: "Cholesterol and caffeine",
    },
    correctAnswer: "B",
    hint: "One builds strong bones and teeth; the other supports increased blood volume and haemoglobin.",
    explanation:
      "Pregnant women require increased iron (to support expanded maternal blood volume and prevent anaemia) and calcium (with Vitamin D) for the development of the foetus's bones and teeth.",
  },
  {
    id: "waec-hm-106",
    exam: "waec",
    subject: "home-management",
    year: "2020",
    type: "mcq",
    topic: "Home Furnishing & Care",
    difficulty: "easy",
    question:
      "In interior decoration, which group of colours is classified as warm colours that make a large, cold room feel cosier?",
    options: {
      A: "Blue, green, and violet",
      B: "Red, orange, and yellow",
      C: "White, grey, and black",
      D: "Teal, indigo, and mint",
    },
    correctAnswer: "B",
    hint: "Think of the colours of fire and sunlight.",
    explanation:
      "Red, orange, and yellow are warm colours; they advance visually, stimulate energy, and make large or poorly lit rooms feel warmer and more intimate.",
  },
  {
    id: "waec-hm-107",
    exam: "waec",
    subject: "home-management",
    year: "2022",
    type: "mcq",
    topic: "Home Furnishing & Care",
    difficulty: "medium",
    question:
      "Which principle of design refers to the pleasing relationship of the size of one object or part of a room to another?",
    options: {
      A: "Rhythm",
      B: "Proportion",
      C: "Emphasis",
      D: "Contrast",
    },
    correctAnswer: "B",
    hint: "For example, a massive sofa in a tiny sitting room violates this principle.",
    explanation:
      "Proportion (or scale) deals with the size relationship between parts of an object or between furniture pieces and the room they occupy.",
  },
  {
    id: "waec-hm-108",
    exam: "waec",
    subject: "home-management",
    year: "2021",
    type: "mcq",
    topic: "Laundry & Textiles",
    difficulty: "easy",
    question:
      "Which of the following is a natural protein fibre obtained from animals?",
    options: {
      A: "Cotton",
      B: "Linen",
      C: "Wool",
      D: "Polyester",
    },
    correctAnswer: "C",
    hint: "Cotton and linen come from plants (cellulose); polyester is synthetic.",
    explanation:
      "Wool (from sheep) and silk (from silkworms) are natural protein fibres, whereas cotton and linen are natural cellulosic (plant) fibres, and polyester is a synthetic fibre.",
  },
  {
    id: "waec-hm-109",
    exam: "waec",
    subject: "home-management",
    year: "2023",
    type: "mcq",
    topic: "Laundry & Textiles",
    difficulty: "medium",
    question:
      "What is the correct first step when removing a fresh blood stain from a cotton garment?",
    options: {
      A: "Boil the garment immediately in hot water",
      B: "Soak the stained area in cold water",
      C: "Press the stain with a hot iron",
      D: "Apply undiluted chlorine bleach directly on wool or silk",
    },
    correctAnswer: "B",
    hint: "Heat coagulates the protein in blood and sets the stain permanently.",
    explanation:
      "Fresh blood stains should be soaked or rinsed immediately in cold water (never hot water, which cooks the protein and fixes the stain), then washed with mild soap or enzyme detergent.",
  },
  {
    id: "waec-hm-110",
    exam: "waec",
    subject: "home-management",
    year: "2024",
    type: "mcq",
    topic: "Laundry & Textiles",
    difficulty: "medium",
    question:
      "In laundry work, why is 'blueing' (laundry blue) sometimes added to the final rinse of white cotton fabrics?",
    options: {
      A: "To stiffen the collar and cuffs",
      B: "To neutralize yellowing and make whites appear brighter",
      C: "To waterproof the fabric",
      D: "To remove grease stains",
    },
    correctAnswer: "B",
    hint: "Blue is opposite yellow on the colour wheel, so a tiny amount cancels out a yellowish tint.",
    explanation:
      "Laundry blueing adds a microscopic blue tint that counteracts the natural yellowing of white cotton and linen fabrics over time, making them look optically whiter.",
  },
  {
    id: "waec-hm-111",
    exam: "waec",
    subject: "home-management",
    year: "2022",
    type: "mcq",
    topic: "Consumer Education",
    difficulty: "easy",
    question:
      "In Nigeria, which federal agency is primarily responsible for regulating and ensuring the safety and quality of processed foods, bottled water, and drugs?",
    options: {
      A: "INEC",
      B: "NAFDAC",
      C: "EFCC",
      D: "FRSC",
    },
    correctAnswer: "B",
    hint: "Its acronym stands for National Agency for Food and Drug Administration and Control.",
    explanation:
      "NAFDAC (National Agency for Food and Drug Administration and Control) regulates the manufacture, importation, distribution, and sale of food, drugs, cosmetics, and packaged water in Nigeria.",
  },
  {
    id: "waec-hm-112",
    exam: "waec",
    subject: "home-management",
    year: "2021",
    type: "mcq",
    topic: "Consumer Education",
    difficulty: "medium",
    question:
      "Buying an item on the spur of the moment without prior planning or budgeting is known as",
    options: {
      A: "Hire purchase",
      B: "Impulse buying",
      C: "Bulk purchasing",
      D: "Consumer advocacy",
    },
    correctAnswer: "B",
    hint: "Supermarket checkout displays are designed to encourage this habit.",
    explanation:
      "Impulse buying is the unplanned purchase of goods triggered by emotion, attractive packaging, or store displays, which often leads to overspending and budget failure.",
  },
  {
    id: "waec-hm-113",
    exam: "waec",
    subject: "home-management",
    year: "2023",
    type: "mcq",
    topic: "Safety & First Aid in the Home",
    difficulty: "easy",
    question:
      "What is the immediate first aid treatment for a minor scald from boiling water on the hand?",
    options: {
      A: "Apply butter or palm oil to the skin",
      B: "Burst any blisters with a needle",
      C: "Hold the affected area under cool running water for 10 to 20 minutes",
      D: "Rub toothpaste and salt on the wound",
    },
    correctAnswer: "C",
    hint: "Cooling the skin quickly stops heat from damaging deeper tissue; greasy substances trap heat.",
    explanation:
      "A minor burn or scald should be cooled immediately under cool (not ice-cold) running water for 10–20 minutes, then covered loosely with a clean non-fluffy dressing. Never apply oil, butter, or toothpaste, and never burst blisters.",
  },

  // =========================================================================
  // HOME MANAGEMENT — NECO SSCE MCQs (8)
  // =========================================================================
  {
    id: "neco-hm-101",
    exam: "neco",
    subject: "home-management",
    year: "2023",
    type: "mcq",
    topic: "Family Resource Management",
    difficulty: "easy",
    question:
      "What is the first step in the management process (decision-making/resource management)?",
    options: {
      A: "Evaluation",
      B: "Planning",
      C: "Controlling",
      D: "Implementing",
    },
    correctAnswer: "B",
    hint: "Before you organize, implement, or evaluate, you must set goals and decide how to achieve them.",
    explanation:
      "The management process begins with Planning (identifying goals, assessing resources, and deciding a course of action), followed by Organizing, Implementing/Controlling, and Evaluating.",
  },
  {
    id: "neco-hm-102",
    exam: "neco",
    subject: "home-management",
    year: "2022",
    type: "mcq",
    topic: "Nutrition & Meal Planning",
    difficulty: "easy",
    question:
      "A lack of iodine in the diet commonly causes enlargement of the thyroid gland, a condition known as",
    options: {
      A: "Anaemia",
      B: "Goitre",
      C: "Pellagra",
      D: "Night blindness",
    },
    correctAnswer: "B",
    hint: "Table salt is fortified with iodine in Nigeria specifically to prevent this swelling in the neck.",
    explanation:
      "Iodine is needed by the thyroid gland to produce thyroid hormones. Deficiency leads to goitre (swelling of the neck), which is prevented by consuming iodized salt and seafood.",
  },
  {
    id: "neco-hm-103",
    exam: "neco",
    subject: "home-management",
    year: "2021",
    type: "mcq",
    topic: "Home Furnishing & Care",
    difficulty: "medium",
    question:
      "Which type of balance in interior arrangement places identical objects at equal distances on both sides of a central focal point?",
    options: {
      A: "Asymmetrical (informal) balance",
      B: "Symmetrical (formal) balance",
      C: "Radial balance",
      D: "Graduated rhythm",
    },
    correctAnswer: "B",
    hint: "One side is a mirror image of the other, creating a calm, orderly effect.",
    explanation:
      "Symmetrical (formal) balance is achieved when identical or equally weighted items are arranged evenly on both sides of an imaginary centre line.",
  },
  {
    id: "neco-hm-104",
    exam: "neco",
    subject: "home-management",
    year: "2024",
    type: "mcq",
    topic: "Laundry & Textiles",
    difficulty: "medium",
    question:
      "How should a candle wax stain on a cotton tablecloth be removed?",
    options: {
      A: "Soak in cold salt water overnight",
      B: "Scrape off hardened wax, place between blotting papers, and press with a warm iron",
      C: "Boil in concentrated starch solution",
      D: "Scrub with sandpaper",
    },
    correctAnswer: "B",
    hint: "The warm iron melts the wax while the absorbent paper draws it out of the fabric.",
    explanation:
      "To remove candle wax, let it harden, gently scrape off the excess with a blunt knife, sandwich the fabric between sheets of blotting paper or brown paper, and press with a warm iron so the paper absorbs the melted wax.",
  },
  {
    id: "neco-hm-105",
    exam: "neco",
    subject: "home-management",
    year: "2023",
    type: "mcq",
    topic: "Consumer Education",
    difficulty: "medium",
    question:
      "Which Nigerian body is mandated to set and enforce quality standards for manufactured goods and electrical appliances?",
    options: {
      A: "Standards Organisation of Nigeria (SON)",
      B: "Central Bank of Nigeria (CBN)",
      C: "Nigerian Communications Commission (NCC)",
      D: "National Bureau of Statistics (NBS)",
    },
    correctAnswer: "A",
    hint: "Look for the agency whose name includes 'Standards'.",
    explanation:
      "The Standards Organisation of Nigeria (SON) establishes and enforces Nigerian Industrial Standards (NIS) for manufactured products, building materials, and electrical appliances to protect consumers from substandard goods.",
  },
  {
    id: "neco-hm-106",
    exam: "neco",
    subject: "home-management",
    year: "2022",
    type: "mcq",
    topic: "Safety & First Aid in the Home",
    difficulty: "easy",
    question:
      "Why should pot handles be turned inward away from the front edge of a cooker?",
    options: {
      A: "To make the food cook faster",
      B: "To prevent children or cooks from accidentally knocking hot pots over and causing scalds",
      C: "To save cooking gas",
      D: "To keep the pot lid tightly sealed",
    },
    correctAnswer: "B",
    hint: "This is a basic kitchen safety rule to prevent burns and scalds.",
    explanation:
      "Turning pot handles inward prevents passersby and young children from bumping into or pulling down hot pots, reducing the risk of severe burns and scalds.",
  },
  {
    id: "neco-hm-107",
    exam: "neco",
    subject: "home-management",
    year: "2021",
    type: "mcq",
    topic: "Nutrition & Meal Planning",
    difficulty: "medium",
    question:
      "Which dietary guideline is most important when planning meals for a convalescent (person recovering from illness)?",
    options: {
      A: "Serve heavy, heavily spiced, and deep-fried foods",
      B: "Provide easily digestible, nutrient-dense meals served attractively in small portions",
      C: "Eliminate all fluids and fruits",
      D: "Serve only one large meal late at night",
    },
    correctAnswer: "B",
    hint: "A recovering patient often has a weak appetite and needs extra protein, vitamins, and fluids.",
    explanation:
      "A convalescent needs easily digestible, nutrient-rich meals (high in protein, vitamins, and minerals for tissue repair) served in small, attractive portions to stimulate a poor appetite.",
  },
  {
    id: "neco-hm-108",
    exam: "neco",
    subject: "home-management",
    year: "2024",
    type: "mcq",
    topic: "Safety & First Aid in the Home",
    difficulty: "medium",
    question:
      "Which of the following items should be included in a standard home first aid box for cleaning minor wounds?",
    options: {
      A: "Bleach and kerosene",
      B: "Antiseptic solution and sterile cotton wool/gauze",
      C: "Insecticide spray",
      D: "Fabric softener",
    },
    correctAnswer: "B",
    hint: "First aid supplies must disinfect gently and protect open cuts from infection.",
    explanation:
      "A home first aid box should contain antiseptic solution, sterile gauze, cotton wool, adhesive plasters, bandages, scissors, and tweezers for safe wound care.",
  },

  // =========================================================================
  // HOME MANAGEMENT — WAEC WASSCE THEORY (2)
  // =========================================================================
  {
    id: "waec-hm-theory-101",
    exam: "waec",
    subject: "home-management",
    year: "2023",
    type: "theory",
    topic: "Family Resource Management",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "(a) Explain what is meant by a family budget. (2 marks)\n(b) State four importance of budgeting in family resource management. (8 marks)",
    hint: "In (a), define a budget as a financial plan for income and expenditure over a period. In (b), think about living within income, prioritizing needs, saving, and reducing family conflict.",
    markingScheme: [
      "Definition: A family budget is a written plan showing how estimated family income will be allocated to expenses and savings over a specific period (2 marks)",
      "Importance 1: Helps the family live within its means and avoid unnecessary debt (2 marks)",
      "Importance 2: Ensures essential needs (food, shelter, health, education) are prioritized over wants (2 marks)",
      "Importance 3: Encourages regular saving for emergencies and future goals (2 marks)",
      "Importance 4: Reduces financial stress and disagreements among family members (2 marks)",
    ],
    sampleAnswer:
      "(a) A family budget is a systematic financial plan that estimates expected family income and allocates it to planned expenditures and savings over a given period (such as a month or year).\n\n(b) Four reasons budgeting is important in family resource management:\n1. Prevents Overspending and Debt: It helps the family track where money goes and live within its available income.\n2. Prioritizes Needs over Wants: Essential items like food, rent, school fees, and healthcare are catered for before luxuries.\n3. Promotes Savings: A good budget sets aside a fixed portion of income for emergencies and long-term goals.\n4. Reduces Family Conflict: Openly planning finances together promotes transparency and harmony among family members.",
  },
  {
    id: "waec-hm-theory-102",
    exam: "waec",
    subject: "home-management",
    year: "2022",
    type: "theory",
    topic: "Nutrition & Meal Planning",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "Explain five factors to consider when planning meals for a family.",
    hint: "Consider nutritional needs/age, family income, foods in season, cooking facilities/time, and cultural/religious preferences.",
    markingScheme: [
      "Age, sex, health status, and occupation of family members (e.g., growing children, pregnant women, manual workers) (2 marks)",
      "Family income/budget so meals remain affordable without sacrificing nutrition (2 marks)",
      "Foods in season, which are fresher, cheaper, and more nutritious (2 marks)",
      "Time, energy, and kitchen equipment available to prepare the meal (2 marks)",
      "Food likes, dislikes, allergies, and cultural or religious dietary laws (2 marks)",
    ],
    sampleAnswer:
      "Five factors to consider when planning family meals are:\n1. Nutritional Needs of Family Members: Meals must match the age, health, and activity level of members—for example, extra protein for growing children and iron/calcium for pregnant women.\n2. Family Income: The menu should fit the food budget by choosing affordable, nutritious local substitutes when expensive items are out of reach.\n3. Foods in Season: Seasonal fruits, vegetables, and staples are fresher, tastier, and more economical.\n4. Available Time and Equipment: Working parents may plan quick-cooking or batch-cooked meals suited to their stove, freezer, and blender.\n5. Cultural, Religious, and Personal Preferences: Meals should respect religious restrictions, food allergies, and family tastes to avoid waste.",
  },

  // =========================================================================
  // HOME MANAGEMENT — NECO SSCE THEORY (2)
  // =========================================================================
  {
    id: "neco-hm-theory-101",
    exam: "neco",
    subject: "home-management",
    year: "2023",
    type: "theory",
    topic: "Consumer Education",
    difficulty: "easy",
    maxMarks: 10,
    question:
      "(a) State four rights of a consumer. (4 marks)\n(b) Explain three wise shopping practices a homemaker should adopt. (6 marks)",
    hint: "Consumer rights include safety, information, choice, and redress. Wise shopping includes making a shopping list, comparing prices, and checking expiry dates.",
    markingScheme: [
      "Right 1: Right to safety (protection from hazardous goods) (1 mark)",
      "Right 2: Right to be informed (accurate labels, weights, expiry dates, and prices) (1 mark)",
      "Right 3: Right to choose from a variety of goods at fair prices (1 mark)",
      "Right 4: Right to be heard and seek redress for faulty goods (1 mark)",
      "Practice 1: Preparing and sticking to a shopping list to avoid impulse buying (2 marks)",
      "Practice 2: Checking expiry dates, NAFDAC/SON marks, and net weights before paying (2 marks)",
      "Practice 3: Comparing prices and quality across shops and buying in bulk when economical (2 marks)",
    ],
    sampleAnswer:
      "(a) Four rights of a consumer are:\n1. The right to safety (protection against goods harmful to health or life).\n2. The right to be informed (honest labelling, ingredients, and pricing).\n3. The right to choose from competing products at fair prices.\n4. The right to redress (compensation or replacement for defective goods).\n\n(b) Three wise shopping practices:\n1. Make a Shopping List: Writing down needed items in advance prevents impulse buying.\n2. Inspect Labels and Expiry Dates: Always check manufacturing/expiry dates, seal integrity, and NAFDAC or SON certification.\n3. Compare Prices and Quality: Shopping around or buying non-perishables in bulk saves money without compromising quality.",
  },
  {
    id: "neco-hm-theory-102",
    exam: "neco",
    subject: "home-management",
    year: "2022",
    type: "theory",
    topic: "Safety & First Aid in the Home",
    difficulty: "easy",
    maxMarks: 10,
    question:
      "State five safety precautions that should be observed in the home to prevent accidents.",
    hint: "Cover kitchen safety, electrical safety, storage of medicines/chemicals, floor surfaces, and sharp objects.",
    markingScheme: [
      "Keep floors dry and free of clutter or loose rugs to prevent slips and falls (2 marks)",
      "Store medicines, bleach, kerosene, and pesticides in locked/high cabinets out of children's reach and in labelled containers (2 marks)",
      "Turn pot handles inward on stoves and keep matches/lighters away from children (2 marks)",
      "Avoid overloading electrical sockets, repair frayed cords, and never touch switches with wet hands (2 marks)",
      "Keep sharp knives, scissors, and broken glass safely stored or disposed of properly (2 marks)",
    ],
    sampleAnswer:
      "Five safety precautions to prevent accidents in the home are:\n1. Keep Floors Dry and Clear: Wipe up spills immediately and remove toys or trailing cables from walkways to prevent falls.\n2. Safe Storage of Chemicals and Drugs: Store medicines, detergents, bleach, and insecticides in labelled containers locked away from children.\n3. Kitchen Precaution: Turn pot handles inward on cookers and use dry oven gloves when handling hot pans to prevent burns and scalds.\n4. Electrical Safety: Avoid overloading sockets, replace damaged cords promptly, and never operate electrical appliances with wet hands.\n5. Safe Handling of Sharp Objects: Store knives in a knife block or high drawer and wrap broken glass in thick paper before disposal.",
  },
];
