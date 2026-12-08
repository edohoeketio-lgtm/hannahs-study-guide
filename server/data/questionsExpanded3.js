/**
 * Expanded Question Bank Part 3 for Hannah's Study Guide
 * Subjects: Civic Education (25), Digital Technology (25), Home Management (25)
 * Total: 75 authentic Nigerian WAEC WASSCE, NECO SSCE, and JAMB UTME MCQs.
 */

export const EXPANDED_3_QUESTIONS = [
  // =========================================================================
  // CIVIC EDUCATION (25 Questions: 15 WAEC MCQ, 10 NECO MCQ)
  // =========================================================================

  {
    id: "waec-civ-201",
    exam: "waec",
    subject: "civic-education",
    year: "2023",
    type: "mcq",
    topic: "Nigerian Constitution",
    difficulty: "medium",
    question:
      "Under the 1999 Constitution of the Federal Republic of Nigeria (as amended), which chapter guarantees the Fundamental Human Rights of citizens?",
    options: {
      A: "Chapter II",
      B: "Chapter IV",
      C: "Chapter VI",
      D: "Chapter VIII",
    },
    correctAnswer: "B",
    hint: "Chapter II covers Fundamental Objectives and Directive Principles of State Policy. Which chapter comes two sections later to cover enforceable rights?",
    explanation:
      "Chapter IV (Sections 33–46) of the 1999 Nigerian Constitution sets out enforceable Fundamental Human Rights, including the right to life, dignity, personal liberty, and fair hearing.",
  },
  {
    id: "waec-civ-202",
    exam: "waec",
    subject: "civic-education",
    year: "2022",
    type: "mcq",
    topic: "Human Rights",
    difficulty: "easy",
    question:
      "Which of the following circumstances can legally justify the restriction of a citizen's right to freedom of movement in Nigeria?",
    options: {
      A: "Belonging to an opposition political party",
      B: "Declaration of a state of emergency or curfew for public safety",
      C: "Expressing a dissenting opinion in a newspaper",
      D: "Practising a minority religion",
    },
    correctAnswer: "B",
    hint: "Fundamental rights are not absolute; the constitution allows derogation when public order, safety, or health is threatened.",
    explanation:
      "Section 45 of the 1999 Constitution permits temporary restrictions on certain rights, such as freedom of movement, during a state of emergency, curfew, or lawful detention in the interest of public safety and order.",
  },
  {
    id: "waec-civ-203",
    exam: "waec",
    subject: "civic-education",
    year: "2021",
    type: "mcq",
    topic: "Rule of Law",
    difficulty: "medium",
    question:
      "According to A.V. Dicey's formulation of the Rule of Law, which principle states that no person can be punished except for a distinct breach of law established before an ordinary court?",
    options: {
      A: "Supremacy of the law",
      B: "Parliamentary sovereignty",
      C: "Executive immunity",
      D: "Judicial activism",
    },
    correctAnswer: "A",
    hint: "Dicey outlined three pillars: supremacy of regular law over arbitrary power, equality before the law, and protection of rights through judicial decisions.",
    explanation:
      "Supremacy of the law means the law rules above every individual and government official; no one can be arbitrarily arrested or punished unless found guilty of violating an existing law in a regular court.",
  },
  {
    id: "waec-civ-204",
    exam: "waec",
    subject: "civic-education",
    year: "2023",
    type: "mcq",
    topic: "Traffic Regulations & FRSC",
    difficulty: "easy",
    question:
      "In Nigeria, which federal agency is primarily responsible for enforcing traffic laws, clearing road obstructions, and educating motorists on highway safety?",
    options: {
      A: "NSCDC",
      B: "FRSC",
      C: "NAPTIP",
      D: "FERMA",
    },
    correctAnswer: "B",
    hint: "Look at the acronym whose full name ends with 'Safety Corps'.",
    explanation:
      "The Federal Road Safety Corps (FRSC), established in 1988, is mandated to prevent and minimize road traffic crashes, enforce traffic regulations, and conduct road safety education in Nigeria.",
  },
  {
    id: "waec-civ-205",
    exam: "waec",
    subject: "civic-education",
    year: "2020",
    type: "mcq",
    topic: "Traffic Regulations & FRSC",
    difficulty: "medium",
    question:
      "On Nigerian highways, a triangular road sign with a red border and white background is generally used to convey what type of message?",
    options: {
      A: "Mandatory instruction",
      B: "Information and direction",
      C: "Warning of a hazard ahead",
      D: "Prohibition of entry",
    },
    correctAnswer: "C",
    hint: "Circular signs give commands or prohibitions, rectangular signs give information, and triangles alert drivers to upcoming dangers.",
    explanation:
      "Triangular signs with a red border are warning signs (e.g., sharp bend, pedestrian crossing, or slippery road ahead) designed to alert drivers to potential hazards.",
  },
  {
    id: "waec-civ-206",
    exam: "waec",
    subject: "civic-education",
    year: "2022",
    type: "mcq",
    topic: "Human Trafficking & NAPTIP",
    difficulty: "easy",
    question:
      "What does the acronym NAPTIP stand for in Nigeria?",
    options: {
      A: "National Agency for the Prohibition of Trafficking in Persons",
      B: "National Association for the Protection of Trafficked Individuals and Persons",
      C: "Nigerian Authority for Preventing Terrorism and Illegal Passports",
      D: "National Agency for Public Trust and Internal Peace",
    },
    correctAnswer: "A",
    hint: "It is a federal 'Agency' created specifically to prohibit human trafficking.",
    explanation:
      "NAPTIP stands for the National Agency for the Prohibition of Trafficking in Persons, established in 2003 to investigate, prosecute traffickers, and rehabilitate victims.",
  },
  {
    id: "waec-civ-207",
    exam: "waec",
    subject: "civic-education",
    year: "2021",
    type: "mcq",
    topic: "Human Trafficking & NAPTIP",
    difficulty: "medium",
    question:
      "Which of the following is a major socio-economic root cause of human trafficking in Nigeria?",
    options: {
      A: "High literacy rate among rural youths",
      B: "Poverty, unemployment, and deceptive promises of greener pastures",
      C: "Strict enforcement of border immigration laws",
      D: "Overabundance of skilled technical jobs",
    },
    correctAnswer: "B",
    hint: "Traffickers exploit vulnerability and desperation for better livelihoods.",
    explanation:
      "Poverty, youth unemployment, greed, and lack of awareness make vulnerable individuals susceptible to traffickers who lure them with false promises of lucrative jobs or education abroad.",
  },
  {
    id: "waec-civ-208",
    exam: "waec",
    subject: "civic-education",
    year: "2023",
    type: "mcq",
    topic: "Drug Abuse & NDLEA",
    difficulty: "easy",
    question:
      "Which Nigerian agency is charged with eliminating the growing, processing, manufacturing, and trafficking of illicit drugs?",
    options: {
      A: "NAFDAC",
      B: "NDLEA",
      C: "SON",
      D: "EFCC",
    },
    correctAnswer: "B",
    hint: "NAFDAC regulates legitimate food and drugs, while this agency enforces laws against narcotics and illicit drug trafficking.",
    explanation:
      "The National Drug Law Enforcement Agency (NDLEA) is responsible for combating illicit drug production, trafficking, and abuse across Nigeria.",
  },
  {
    id: "waec-civ-209",
    exam: "waec",
    subject: "civic-education",
    year: "2019",
    type: "mcq",
    topic: "Drug Abuse & NDLEA",
    difficulty: "medium",
    question:
      "Taking a prescribed antibiotic beyond the recommended dosage or using another person's prescription is best described as:",
    options: {
      A: "Drug trafficking",
      B: "Drug abuse",
      C: "Drug synthesis",
      D: "Immunization",
    },
    correctAnswer: "B",
    hint: "Any use of a drug in a manner that deviates from approved medical or social patterns counts as misuse or abuse.",
    explanation:
      "Drug abuse refers to the habitual or improper use of any legal or illegal substance, including self-medication, taking expired drugs, or exceeding prescribed dosages.",
  },
  {
    id: "waec-civ-210",
    exam: "waec",
    subject: "civic-education",
    year: "2022",
    type: "mcq",
    topic: "Cultism",
    difficulty: "medium",
    question:
      "Which of the following is a direct consequence of cultism in Nigerian tertiary institutions?",
    options: {
      A: "Improved academic research output",
      B: "Loss of lives, expulsion from school, and disruption of the academic calendar",
      C: "Increased foreign direct investment in universities",
      D: "Strengthened student-lecturer mentorship",
    },
    correctAnswer: "B",
    hint: "Think about how violent rival clashes affect students' safety and educational continuity.",
    explanation:
      "Cultism leads to violent clashes, loss of lives, psychological trauma, expulsion of students, and frequent closures of schools that disrupt the academic calendar.",
  },
  {
    id: "waec-civ-211",
    exam: "waec",
    subject: "civic-education",
    year: "2020",
    type: "mcq",
    topic: "Interpersonal Relationships",
    difficulty: "easy",
    question:
      "Which quality is most essential for resolving conflicts peacefully in interpersonal relationships?",
    options: {
      A: "Intolerance and rigidity",
      B: "Active listening, empathy, and mutual respect",
      C: "Spreading rumours to gain support",
      D: "Refusing to communicate",
    },
    correctAnswer: "B",
    hint: "Healthy conflict resolution requires understanding the other person's perspective.",
    explanation:
      "Active listening, empathy, patience, and mutual respect allow parties to understand each other's concerns and reach a peaceful compromise.",
  },
  {
    id: "waec-civ-212",
    exam: "waec",
    subject: "civic-education",
    year: "2023",
    type: "mcq",
    topic: "Democracy & Political Apathy",
    difficulty: "medium",
    question:
      "Political apathy in a democratic society is best defined as:",
    options: {
      A: "Active participation in political rallies and campaigns",
      B: "Lack of interest or indifference by citizens toward political activities and governance",
      C: "Switching membership from one political party to another",
      D: "Contesting an election as an independent candidate",
    },
    correctAnswer: "B",
    hint: "The word 'apathy' means a lack of feeling, emotion, or interest.",
    explanation:
      "Political apathy is the indifference or withdrawal of citizens from political processes such as voter registration, voting, attending rallies, or holding leaders accountable.",
  },
  {
    id: "waec-civ-213",
    exam: "waec",
    subject: "civic-education",
    year: "2021",
    type: "mcq",
    topic: "Democracy & Political Apathy",
    difficulty: "medium",
    question:
      "Which of the following is a major cause of voter apathy during elections in Nigeria?",
    options: {
      A: "Transparent counting of ballot papers",
      B: "Electoral violence, vote-buying, and unfulfilled campaign promises",
      C: "Early arrival of electoral materials at polling units",
      D: "Widespread voter education campaigns",
    },
    correctAnswer: "B",
    hint: "Citizens lose trust in the ballot box when elections feel unsafe or rigged.",
    explanation:
      "Electoral violence, rigging, vote-buying, and bad governance discourage citizens from participating in elections because they feel their votes will not count.",
  },
  {
    id: "waec-civ-214",
    exam: "waec",
    subject: "civic-education",
    year: "2022",
    type: "mcq",
    topic: "Nigerian Constitution",
    difficulty: "hard",
    question:
      "In Nigeria's federal system, matters on which both the Federal Government and State Governments can legislate are placed on the:",
    options: {
      A: "Exclusive Legislative List",
      B: "Concurrent Legislative List",
      C: "Residual Legislative List",
      D: "Judicial Review List",
    },
    correctAnswer: "B",
    hint: "The word 'concurrent' means happening at the same time or shared between two levels.",
    explanation:
      "Under the 1999 Constitution, the Concurrent Legislative List contains items (such as education, health, and agriculture) on which both the National Assembly and State Houses of Assembly can make laws, with federal law prevailing in case of conflict.",
  },
  {
    id: "waec-civ-215",
    exam: "waec",
    subject: "civic-education",
    year: "2024",
    type: "mcq",
    topic: "Rule of Law",
    difficulty: "medium",
    question:
      "Which of the following practices directly undermines the principle of equality before the law?",
    options: {
      A: "Granting legal aid to indigent defendants",
      B: "Selective prosecution where influential offenders escape justice",
      C: "Publicly publishing court judgements",
      D: "Allowing appeals to a higher court",
    },
    correctAnswer: "B",
    hint: "Equality before the law means the law applies the same way to rich and poor, ruler and citizen alike.",
    explanation:
      "Selective prosecution violates equality before the law because it shields privileged or influential individuals from accountability while punishing ordinary citizens for similar offences.",
  },
  {
    id: "neco-civ-216",
    exam: "neco",
    subject: "civic-education",
    year: "2023",
    type: "mcq",
    topic: "Nigerian Constitution",
    difficulty: "easy",
    question:
      "By which method can a foreigner who has lived lawfully in Nigeria for at least 15 years and demonstrated good character acquire Nigerian citizenship?",
    options: {
      A: "Citizenship by birth",
      B: "Citizenship by registration",
      C: "Citizenship by naturalization",
      D: "Honorary citizenship",
    },
    correctAnswer: "C",
    hint: "Registration is typically for foreign spouses or persons of Nigerian descent; a 15-year residency route requires a Certificate of ____.",
    explanation:
      "Section 27 of the 1999 Nigerian Constitution provides for citizenship by naturalization for foreigners who meet residency (15 years), good character, language, and integration requirements.",
  },
  {
    id: "neco-civ-217",
    exam: "neco",
    subject: "civic-education",
    year: "2022",
    type: "mcq",
    topic: "Human Rights",
    difficulty: "medium",
    question:
      "Under Nigerian law, a person arrested or detained must be informed of the reason for arrest in a language they understand and brought before a court within a reasonable time, typically:",
    options: {
      A: "24 to 48 hours",
      B: "7 to 14 days",
      C: "30 days",
      D: "90 days",
    },
    correctAnswer: "A",
    hint: "Section 35(5) of the 1999 Constitution specifies one day if a court is within 40 km, or two days otherwise.",
    explanation:
      "Section 35(5) of the 1999 Constitution defines a 'reasonable time' as 24 hours where a court of competent jurisdiction is within 40 kilometres, or 48 hours (or longer if considered reasonable) in other cases.",
  },
  {
    id: "neco-civ-218",
    exam: "neco",
    subject: "civic-education",
    year: "2021",
    type: "mcq",
    topic: "Traffic Regulations & FRSC",
    difficulty: "easy",
    question:
      "Which of the following is an offence under Nigerian traffic regulations?",
    options: {
      A: "Wearing a seat belt while driving",
      B: "Using a handheld mobile phone while driving",
      C: "Obeying zebra crossing markings",
      D: "Carrying a valid driver's licence",
    },
    correctAnswer: "B",
    hint: "Identify the behaviour that distracts the driver and increases accident risk.",
    explanation:
      "Using a handheld phone while driving distracts the driver's attention and is a punishable traffic offence enforced by the FRSC.",
  },
  {
    id: "neco-civ-219",
    exam: "neco",
    subject: "civic-education",
    year: "2023",
    type: "mcq",
    topic: "Cultism",
    difficulty: "easy",
    question:
      "Which preventive measure is most effective in curbing cultism among secondary and university students?",
    options: {
      A: "Encouraging secret initiation ceremonies",
      B: "Strong moral upbringing, guidance counselling, and strict enforcement of anti-cult laws",
      C: "Reducing security patrols on campuses",
      D: "Abolishing student clubs and sports",
    },
    correctAnswer: "B",
    hint: "Prevention combines family values, school mentorship, and clear legal deterrence.",
    explanation:
      "Effective prevention of cultism requires sound moral upbringing, active guidance and counselling, youth empowerment, and firm enforcement of campus and statutory anti-cult laws.",
  },
  {
    id: "neco-civ-220",
    exam: "neco",
    subject: "civic-education",
    year: "2020",
    type: "mcq",
    topic: "Drug Abuse & NDLEA",
    difficulty: "medium",
    question:
      "Which of the following is a psychological symptom commonly associated with chronic drug abuse?",
    options: {
      A: "Consistent emotional stability",
      B: "Hallucinations, paranoia, and severe mood swings",
      C: "Enhanced short-term memory retention",
      D: "Improved decision-making under stress",
    },
    correctAnswer: "B",
    hint: "Psychoactive substances alter brain chemistry, perception, and mood.",
    explanation:
      "Chronic drug abuse disrupts normal brain function, frequently causing hallucinations, paranoia, anxiety, depression, and erratic mood swings.",
  },
  {
    id: "neco-civ-221",
    exam: "neco",
    subject: "civic-education",
    year: "2022",
    type: "mcq",
    topic: "Human Trafficking & NAPTIP",
    difficulty: "medium",
    question:
      "Which international convention complements Nigeria's NAPTIP Act in combating cross-border trafficking of women and children?",
    options: {
      A: "Kyoto Protocol",
      B: "Palermo Protocol (UN Protocol to Prevent, Suppress and Punish Trafficking in Persons)",
      C: "Bretton Woods Agreement",
      D: "Geneva Tariff Accord",
    },
    correctAnswer: "B",
    hint: "This UN protocol supplements the Convention against Transnational Organized Crime.",
    explanation:
      "The Palermo Protocol (2000) is the primary United Nations instrument defining and criminalizing human trafficking, especially of women and children, and Nigeria is a state party.",
  },
  {
    id: "neco-civ-222",
    exam: "neco",
    subject: "civic-education",
    year: "2021",
    type: "mcq",
    topic: "Interpersonal Relationships",
    difficulty: "medium",
    question:
      "A relationship between citizens and government agencies built on trust, transparency, and civic responsibility is an example of:",
    options: {
      A: "Platonic relationship",
      B: "Inter-communal relationship",
      C: "Civic/institutional relationship",
      D: "Kinship relationship",
    },
    correctAnswer: "C",
    hint: "It involves individuals interacting with public institutions in their role as citizens.",
    explanation:
      "Civic relationships govern how citizens interact with public institutions and the state, grounded in rights, duties, accountability, and mutual trust.",
  },
  {
    id: "neco-civ-223",
    exam: "neco",
    subject: "civic-education",
    year: "2024",
    type: "mcq",
    topic: "Democracy & Political Apathy",
    difficulty: "easy",
    question:
      "Which body is constitutionally mandated to organize, undertake, and supervise federal and state elections in Nigeria?",
    options: {
      A: "SIEC",
      B: "INEC",
      C: "NOA",
      D: "Code of Conduct Bureau",
    },
    correctAnswer: "B",
    hint: "Its full name begins with 'Independent National'.",
    explanation:
      "The Independent National Electoral Commission (INEC) is established by the 1999 Constitution to register political parties, maintain the voter register, and conduct presidential, National Assembly, governorship, and State Assembly elections.",
  },
  {
    id: "neco-civ-224",
    exam: "neco",
    subject: "civic-education",
    year: "2023",
    type: "mcq",
    topic: "Rule of Law",
    difficulty: "hard",
    question:
      "Which legal writ compels a detaining authority to produce a detained person in court to justify the legality of their detention?",
    options: {
      A: "Writ of Mandamus",
      B: "Writ of Habeas Corpus",
      C: "Writ of Certiorari",
      D: "Writ of Quo Warranto",
    },
    correctAnswer: "B",
    hint: "The Latin phrase literally translates to 'you shall have the body'.",
    explanation:
      "Habeas corpus protects personal liberty by requiring authorities to bring a detainee before a judge and show lawful cause for the detention.",
  },
  {
    id: "neco-civ-225",
    exam: "neco",
    subject: "civic-education",
    year: "2022",
    type: "mcq",
    topic: "Democracy & Political Apathy",
    difficulty: "medium",
    question:
      "Which of the following is an essential pillar of a functional constitutional democracy?",
    options: {
      A: "Censorship of all independent media",
      B: "Periodic free and fair elections, an independent judiciary, and a free press",
      C: "Lifetime tenure for elected executives",
      D: "Prohibition of civil society organizations",
    },
    correctAnswer: "B",
    hint: "Democracy thrives on accountability, choice, and institutional checks.",
    explanation:
      "A functional democracy depends on periodic credible elections, judicial independence, press freedom, rule of law, and active civil society participation.",
  },

  // =========================================================================
  // DIGITAL TECHNOLOGY (25 Questions: 15 WAEC MCQ, 10 JAMB MCQ)
  // =========================================================================

  {
    id: "waec-dt-201",
    exam: "waec",
    subject: "digital-technology",
    year: "2023",
    type: "mcq",
    topic: "Number Bases",
    difficulty: "medium",
    question:
      "Convert the binary number 110101₂ to base 10 (decimal).",
    options: {
      A: "45",
      B: "51",
      C: "53",
      D: "57",
    },
    correctAnswer: "C",
    hint: "Multiply each bit by its corresponding power of 2 from right to left (2⁰, 2¹, 2², 2³, 2⁴, 2⁵).",
    explanation:
      "110101₂ = (1×2⁵) + (1×2⁴) + (0×2³) + (1×2²) + (0×2¹) + (1×2⁰) = 32 + 16 + 0 + 4 + 0 + 1 = 53₁₀.",
  },
  {
    id: "waec-dt-202",
    exam: "waec",
    subject: "digital-technology",
    year: "2022",
    type: "mcq",
    topic: "Number Bases",
    difficulty: "medium",
    question:
      "What is the hexadecimal equivalent of the binary number 10111100₂?",
    options: {
      A: "AC₁₆",
      B: "BC₁₆",
      C: "BD₁₆",
      D: "CB₁₆",
    },
    correctAnswer: "B",
    hint: "Split the 8-bit binary number into two 4-bit nibbles: 1011 and 1100.",
    explanation:
      "Group into 4-bit nibbles: 1011₂ = 11₁₀ = B₁₆, and 1100₂ = 12₁₀ = C₁₆. Combining them gives BC₁₆.",
  },
  {
    id: "waec-dt-203",
    exam: "waec",
    subject: "digital-technology",
    year: "2021",
    type: "mcq",
    topic: "Logic Gates",
    difficulty: "easy",
    question:
      "Which logic gate outputs HIGH (1) if and only if all of its inputs are HIGH (1)?",
    options: {
      A: "OR gate",
      B: "AND gate",
      C: "XOR gate",
      D: "NOR gate",
    },
    correctAnswer: "B",
    hint: "Think of Boolean multiplication: 1 · 1 = 1, while any 0 makes the product 0.",
    explanation:
      "An AND gate performs logical conjunction: its output is 1 only when every input is 1; otherwise the output is 0.",
  },
  {
    id: "waec-dt-204",
    exam: "waec",
    subject: "digital-technology",
    year: "2023",
    type: "mcq",
    topic: "Logic Gates",
    difficulty: "medium",
    question:
      "A two-input XOR gate receives inputs A = 1 and B = 1. What is its output?",
    options: {
      A: "0",
      B: "1",
      C: "2",
      D: "Undefined",
    },
    correctAnswer: "A",
    hint: "XOR (Exclusive OR) outputs 1 only when the two inputs are different.",
    explanation:
      "An XOR gate outputs 1 when inputs differ (0,1 or 1,0) and outputs 0 when inputs are identical (0,0 or 1,1). Thus, 1 XOR 1 = 0.",
  },
  {
    id: "waec-dt-205",
    exam: "waec",
    subject: "digital-technology",
    year: "2022",
    type: "mcq",
    topic: "DBMS & SQL",
    difficulty: "medium",
    question:
      "In a relational database, which constraint ensures that every record in a table can be uniquely identified and cannot contain NULL values?",
    options: {
      A: "Foreign key",
      B: "Primary key",
      C: "Composite index",
      D: "Default constraint",
    },
    correctAnswer: "B",
    hint: "This key uniquely identifies each row in its own table.",
    explanation:
      "A primary key enforces entity integrity by guaranteeing that every row has a unique, non-NULL identifier.",
  },
  {
    id: "waec-dt-206",
    exam: "waec",
    subject: "digital-technology",
    year: "2020",
    type: "mcq",
    topic: "DBMS & SQL",
    difficulty: "medium",
    question:
      "Which SQL statement is used to retrieve specific columns and rows from a database table?",
    options: {
      A: "INSERT INTO",
      B: "UPDATE",
      C: "SELECT",
      D: "CREATE TABLE",
    },
    correctAnswer: "C",
    hint: "This is the standard Data Query Language (DQL) command in SQL.",
    explanation:
      "The SELECT statement (often paired with FROM and WHERE clauses) queries and returns matching rows and columns from one or more tables.",
  },
  {
    id: "waec-dt-207",
    exam: "waec",
    subject: "digital-technology",
    year: "2023",
    type: "mcq",
    topic: "Networking Topologies",
    difficulty: "easy",
    question:
      "In which network topology are all nodes connected individually to a central switch or hub?",
    options: {
      A: "Bus topology",
      B: "Ring topology",
      C: "Star topology",
      D: "Mesh topology",
    },
    correctAnswer: "C",
    hint: "Visualize cables radiating outward from a single central device.",
    explanation:
      "In a star topology, every workstation connects directly to a central hub or switch, making fault isolation easy though the central device is a single point of failure.",
  },
  {
    id: "waec-dt-208",
    exam: "waec",
    subject: "digital-technology",
    year: "2021",
    type: "mcq",
    topic: "OSI & TCP/IP Models",
    difficulty: "medium",
    question:
      "At which layer of the OSI model do routers operate to forward packets using IP addresses?",
    options: {
      A: "Physical Layer (Layer 1)",
      B: "Data Link Layer (Layer 2)",
      C: "Network Layer (Layer 3)",
      D: "Session Layer (Layer 5)",
    },
    correctAnswer: "C",
    hint: "Switches operate at Layer 2 using MAC addresses; logical addressing and routing happen one layer above.",
    explanation:
      "The Network Layer (Layer 3) handles logical addressing (IPv4/IPv6) and packet routing between different networks, which is the primary function of a router.",
  },
  {
    id: "waec-dt-209",
    exam: "waec",
    subject: "digital-technology",
    year: "2022",
    type: "mcq",
    topic: "Spreadsheets & Formulas",
    difficulty: "medium",
    question:
      "In a spreadsheet such as Microsoft Excel, what is the purpose of writing a cell reference as $B$2 instead of B2?",
    options: {
      A: "To format the cell value as US dollars",
      B: "To make the reference absolute so neither column nor row changes when copied",
      C: "To hide the cell from printing",
      D: "To convert text into a numeric value",
    },
    correctAnswer: "B",
    hint: "The dollar signs lock the column letter and row number during auto-fill.",
    explanation:
      "$B$2 is an absolute cell reference; when a formula containing $B$2 is copied or dragged to other cells, it continues pointing strictly to cell B2.",
  },
  {
    id: "waec-dt-210",
    exam: "waec",
    subject: "digital-technology",
    year: "2023",
    type: "mcq",
    topic: "Spreadsheets & Formulas",
    difficulty: "easy",
    question:
      "Which Excel function counts only the cells within a range that meet a specified condition?",
    options: {
      A: "COUNT",
      B: "COUNTA",
      C: "COUNTIF",
      D: "SUM",
    },
    correctAnswer: "C",
    hint: "The function name combines counting with a conditional 'IF'.",
    explanation:
      "COUNTIF(range, criteria) counts the number of cells in a range that satisfy a given condition, such as scores >= 50.",
  },
  {
    id: "waec-dt-211",
    exam: "waec",
    subject: "digital-technology",
    year: "2020",
    type: "mcq",
    topic: "Cybersecurity",
    difficulty: "easy",
    question:
      "An attacker sends a fraudulent email disguised as a message from a reputable Nigerian bank to trick users into revealing their PIN and password. This attack is called:",
    options: {
      A: "Defragmentation",
      B: "Phishing",
      C: "Overclocking",
      D: "Normalization",
    },
    correctAnswer: "B",
    hint: "Think of 'fishing' for sensitive credentials using fake bait.",
    explanation:
      "Phishing is a social engineering attack that uses deceptive emails, SMS, or websites impersonating trusted organizations to steal login credentials or financial details.",
  },
  {
    id: "waec-dt-212",
    exam: "waec",
    subject: "digital-technology",
    year: "2022",
    type: "mcq",
    topic: "Cloud Computing",
    difficulty: "medium",
    question:
      "Using a web-based email service like Gmail or an online office suite directly in a browser without installing or managing the underlying servers or software is an example of:",
    options: {
      A: "IaaS (Infrastructure as a Service)",
      B: "PaaS (Platform as a Service)",
      C: "SaaS (Software as a Service)",
      D: "BIOS (Basic Input/Output System)",
    },
    correctAnswer: "C",
    hint: "End-users consume ready-to-use applications over the internet.",
    explanation:
      "Software as a Service (SaaS) delivers complete, provider-managed applications over the internet, accessed via a web browser or lightweight client.",
  },
  {
    id: "waec-dt-213",
    exam: "waec",
    subject: "digital-technology",
    year: "2021",
    type: "mcq",
    topic: "SDLC",
    difficulty: "medium",
    question:
      "In the System Development Life Cycle (SDLC), which phase involves gathering user requirements and studying whether the proposed system is technically and economically viable?",
    options: {
      A: "Maintenance and support",
      B: "Feasibility study and requirements analysis",
      C: "Deployment and cutover",
      D: "Unit testing",
    },
    correctAnswer: "B",
    hint: "Before designing or coding software, teams first determine what is needed and whether it is practical to build.",
    explanation:
      "Feasibility study and requirements analysis occur at the start of the SDLC to define user needs and evaluate technical, economic, operational, and schedule viability.",
  },
  {
    id: "waec-dt-214",
    exam: "waec",
    subject: "digital-technology",
    year: "2023",
    type: "mcq",
    topic: "Web Basics",
    difficulty: "easy",
    question:
      "In web development, which technology is primarily used to define the visual presentation, layout, colours, and fonts of an HTML document?",
    options: {
      A: "SQL",
      B: "CSS",
      C: "FTP",
      D: "SMTP",
    },
    correctAnswer: "B",
    hint: "HTML provides structure; this acronym stands for Cascading Style Sheets.",
    explanation:
      "Cascading Style Sheets (CSS) controls the visual styling and layout of web pages, separating presentation from HTML document structure.",
  },
  {
    id: "waec-dt-215",
    exam: "waec",
    subject: "digital-technology",
    year: "2024",
    type: "mcq",
    topic: "Cybersecurity",
    difficulty: "medium",
    question:
      "In the CIA triad of information security, what does the 'I' stand for?",
    options: {
      A: "Internet",
      B: "Integrity",
      C: "Integration",
      D: "Indexing",
    },
    correctAnswer: "B",
    hint: "The three core goals protect data from unauthorized viewing, unauthorized modification, and downtime.",
    explanation:
      "The CIA triad stands for Confidentiality, Integrity, and Availability. Integrity ensures that data remains accurate, complete, and unaltered by unauthorized parties.",
  },
  {
    id: "jamb-dt-216",
    exam: "jamb",
    subject: "digital-technology",
    year: "2023",
    type: "mcq",
    topic: "Number Bases",
    difficulty: "medium",
    question:
      "Perform the binary addition: 1011₂ + 0110₂.",
    options: {
      A: "10001₂",
      B: "10011₂",
      C: "11001₂",
      D: "10101₂",
    },
    correctAnswer: "A",
    hint: "Remember that in binary, 1 + 1 = 0 with a carry of 1 (10₂). You can also check in base 10: 11 + 6 = 17.",
    explanation:
      "Adding column by column from right: 1+0=1; 1+1=10 (write 0, carry 1); 0+1+1=10 (write 0, carry 1); 1+0+1=10 (write 0, carry 1). Result: 10001₂ (which equals 17₁₀ = 11 + 6).",
  },
  {
    id: "jamb-dt-217",
    exam: "jamb",
    subject: "digital-technology",
    year: "2022",
    type: "mcq",
    topic: "Logic Gates",
    difficulty: "hard",
    question:
      "Which pair of logic gates are known as 'universal gates' because any other Boolean logic function can be constructed using only one type of them?",
    options: {
      A: "AND and OR",
      B: "NAND and NOR",
      C: "XOR and XNOR",
      D: "NOT and BUFFER",
    },
    correctAnswer: "B",
    hint: "Both gates combine a basic operation with inversion (NOT).",
    explanation:
      "NAND and NOR are universal gates because NOT, AND, OR, and all complex combinational circuits can be built exclusively from NAND gates or exclusively from NOR gates.",
  },
  {
    id: "jamb-dt-218",
    exam: "jamb",
    subject: "digital-technology",
    year: "2021",
    type: "mcq",
    topic: "OSI & TCP/IP Models",
    difficulty: "medium",
    question:
      "Which protocol is used to automatically translate human-readable domain names (such as www.waec.org.ng) into IP addresses?",
    options: {
      A: "DHCP",
      B: "DNS",
      C: "ARP",
      D: "ICMP",
    },
    correctAnswer: "B",
    hint: "Think of it as the 'phonebook' of the internet — Domain Name ____.",
    explanation:
      "The Domain Name System (DNS) resolves domain names into numerical IP addresses so browsers and network services can locate servers.",
  },
  {
    id: "jamb-dt-219",
    exam: "jamb",
    subject: "digital-technology",
    year: "2023",
    type: "mcq",
    topic: "DBMS & SQL",
    difficulty: "hard",
    question:
      "In database normalization, what is the primary requirement for a table to be in First Normal Form (1NF)?",
    options: {
      A: "All non-key attributes are transitively dependent on the primary key",
      B: "Every column contains atomic (indivisible) values and there are no repeating groups",
      C: "Every determinant is a candidate key",
      D: "All foreign keys are removed from the table",
    },
    correctAnswer: "B",
    hint: "1NF eliminates multi-valued cells and repeating columns.",
    explanation:
      "A relation is in First Normal Form (1NF) when each attribute holds only single, atomic values and each record is unique without repeating groups.",
  },
  {
    id: "jamb-dt-220",
    exam: "jamb",
    subject: "digital-technology",
    year: "2022",
    type: "mcq",
    topic: "Networking Topologies",
    difficulty: "medium",
    question:
      "Which network topology provides the highest fault tolerance because every device has a dedicated point-to-point link to every other device, though at high cabling cost?",
    options: {
      A: "Bus topology",
      B: "Full mesh topology",
      C: "Ring topology",
      D: "Tree topology",
    },
    correctAnswer: "B",
    hint: "With N nodes, this topology uses N(N - 1)/2 links for maximum redundancy.",
    explanation:
      "A full mesh topology connects every node directly to all other nodes, eliminating single points of failure and maximizing redundancy at the expense of higher installation and cabling costs.",
  },
  {
    id: "jamb-dt-221",
    exam: "jamb",
    subject: "digital-technology",
    year: "2020",
    type: "mcq",
    topic: "Spreadsheets & Formulas",
    difficulty: "medium",
    question:
      "If cell A1 = 10, A2 = 20, A3 = 30, and A4 = 40, what value does the formula =AVERAGE(A1:A4) return?",
    options: {
      A: "20",
      B: "25",
      C: "30",
      D: "100",
    },
    correctAnswer: "B",
    hint: "Add the four numbers together and divide by 4.",
    explanation:
      "The sum of A1:A4 is 10 + 20 + 30 + 40 = 100. Dividing by 4 values gives an arithmetic mean of 25.",
  },
  {
    id: "jamb-dt-222",
    exam: "jamb",
    subject: "digital-technology",
    year: "2023",
    type: "mcq",
    topic: "Cloud Computing",
    difficulty: "medium",
    question:
      "Which cloud deployment model combines an organization's on-premises private cloud with third-party public cloud services, allowing data and applications to move between them?",
    options: {
      A: "Community cloud",
      B: "Hybrid cloud",
      C: "Personal cloud",
      D: "Distributed mainframe",
    },
    correctAnswer: "B",
    hint: "A mix of two distinct environments is called a ____.",
    explanation:
      "A hybrid cloud integrates private and public cloud infrastructures so sensitive workloads can stay on-premises while elastic workloads burst to the public cloud.",
  },
  {
    id: "jamb-dt-223",
    exam: "jamb",
    subject: "digital-technology",
    year: "2021",
    type: "mcq",
    topic: "SDLC",
    difficulty: "easy",
    question:
      "Which software development methodology delivers working software in short, iterative cycles (sprints) with frequent customer feedback?",
    options: {
      A: "Waterfall model",
      B: "Agile methodology",
      C: "Big Bang model",
      D: "Batch processing",
    },
    correctAnswer: "B",
    hint: "Unlike the rigid sequential Waterfall approach, this approach emphasizes adaptability and iterative sprints.",
    explanation:
      "Agile methodology breaks development into short iterations (sprints), enabling continuous testing, stakeholder feedback, and rapid adaptation to changing requirements.",
  },
  {
    id: "jamb-dt-224",
    exam: "jamb",
    subject: "digital-technology",
    year: "2024",
    type: "mcq",
    topic: "Web Basics",
    difficulty: "medium",
    question:
      "What is the main difference between HTTP and HTTPS?",
    options: {
      A: "HTTPS is used only for video streaming",
      B: "HTTPS encrypts data in transit using TLS/SSL",
      C: "HTTP requires a paid licence while HTTPS does not",
      D: "HTTPS cannot transmit HTML files",
    },
    correctAnswer: "B",
    hint: "The 'S' at the end of HTTPS stands for Secure.",
    explanation:
      "HTTPS (Hypertext Transfer Protocol Secure) wraps HTTP inside TLS/SSL encryption, protecting data confidentiality and integrity between the browser and web server.",
  },
  {
    id: "jamb-dt-225",
    exam: "jamb",
    subject: "digital-technology",
    year: "2022",
    type: "mcq",
    topic: "OSI & TCP/IP Models",
    difficulty: "medium",
    question:
      "Which Transport Layer protocol provides connection-oriented, reliable, and ordered delivery of data using acknowledgements?",
    options: {
      A: "UDP",
      B: "TCP",
      C: "ICMP",
      D: "ARP",
    },
    correctAnswer: "B",
    hint: "Compare TCP and UDP: one is connectionless and fast, while the other uses a three-way handshake and guarantees delivery.",
    explanation:
      "Transmission Control Protocol (TCP) establishes a connection via a three-way handshake, numbers segments, and retransmits lost packets to ensure reliable, ordered delivery.",
  },

  // =========================================================================
  // HOME MANAGEMENT (25 Questions: 15 WAEC MCQ, 10 NECO MCQ)
  // =========================================================================

  {
    id: "waec-hm-201",
    exam: "waec",
    subject: "home-management",
    year: "2023",
    type: "mcq",
    topic: "Family Resource Management",
    difficulty: "easy",
    question:
      "In family resource management, which of the following is classified as a human resource?",
    options: {
      A: "Family savings account",
      B: "Skills, knowledge, and energy of family members",
      C: "Household refrigerator",
      D: "Plot of land",
    },
    correctAnswer: "B",
    hint: "Human resources reside within people themselves, unlike material or financial assets.",
    explanation:
      "Human resources include the innate and acquired attributes of people—such as time, energy, skills, knowledge, and attitudes—whereas money, land, and appliances are non-human (material) resources.",
  },
  {
    id: "waec-hm-202",
    exam: "waec",
    subject: "home-management",
    year: "2022",
    type: "mcq",
    topic: "Family Resource Management",
    difficulty: "medium",
    question:
      "Arrange the steps of the family decision-making process in the correct sequence: (1) Evaluate alternatives, (2) Identify the problem, (3) Choose the best alternative, (4) Gather information.",
    options: {
      A: "2, 4, 1, 3",
      B: "4, 2, 1, 3",
      C: "2, 1, 4, 3",
      D: "1, 2, 3, 4",
    },
    correctAnswer: "A",
    hint: "You must first know what problem you are solving before collecting facts and comparing options.",
    explanation:
      "Sound decision-making begins by identifying the problem (2), gathering relevant information (4), evaluating the alternatives (1), and selecting the best option (3) before acting and reviewing.",
  },
  {
    id: "waec-hm-203",
    exam: "waec",
    subject: "home-management",
    year: "2021",
    type: "mcq",
    topic: "Meal Planning & Nutrition",
    difficulty: "easy",
    question:
      "Kwashiorkor in young children is primarily caused by a severe deficiency of which nutrient?",
    options: {
      A: "Vitamin C",
      B: "Protein",
      C: "Iron",
      D: "Iodine",
    },
    correctAnswer: "B",
    hint: "This condition often occurs after weaning when a child's diet consists mainly of starchy foods.",
    explanation:
      "Kwashiorkor is a form of severe protein-energy malnutrition caused by inadequate protein intake, characterized by oedema (swelling), stunted growth, and discoloured hair.",
  },
  {
    id: "waec-hm-204",
    exam: "waec",
    subject: "home-management",
    year: "2023",
    type: "mcq",
    topic: "Meal Planning & Nutrition",
    difficulty: "medium",
    question:
      "Which factor is most important when planning meals for an elderly person?",
    options: {
      A: "Serving large portions of deep-fried, spicy foods",
      B: "Providing nutrient-dense, easily digestible foods low in excess salt and saturated fat",
      C: "Eliminating dietary fibre completely",
      D: "Serving only one meal per day",
    },
    correctAnswer: "B",
    hint: "Older adults generally have reduced energy needs, slower digestion, and higher risk of hypertension.",
    explanation:
      "Elderly individuals require smaller, nutrient-dense, soft or easily digestible meals rich in calcium, vitamins, and fibre, while limiting excess sodium, sugar, and saturated fats.",
  },
  {
    id: "waec-hm-205",
    exam: "waec",
    subject: "home-management",
    year: "2022",
    type: "mcq",
    topic: "Food Preservation",
    difficulty: "easy",
    question:
      "Sun-drying pepper, okra, and fish preserves them primarily by:",
    options: {
      A: "Increasing enzyme activity",
      B: "Removing moisture needed by spoilage microorganisms to grow",
      C: "Adding artificial colourings",
      D: "Raising the pH of the food",
    },
    correctAnswer: "B",
    hint: "Bacteria and moulds cannot multiply without water.",
    explanation:
      "Dehydration/sun-drying reduces the water activity in food, inhibiting the growth of bacteria, yeasts, and moulds as well as slowing enzymatic spoilage.",
  },
  {
    id: "waec-hm-206",
    exam: "waec",
    subject: "home-management",
    year: "2020",
    type: "mcq",
    topic: "Food Preservation",
    difficulty: "medium",
    question:
      "Pasteurization of milk involves heating it to a controlled temperature for a specific time and then cooling it rapidly in order to:",
    options: {
      A: "Freeze the milk solid",
      B: "Destroy pathogenic microorganisms without ruining flavour and nutrients",
      C: "Remove all butterfat from the milk",
      D: "Ferment lactose into alcohol",
    },
    correctAnswer: "B",
    hint: "Unlike sterilization, pasteurization uses milder heat to keep taste intact while killing harmful bacteria.",
    explanation:
      "Pasteurization (e.g., 72°C for 15 seconds) kills disease-causing bacteria such as Mycobacterium tuberculosis and Salmonella while preserving milk's nutritional value and taste.",
  },
  {
    id: "waec-hm-207",
    exam: "waec",
    subject: "home-management",
    year: "2023",
    type: "mcq",
    topic: "Consumer Rights & Protection",
    difficulty: "easy",
    question:
      "Which Nigerian regulatory agency is responsible for ensuring the safety, quality, and registration of processed foods, drugs, and bottled water?",
    options: {
      A: "FRSC",
      B: "NAFDAC",
      C: "NAPTIP",
      D: "INEC",
    },
    correctAnswer: "B",
    hint: "Look for the agency whose name includes 'Food and Drug Administration and Control'.",
    explanation:
      "The National Agency for Food and Drug Administration and Control (NAFDAC) regulates and controls the manufacture, importation, exportation, distribution, and sale of food, drugs, cosmetics, and packaged water.",
  },
  {
    id: "waec-hm-208",
    exam: "waec",
    subject: "home-management",
    year: "2021",
    type: "mcq",
    topic: "Consumer Rights & Protection",
    difficulty: "medium",
    question:
      "Checking the manufacturing date, expiry date, and ingredient list on a packaged product before buying exercises which consumer right?",
    options: {
      A: "Right to credit",
      B: "Right to be informed",
      C: "Right to monopoly",
      D: "Right to price fixing",
    },
    correctAnswer: "B",
    hint: "Labels give buyers accurate facts so they can make safe choices.",
    explanation:
      "The right to be informed entitles consumers to truthful, complete facts about a product's ingredients, usage, price, and expiry date to prevent deception and harm.",
  },
  {
    id: "waec-hm-209",
    exam: "waec",
    subject: "home-management",
    year: "2022",
    type: "mcq",
    topic: "Laundry & Stain Removal",
    difficulty: "medium",
    question:
      "Why should fresh bloodstains on a cotton garment be soaked in cold water rather than hot water?",
    options: {
      A: "Hot water bleaches cotton fibres instantly",
      B: "Hot water coagulates the protein in blood, setting the stain permanently",
      C: "Cold water melts synthetic threads",
      D: "Blood dissolves only in boiling water",
    },
    correctAnswer: "B",
    hint: "Think about what happens to egg white (another protein) when heated.",
    explanation:
      "Blood is a protein stain. Heat coagulates (cooks) protein molecules and binds them tightly to fabric fibres, whereas cold water helps loosen and dissolve fresh blood.",
  },
  {
    id: "waec-hm-210",
    exam: "waec",
    subject: "home-management",
    year: "2023",
    type: "mcq",
    topic: "Laundry & Stain Removal",
    difficulty: "easy",
    question:
      "Which of the following is the correct first step before washing household laundry?",
    options: {
      A: "Boiling all garments together in one pot",
      B: "Sorting clothes by colour, fabric type, and degree of dirtiness",
      C: "Ironing damp clothes before washing",
      D: "Adding chlorine bleach to coloured silk",
    },
    correctAnswer: "B",
    hint: "Separating whites from colours prevents dye transfer and protects delicate fabrics.",
    explanation:
      "Sorting laundry by colour (whites, light, dark), fibre type (delicate vs. sturdy), and soil level prevents colour bleeding and fabric damage during washing.",
  },
  {
    id: "waec-hm-211",
    exam: "waec",
    subject: "home-management",
    year: "2020",
    type: "mcq",
    topic: "Textiles & Fabrics",
    difficulty: "easy",
    question:
      "Which textile fibre is obtained from the seed pod of a plant and is prized for its breathability and high absorbency in hot climates?",
    options: {
      A: "Nylon",
      B: "Cotton",
      C: "Polyester",
      D: "Acrylic",
    },
    correctAnswer: "B",
    hint: "This natural cellulose fibre is widely used for everyday shirts, bedsheets, and towels.",
    explanation:
      "Cotton is a natural vegetable (cellulose) fibre harvested from the cotton boll; it is soft, absorbent, breathable, and comfortable in warm weather.",
  },
  {
    id: "waec-hm-212",
    exam: "waec",
    subject: "home-management",
    year: "2022",
    type: "mcq",
    topic: "Textiles & Fabrics",
    difficulty: "medium",
    question:
      "When burning a small sample of pure wool or silk in a textile identification test, what characteristic odour is produced?",
    options: {
      A: "Smell of burning paper",
      B: "Smell of burning hair or feathers",
      C: "Sweet chemical/plastic smell",
      D: "Odour of vinegar",
    },
    correctAnswer: "B",
    hint: "Wool and silk are animal protein fibres, similar in composition to human hair.",
    explanation:
      "Animal protein fibres (wool and silk) emit an odour like burning hair or feathers and leave a crushable dark ash, unlike cellulose fibres (burning paper) or synthetics (melting plastic).",
  },
  {
    id: "waec-hm-213",
    exam: "waec",
    subject: "home-management",
    year: "2021",
    type: "mcq",
    topic: "Home Furnishing",
    difficulty: "medium",
    question:
      "In interior decoration, a colour scheme that uses tints, tones, and shades of a single colour (for example, light blue, sky blue, and navy blue) is called:",
    options: {
      A: "Complementary colour scheme",
      B: "Monochromatic colour scheme",
      C: "Triadic colour scheme",
      D: "Split-complementary scheme",
    },
    correctAnswer: "B",
    hint: "The prefix 'mono-' means one, and 'chroma' means colour.",
    explanation:
      "A monochromatic colour scheme relies on variations in lightness and saturation of one hue, creating a calm, unified, and spacious visual effect.",
  },
  {
    id: "waec-hm-214",
    exam: "waec",
    subject: "home-management",
    year: "2023",
    type: "mcq",
    topic: "Safety & First Aid",
    difficulty: "easy",
    question:
      "What is the immediate recommended first aid for a minor thermal burn on the hand from a hot cooking pot?",
    options: {
      A: "Apply butter, toothpaste, or engine oil",
      B: "Cool the burn under cool, clean running water for 10–20 minutes",
      C: "Burst any blisters with a needle immediately",
      D: "Rub ice cubes directly onto the raw skin",
    },
    correctAnswer: "B",
    hint: "Home remedies like butter or toothpaste trap heat and increase infection risk.",
    explanation:
      "Running cool (not ice-cold) clean water over a minor burn for 10–20 minutes dissipates heat, reduces tissue damage, and relieves pain before covering loosely with a sterile non-stick dressing.",
  },
  {
    id: "waec-hm-215",
    exam: "waec",
    subject: "home-management",
    year: "2024",
    type: "mcq",
    topic: "Safety & First Aid",
    difficulty: "medium",
    question:
      "If hot cooking oil catches fire in a frying pan, what is the safest immediate action to extinguish it?",
    options: {
      A: "Pour a bucket of cold water into the pan",
      B: "Turn off the heat source and smother the flames with a metal lid or fire blanket",
      C: "Carry the burning pan outside while running",
      D: "Fan the flames with a kitchen towel",
    },
    correctAnswer: "B",
    hint: "Water turns to steam instantly in hot oil and splashes burning grease everywhere.",
    explanation:
      "Grease fires must never be doused with water. Turning off the burner and sliding a tight-fitting metal lid or fire blanket over the pan cuts off oxygen and safely extinguishes the fire.",
  },
  {
    id: "neco-hm-216",
    exam: "neco",
    subject: "home-management",
    year: "2023",
    type: "mcq",
    topic: "Family Resource Management",
    difficulty: "easy",
    question:
      "A written plan showing expected family income and how it will be allocated to needs and savings over a specific period is called a:",
    options: {
      A: "Inventory",
      B: "Budget",
      C: "Receipt",
      D: "Menu card",
    },
    correctAnswer: "B",
    hint: "It helps a household live within its means and avoid impulsive spending.",
    explanation:
      "A family budget is a financial plan that estimates income and allocates funds across fixed expenses, variable needs, emergencies, and savings.",
  },
  {
    id: "neco-hm-217",
    exam: "neco",
    subject: "home-management",
    year: "2022",
    type: "mcq",
    topic: "Meal Planning & Nutrition",
    difficulty: "medium",
    question:
      "Which vitamin is essential for calcium absorption and bone mineralization, and whose deficiency causes rickets in children?",
    options: {
      A: "Vitamin A",
      B: "Vitamin B1",
      C: "Vitamin D",
      D: "Vitamin K",
    },
    correctAnswer: "C",
    hint: "The skin synthesizes this vitamin upon exposure to early morning sunlight.",
    explanation:
      "Vitamin D regulates calcium and phosphorus absorption for healthy bones and teeth; deficiency leads to rickets (bowed legs and soft bones) in children and osteomalacia in adults.",
  },
  {
    id: "neco-hm-218",
    exam: "neco",
    subject: "home-management",
    year: "2021",
    type: "mcq",
    topic: "Food Preservation",
    difficulty: "easy",
    question:
      "Which preservation method uses high concentrations of sugar to bind water and prevent microbial growth in fruits?",
    options: {
      A: "Pickling",
      B: "Jam and marmalade making",
      C: "Smoking",
      D: "Freezing",
    },
    correctAnswer: "B",
    hint: "Sugar acts as a preservative by osmosis, drawing water out of microorganisms.",
    explanation:
      "Making jams, jellies, and marmalades preserves fruit by boiling it with high sugar concentrations, which lowers available moisture and inhibits bacterial and fungal growth.",
  },
  {
    id: "neco-hm-219",
    exam: "neco",
    subject: "home-management",
    year: "2023",
    type: "mcq",
    topic: "Consumer Rights & Protection",
    difficulty: "medium",
    question:
      "Which Nigerian body sets and enforces quality standards for manufactured industrial and household goods (such as electrical cables and gas cylinders)?",
    options: {
      A: "SON (Standards Organisation of Nigeria)",
      B: "CBN (Central Bank of Nigeria)",
      C: "NIMC (National Identity Management Commission)",
      D: "JAMB",
    },
    correctAnswer: "A",
    hint: "Its acronym literally begins with 'Standards Organisation'.",
    explanation:
      "The Standards Organisation of Nigeria (SON) establishes, monitors, and enforces Nigerian Industrial Standards (NIS) for locally made and imported products.",
  },
  {
    id: "neco-hm-220",
    exam: "neco",
    subject: "home-management",
    year: "2020",
    type: "mcq",
    topic: "Laundry & Stain Removal",
    difficulty: "medium",
    question:
      "Why is soap less effective than synthetic detergent when washing clothes in hard water?",
    options: {
      A: "Soap reacts with calcium and magnesium ions in hard water to form insoluble scum",
      B: "Soap dissolves too quickly in cold water",
      C: "Hard water has zero mineral content",
      D: "Detergents cannot lather in any water",
    },
    correctAnswer: "A",
    hint: "Hard water contains dissolved calcium and magnesium salts.",
    explanation:
      "Soap reacts with calcium and magnesium ions in hard water to form grey, insoluble soap scum instead of lather, whereas synthetic detergents remain soluble and clean effectively.",
  },
  {
    id: "neco-hm-221",
    exam: "neco",
    subject: "home-management",
    year: "2022",
    type: "mcq",
    topic: "Textiles & Fabrics",
    difficulty: "medium",
    question:
      "On a garment care label, what does a triangle with an 'X' through it indicate?",
    options: {
      A: "Do not iron",
      B: "Do not bleach",
      C: "Do not dry-clean",
      D: "Tumble dry on high heat",
    },
    correctAnswer: "B",
    hint: "Standard laundry symbols use a tub for washing, a triangle for bleaching, and an iron shape for ironing.",
    explanation:
      "The triangle symbol represents bleaching; a crossed-out triangle warns the user not to apply chlorine or oxygen bleach to the garment.",
  },
  {
    id: "neco-hm-222",
    exam: "neco",
    subject: "home-management",
    year: "2021",
    type: "mcq",
    topic: "Home Furnishing",
    difficulty: "easy",
    question:
      "Which principle of home furnishing and interior design ensures that furniture is arranged without blocking doorways, windows, or natural walking paths?",
    options: {
      A: "Traffic flow / circulation",
      B: "Colour contrast",
      C: "Texture variation",
      D: "Wallpapering",
    },
    correctAnswer: "A",
    hint: "Think about how people move safely and comfortably through a room.",
    explanation:
      "Good traffic flow (circulation) keeps walkways clear and unobstructed, allowing family members to move safely and conveniently between rooms and furniture groupings.",
  },
  {
    id: "neco-hm-223",
    exam: "neco",
    subject: "home-management",
    year: "2024",
    type: "mcq",
    topic: "Safety & First Aid",
    difficulty: "medium",
    question:
      "Why should a household first aid box be stored in a cool, dry place out of reach of young children?",
    options: {
      A: "To make medicines expire faster",
      B: "To preserve medicine potency and prevent accidental poisoning by children",
      C: "To keep bandages frozen",
      D: "To hide it during emergencies",
    },
    correctAnswer: "B",
    hint: "Heat and humidity degrade drugs, and young children may mistake pills for sweets.",
    explanation:
      "Heat and moisture spoil medicines and dressings, while keeping the box out of children's reach (yet accessible to adults) prevents accidental ingestion and poisoning.",
  },
  {
    id: "neco-hm-224",
    exam: "neco",
    subject: "home-management",
    year: "2023",
    type: "mcq",
    topic: "Meal Planning & Nutrition",
    difficulty: "hard",
    question:
      "Which mineral is critical for haemoglobin formation in red blood cells, and is especially needed by adolescent girls and pregnant women to prevent anaemia?",
    options: {
      A: "Fluorine",
      B: "Iron",
      C: "Sodium",
      D: "Chlorine",
    },
    correctAnswer: "B",
    hint: "Found abundantly in liver, red meat, beans, and dark green leafy vegetables like ugwu.",
    explanation:
      "Iron is a core component of haemoglobin, which transports oxygen in the blood. Insufficient dietary iron leads to iron-deficiency anaemia, especially during menstruation and pregnancy.",
  },
  {
    id: "neco-hm-225",
    exam: "neco",
    subject: "home-management",
    year: "2022",
    type: "mcq",
    topic: "Home Furnishing",
    difficulty: "medium",
    question:
      "Cross-ventilation in a tropical Nigerian home is best achieved by:",
    options: {
      A: "Sealing all windows permanently with glass",
      B: "Placing windows or openings on opposite or adjacent walls to allow air entry and exit",
      C: "Hanging heavy velvet curtains over every window",
      D: "Using only incandescent ceiling bulbs",
    },
    correctAnswer: "B",
    hint: "Air flows naturally when cool air can enter from one side and warm air can exit from another.",
    explanation:
      "Cross-ventilation relies on openings positioned on opposite or adjacent walls so prevailing breezes push warm stale air out and draw cooler fresh air through the living space.",
  },
];
