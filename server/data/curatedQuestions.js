/**
 * Curated Past Questions & Subject Catalog for Hannah's Study Guide
 * Covers JAMB UTME, WAEC WASSCE, and NECO SSCE across 8 core/stream subjects.
 */

export const SUBJECTS_CATALOG = {
  Core: [
    {
      slug: "english",
      name: "English Language",
      examLabel: "Use of English (JAMB) / English Language (WAEC & NECO)",
      exams: ["jamb", "waec", "neco"],
      description:
        "Comprehension, summary, lexis and structure, idioms, oral forms, and formal/informal essay writing.",
      keyTopics: [
        "Lexis & Structure",
        "Idioms & Figurative Usage",
        "Oral Forms & Stress",
        "Comprehension & Summary",
        "Essay & Letter Writing",
      ],
    },
    {
      slug: "mathematics",
      name: "Mathematics",
      examLabel: "Mathematics / General Mathematics",
      exams: ["jamb", "waec", "neco"],
      description:
        "Indices, logarithms, quadratic equations, mensuration, trigonometry, probability, and introductory calculus.",
      keyTopics: [
        "Indices & Logarithms",
        "Quadratic & Simultaneous Equations",
        "Mensuration",
        "Trigonometry",
        "Probability",
        "Differentiation (JAMB)",
      ],
    },
  ],
  Science: [
    {
      slug: "physics",
      name: "Physics",
      examLabel: "Physics",
      exams: ["jamb", "waec", "neco"],
      description:
        "Mechanics, waves, optics, heat and thermodynamics, and electricity and magnetism.",
      keyTopics: [
        "Kinematics & Work/Energy",
        "Waves & Sound",
        "Optics & Lenses",
        "Heat & Specific Heat Capacity",
        "Current Electricity & Ohm's Law",
      ],
    },
    {
      slug: "chemistry",
      name: "Chemistry",
      examLabel: "Chemistry",
      exams: ["jamb", "waec", "neco"],
      description:
        "Atomic structure, chemical bonding, stoichiometry, gas laws, acids/bases/salts, and organic chemistry.",
      keyTopics: [
        "Atomic Structure & Bonding",
        "Gas Laws",
        "Stoichiometry & Titration",
        "Acids, Bases & Salts",
        "Organic Chemistry",
      ],
    },
    {
      slug: "biology",
      name: "Biology",
      examLabel: "Biology",
      exams: ["jamb", "waec", "neco"],
      description:
        "Cell biology, osmosis and diffusion, genetics, photosynthesis, ecology, and human physiology.",
      keyTopics: [
        "Cell Biology",
        "Osmosis & Diffusion",
        "Genetics & Heredity",
        "Photosynthesis",
        "Ecology & Food Webs",
        "Human Physiology",
      ],
    },
  ],
  Arts: [
    {
      slug: "literature",
      name: "Literature in English",
      examLabel: "Literature in English",
      exams: ["jamb", "waec", "neco"],
      description:
        "Literary appreciation, figures of speech, prose, drama, and unseen/prescribed poetry analysis.",
      keyTopics: [
        "Figures of Speech",
        "Drama & Characterization",
        "Prose Techniques",
        "Poetic Forms & Sound Devices",
        "Unseen Poetry Analysis",
      ],
    },
    {
      slug: "government",
      name: "Government",
      examLabel: "Government",
      exams: ["jamb", "waec", "neco"],
      description:
        "Arms of government, federalism, Nigerian constitutional development, electoral systems, and ECOWAS/AU.",
      keyTopics: [
        "Arms & Systems of Government",
        "Nigerian Constitutional Development",
        "Federalism in Nigeria",
        "Electoral Systems",
        "ECOWAS & African Union",
      ],
    },
  ],
  Commercial: [
    {
      slug: "economics",
      name: "Economics",
      examLabel: "Economics",
      exams: ["jamb", "waec", "neco"],
      description:
        "Demand and supply, elasticity, market structures, national income accounting, and inflation.",
      keyTopics: [
        "Demand, Supply & Equilibrium",
        "Elasticity of Demand",
        "Market Structures",
        "National Income (GDP)",
        "Inflation & Monetary Policy",
      ],
    },
  ],
};

export const CURATED_QUESTIONS = [
  // =========================================================================
  // ENGLISH LANGUAGE (8 questions: 3 JAMB, 3 WAEC [2 MCQ, 1 Theory], 2 NECO [1 MCQ, 1 Theory])
  // =========================================================================
  {
    id: "jamb-eng-01",
    exam: "jamb",
    subject: "english",
    year: "2023",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "easy",
    question:
      "Choose the option that best completes the sentence: Neither the principal nor the teachers _____ aware of the sudden inspection.",
    options: {
      A: "is",
      B: "are",
      C: "was",
      D: "has been",
    },
    correctAnswer: "B",
    hint: "With 'neither...nor', look at the subject closest to the verb to decide whether it should be singular or plural.",
    explanation:
      "By the rule of proximity in English concord, when two subjects are joined by 'neither...nor', the verb agrees with the nearer subject. Here, 'the teachers' is plural, so the plural verb 'are' is correct.",
  },
  {
    id: "jamb-eng-02",
    exam: "jamb",
    subject: "english",
    year: "2022",
    type: "mcq",
    topic: "Idioms",
    difficulty: "medium",
    question:
      "When the auditor arrived, the accountant realized he had to face the music. The idiom 'face the music' means to _____.",
    options: {
      A: "attend a concert",
      B: "accept the unpleasant consequences of one's actions",
      C: "resign from his position immediately",
      D: "explain the figures calmly",
    },
    correctAnswer: "B",
    hint: "Think about what happens when someone is caught in a difficult situation they caused.",
    explanation:
      "To 'face the music' is an idiom meaning to confront and accept the unpleasant consequences or criticism resulting from one's actions.",
  },
  {
    id: "jamb-eng-03",
    exam: "jamb",
    subject: "english",
    year: "2024",
    type: "mcq",
    topic: "Oral Forms & Stress",
    difficulty: "medium",
    question:
      "Choose the word that has the primary stress on the FIRST syllable.",
    options: {
      A: "information",
      B: "photograph",
      C: "photography",
      D: "photographic",
    },
    correctAnswer: "B",
    hint: "Say each word aloud and listen for where the strongest beat falls. Words ending in '-tion' or '-ic' usually pull stress toward the end.",
    explanation:
      "'PHO-to-graph' carries primary stress on the first syllable. By contrast, 'in-for-MA-tion' and 'pho-to-GRA-phic' stress the third syllable, while 'pho-TO-gra-phy' stresses the second syllable.",
  },
  {
    id: "waec-eng-01",
    exam: "waec",
    subject: "english",
    year: "2023",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "medium",
    question:
      "Choose the word that is nearest in meaning to the capitalized word: The governor's speech was CONCILIATORY.",
    options: {
      A: "provocative",
      B: "appeasing",
      C: "ambiguous",
      D: "indifferent",
    },
    correctAnswer: "B",
    hint: "Think of the word 'reconcile' — what kind of speech tries to calm down an argument?",
    explanation:
      "'Conciliatory' means intended to placate, pacify, or make peace. Therefore, 'appeasing' (B) is nearest in meaning, whereas 'provocative' means the opposite.",
  },
  {
    id: "waec-eng-02",
    exam: "waec",
    subject: "english",
    year: "2022",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "medium",
    question:
      "Choose the word that is most nearly opposite in meaning to the capitalized word: Although the witness was CANDID during the hearing, his brother remained _____.",
    options: {
      A: "frank",
      B: "evasive",
      C: "bold",
      D: "sincere",
    },
    correctAnswer: "B",
    hint: "Notice the contrast word 'Although'. If one brother was open and truthful, what was the other?",
    explanation:
      "'Candid' means truthful, open, and straightforward. The opposite of being open and direct is being 'evasive' (avoiding giving a direct answer).",
  },
  {
    id: "neco-eng-01",
    exam: "neco",
    subject: "english",
    year: "2023",
    type: "mcq",
    topic: "Oral Forms & Vowel Sounds",
    difficulty: "hard",
    question:
      "Choose the word that has the SAME vowel sound as the underlined letters in 'b**ea**d'.",
    options: {
      A: "bread",
      B: "head",
      C: "key",
      D: "said",
    },
    correctAnswer: "C",
    hint: "Don't be fooled by spelling! Say 'bead' slowly—is it a long /iː/ sound or a short /e/ sound?",
    explanation:
      "'Bead' is pronounced /biːd/ with the long vowel /iː/. 'Key' (/kiː/) shares this exact same long vowel sound. 'Bread', 'head', and 'said' all have the short /e/ sound.",
  },
  {
    id: "waec-eng-theory-01",
    exam: "waec",
    subject: "english",
    year: "2023",
    type: "theory",
    topic: "Summary Writing",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "Read the passage below and answer the question:\n\n\"Every year, thousands of young people leave rural farming communities in search of white-collar jobs in major Nigerian cities. As a result, villages are left with an ageing population unable to sustain large-scale food production. Meanwhile, the cities struggle with severe traffic congestion and overcrowded housing as infrastructure fails to keep pace with the rising population.\"\n\nIn three sentences, one for each, state three consequences of rural-urban migration mentioned in the passage.",
    hint: "Identify one effect on the villages and two effects on the cities, then write each as a complete, concise sentence in your own words.",
    markingScheme: [
      "Sentence 1: Decline in agricultural/food production due to an ageing rural workforce (3 marks)",
      "Sentence 2: Severe traffic congestion in cities (3 marks)",
      "Sentence 3: Overcrowded housing / strained urban infrastructure (3 marks)",
      "Clarity, conciseness, and grammatical accuracy in three distinct sentences (1 mark)",
    ],
    sampleAnswer:
      "1. Rural-urban migration leaves villages with an ageing population that cannot sustain large-scale food production.\n2. It causes severe traffic congestion in major cities.\n3. It leads to overcrowded housing as urban infrastructure becomes overstretched.",
  },
  {
    id: "neco-eng-theory-01",
    exam: "neco",
    subject: "english",
    year: "2022",
    type: "theory",
    topic: "Formal Letter Writing",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "Write the formal layout (addresses, date, salutation, and title) and the opening two paragraphs of a letter to the Chairman of your Local Government Area, complaining about the poor state of roads in your community and suggesting two practical solutions.",
    hint: "Remember a formal letter has two addresses (yours on the top right, the recipient's on the left), 'Dear Sir/Madam,', a clear underlined or capitalized heading, and a polite, objective tone.",
    markingScheme: [
      "Correct formal letter format: writer's address, date, recipient's address, salutation, and subject heading (3 marks)",
      "Clear description of the poor road condition and its impact on the community (3 marks)",
      "Two realistic, practical solutions proposed (2 marks)",
      "Formal tone, punctuation, and grammatical accuracy (2 marks)",
    ],
    sampleAnswer:
      "14 Unity Crescent,\nIkeja,\nLagos State.\n12th March, 2023.\n\nThe Chairman,\nIkeja Local Government Area,\nLagos State.\n\nDear Sir,\n\nAPPEAL FOR URGENT REHABILITATION OF UNITY CRESCENT ROAD\n\nI am writing on behalf of the residents of Unity Crescent to draw your urgent attention to the deplorable condition of our main access road. Deep potholes and blocked drainage channels have made the road nearly impassable, especially during the rainy season, causing frequent vehicle breakdowns and delaying students on their way to school.\n\nTo address this challenge, I humbly suggest that the Local Government deploy a maintenance team to grade and patch the worst sections immediately, while also clearing the silted gutters to prevent further flooding. A long-term asphalt resurfacing plan would also bring lasting relief to motorists and traders in the area.",
  },

  // =========================================================================
  // MATHEMATICS (8 questions: 3 JAMB, 3 WAEC [2 MCQ, 1 Theory], 2 NECO [1 MCQ, 1 Theory])
  // =========================================================================
  {
    id: "jamb-mth-01",
    exam: "jamb",
    subject: "mathematics",
    year: "2023",
    type: "mcq",
    topic: "Indices",
    difficulty: "easy",
    question: "Solve for x if 2^(2x - 1) = 16.",
    options: {
      A: "3/2",
      B: "2",
      C: "5/2",
      D: "3",
    },
    correctAnswer: "C",
    hint: "Rewrite 16 as a power of 2, then equate the exponents.",
    explanation:
      "Since 16 = 2^4, the equation becomes 2^(2x - 1) = 2^4. Equating the powers gives 2x - 1 = 4, so 2x = 5, and x = 5/2.",
  },
  {
    id: "jamb-mth-02",
    exam: "jamb",
    subject: "mathematics",
    year: "2022",
    type: "mcq",
    topic: "Logarithms",
    difficulty: "medium",
    question: "Evaluate log₁₀(25) + log₁₀(4) - log₁₀(1).",
    options: {
      A: "1",
      B: "2",
      C: "10",
      D: "100",
    },
    correctAnswer: "B",
    hint: "Use the law log(a) + log(b) = log(ab), and remember what log₁₀(1) equals.",
    explanation:
      "Using logarithm laws, log₁₀(25) + log₁₀(4) = log₁₀(25 × 4) = log₁₀(100) = 2. Since log₁₀(1) = 0, the final answer is 2 - 0 = 2.",
  },
  {
    id: "jamb-mth-03",
    exam: "jamb",
    subject: "mathematics",
    year: "2024",
    type: "mcq",
    topic: "Differentiation",
    difficulty: "medium",
    question: "Find dy/dx if y = 3x³ - 4x² + 5x - 7.",
    options: {
      A: "9x² - 8x + 5",
      B: "9x² - 4x + 5",
      C: "3x² - 8x + 5",
      D: "9x³ - 8x² + 5",
    },
    correctAnswer: "A",
    hint: "Apply the power rule d/dx(axⁿ) = n·axⁿ⁻¹ to each term, and remember the derivative of a constant is 0.",
    explanation:
      "Differentiating term by term: d/dx(3x³) = 9x², d/dx(-4x²) = -8x, d/dx(5x) = 5, and d/dx(-7) = 0. Combining them gives dy/dx = 9x² - 8x + 5.",
  },
  {
    id: "waec-mth-01",
    exam: "waec",
    subject: "mathematics",
    year: "2023",
    type: "mcq",
    topic: "Quadratic Equations",
    difficulty: "easy",
    question: "Find the roots of the quadratic equation x² - 5x + 6 = 0.",
    options: {
      A: "-2, -3",
      B: "2, 3",
      C: "-2, 3",
      D: "1, 6",
    },
    correctAnswer: "B",
    hint: "Look for two numbers that multiply to +6 and add up to -5.",
    explanation:
      "Factorizing x² - 5x + 6 = 0 gives (x - 2)(x - 3) = 0. Setting each factor to zero gives x = 2 or x = 3.",
  },
  {
    id: "waec-mth-02",
    exam: "waec",
    subject: "mathematics",
    year: "2022",
    type: "mcq",
    topic: "Mensuration",
    difficulty: "medium",
    question:
      "A solid cylinder has a radius of 7 cm and a height of 10 cm. Calculate its volume. (Take π = 22/7)",
    options: {
      A: "440 cm³",
      B: "770 cm³",
      C: "1540 cm³",
      D: "3080 cm³",
    },
    correctAnswer: "C",
    hint: "Use the formula for the volume of a cylinder: V = πr²h.",
    explanation:
      "Using V = πr²h = (22/7) × 7 × 7 × 10. One 7 cancels with the denominator, leaving 22 × 7 × 10 = 1540 cm³.",
  },
  {
    id: "neco-mth-01",
    exam: "neco",
    subject: "mathematics",
    year: "2023",
    type: "mcq",
    topic: "Probability",
    difficulty: "easy",
    question:
      "A bag contains 4 red balls, 5 blue balls, and 3 green balls. If one ball is picked at random, what is the probability that it is blue?",
    options: {
      A: "1/3",
      B: "5/12",
      C: "1/4",
      D: "7/12",
    },
    correctAnswer: "B",
    hint: "Divide the number of blue balls by the total number of balls in the bag.",
    explanation:
      "Total number of balls = 4 + 5 + 3 = 12. Since there are 5 blue balls, P(blue) = 5/12.",
  },
  {
    id: "waec-mth-theory-01",
    exam: "waec",
    subject: "mathematics",
    year: "2023",
    type: "theory",
    topic: "Trigonometry",
    difficulty: "medium",
    maxMarks: 8,
    question:
      "A ladder 10 m long leans against a vertical wall such that its foot is 6 m away from the base of the wall on horizontal ground.\n(a) Calculate the height up the wall that the ladder reaches.\n(b) Find the angle the ladder makes with the horizontal ground, correct to the nearest degree.",
    hint: "Sketch a right-angled triangle where the ladder (10 m) is the hypotenuse and the ground distance (6 m) is the adjacent side.",
    markingScheme: [
      "(a) Applying Pythagoras' theorem: h² + 6² = 10² (2 marks)",
      "(a) Correct height h = 8 m (2 marks)",
      "(b) Using cos(θ) = 6/10 = 0.6 (or sin(θ) = 8/10) (2 marks)",
      "(b) θ = 53.13° ≈ 53° to the nearest degree (2 marks)",
    ],
    sampleAnswer:
      "(a) By Pythagoras' theorem: h² + 6² = 10² => h² = 100 - 36 = 64 => h = √64 = 8 m.\n(b) Let θ be the angle with the ground. cos(θ) = adjacent / hypotenuse = 6 / 10 = 0.6. Therefore, θ = cos⁻¹(0.6) ≈ 53.13°, which is 53° to the nearest degree.",
  },
  {
    id: "neco-mth-theory-01",
    exam: "neco",
    subject: "mathematics",
    year: "2022",
    type: "theory",
    topic: "Simultaneous Equations",
    difficulty: "medium",
    maxMarks: 8,
    question:
      "Three pens and two notebooks cost ₦1,250, while two pens and five notebooks cost ₦2,300. Find the cost of one pen and the cost of one notebook.",
    hint: "Let p be the cost of one pen and n be the cost of one notebook, then form two linear equations and solve by elimination.",
    markingScheme: [
      "Forming equations 3p + 2n = 1250 and 2p + 5n = 2300 (2 marks)",
      "Eliminating one variable correctly, e.g. 11n = 4400 (3 marks)",
      "Finding n = ₦400 (1.5 marks)",
      "Substituting to find p = ₦150 (1.5 marks)",
    ],
    sampleAnswer:
      "Let p = cost of 1 pen and n = cost of 1 notebook.\n3p + 2n = 1250 ... (1)\n2p + 5n = 2300 ... (2)\nMultiply (1) by 2: 6p + 4n = 2500\nMultiply (2) by 3: 6p + 15n = 6900\nSubtracting gives 11n = 4400 => n = 400.\nSubstitute n = 400 into (1): 3p + 2(400) = 1250 => 3p = 450 => p = 150.\nTherefore, one pen costs ₦150 and one notebook costs ₦400.",
  },

  // =========================================================================
  // PHYSICS (8 questions: 3 JAMB, 3 WAEC [2 MCQ, 1 Theory], 2 NECO [1 MCQ, 1 Theory])
  // =========================================================================
  {
    id: "jamb-phy-01",
    exam: "jamb",
    subject: "physics",
    year: "2023",
    type: "mcq",
    topic: "Mechanics",
    difficulty: "easy",
    question:
      "A car accelerates uniformly from rest at 4 m/s² for 5 seconds. Calculate the distance covered during this time.",
    options: {
      A: "20 m",
      B: "40 m",
      C: "50 m",
      D: "100 m",
    },
    correctAnswer: "C",
    hint: "Starting from rest means initial velocity u = 0. Which equation of motion relates s, u, a, and t?",
    explanation:
      "Using s = ut + ½at², with u = 0, a = 4 m/s², and t = 5 s: s = 0 + ½ × 4 × 5² = 2 × 25 = 50 m.",
  },
  {
    id: "jamb-phy-02",
    exam: "jamb",
    subject: "physics",
    year: "2022",
    type: "mcq",
    topic: "Waves",
    difficulty: "easy",
    question:
      "A wave has a frequency of 50 Hz and a wavelength of 0.4 m. What is the speed of the wave?",
    options: {
      A: "12.5 m/s",
      B: "20 m/s",
      C: "50.4 m/s",
      D: "125 m/s",
    },
    correctAnswer: "B",
    hint: "Recall the wave equation relating velocity v, frequency f, and wavelength λ.",
    explanation:
      "Wave speed is given by v = fλ. Substituting f = 50 Hz and λ = 0.4 m gives v = 50 × 0.4 = 20 m/s.",
  },
  {
    id: "jamb-phy-03",
    exam: "jamb",
    subject: "physics",
    year: "2024",
    type: "mcq",
    topic: "Electricity",
    difficulty: "medium",
    question:
      "Two resistors of 4 Ω and 6 Ω are connected in parallel. What is their combined equivalent resistance?",
    options: {
      A: "2.4 Ω",
      B: "5.0 Ω",
      C: "10.0 Ω",
      D: "24.0 Ω",
    },
    correctAnswer: "A",
    hint: "For parallel resistors, 1/R_total = 1/R₁ + 1/R₂. Remember to invert your result at the end!",
    explanation:
      "1/R = 1/4 + 1/6 = (3 + 2)/12 = 5/12. Inverting gives R = 12/5 = 2.4 Ω. Note that parallel resistance is always smaller than the smallest individual resistor.",
  },
  {
    id: "waec-phy-01",
    exam: "waec",
    subject: "physics",
    year: "2023",
    type: "mcq",
    topic: "Optics",
    difficulty: "medium",
    question:
      "An object is placed 15 cm in front of a converging lens of focal length 10 cm. What is the image distance?",
    options: {
      A: "6 cm",
      B: "15 cm",
      C: "25 cm",
      D: "30 cm",
    },
    correctAnswer: "D",
    hint: "Use the thin lens formula: 1/f = 1/u + 1/v.",
    explanation:
      "Using 1/f = 1/u + 1/v with f = 10 cm and u = 15 cm: 1/v = 1/10 - 1/15 = (3 - 2)/30 = 1/30. Thus, v = 30 cm.",
  },
  {
    id: "waec-phy-02",
    exam: "waec",
    subject: "physics",
    year: "2022",
    type: "mcq",
    topic: "Heat & Thermodynamics",
    difficulty: "medium",
    question:
      "How much heat energy is required to raise the temperature of 2 kg of water by 10 °C? (Specific heat capacity of water = 4200 J kg⁻¹ K⁻¹)",
    options: {
      A: "8,400 J",
      B: "42,000 J",
      C: "84,000 J",
      D: "840,000 J",
    },
    correctAnswer: "C",
    hint: "Apply the heat capacity formula Q = mcΔθ.",
    explanation:
      "Using Q = mcΔθ = 2 kg × 4200 J kg⁻¹ K⁻¹ × 10 K = 84,000 J.",
  },
  {
    id: "neco-phy-01",
    exam: "neco",
    subject: "physics",
    year: "2023",
    type: "mcq",
    topic: "Mechanics",
    difficulty: "easy",
    question:
      "A body of mass 5 kg is raised to a height of 8 m above the ground. Calculate its gravitational potential energy. (g = 10 m/s²)",
    options: {
      A: "40 J",
      B: "50 J",
      C: "400 J",
      D: "800 J",
    },
    correctAnswer: "C",
    hint: "Gravitational potential energy depends on mass, gravity, and height: PE = mgh.",
    explanation:
      "PE = mgh = 5 kg × 10 m/s² × 8 m = 400 J.",
  },
  {
    id: "waec-phy-theory-01",
    exam: "waec",
    subject: "physics",
    year: "2023",
    type: "theory",
    topic: "Electricity",
    difficulty: "medium",
    maxMarks: 8,
    question:
      "(a) State Ohm's Law.\n(b) A 12 V battery of negligible internal resistance is connected across a 4 Ω resistor. Calculate:\n(i) the current flowing through the resistor;\n(ii) the electrical power dissipated by the resistor.",
    hint: "For Ohm's Law, don't forget the condition 'provided temperature and other physical conditions remain constant'. For power, you can use P = IV or P = I²R.",
    markingScheme: [
      "(a) Statement of Ohm's Law including constant temperature condition (2 marks)",
      "(b)(i) Formula I = V/R and correct answer 3 A (3 marks)",
      "(b)(ii) Formula P = IV (or I²R) and correct answer 36 W (3 marks)",
    ],
    sampleAnswer:
      "(a) Ohm's Law states that the current flowing through a metallic conductor is directly proportional to the potential difference across its ends, provided temperature and other physical conditions remain constant.\n(b)(i) I = V / R = 12 V / 4 Ω = 3 A.\n(ii) P = V × I = 12 V × 3 A = 36 W.",
  },
  {
    id: "neco-phy-theory-01",
    exam: "neco",
    subject: "physics",
    year: "2022",
    type: "theory",
    topic: "Optics",
    difficulty: "medium",
    maxMarks: 6,
    question:
      "(a) Define total internal reflection.\n(b) State two conditions necessary for total internal reflection to occur.\n(c) Give one practical application of total internal reflection.",
    hint: "Think about what happens when light tries to leave glass or water into air at a steep angle.",
    markingScheme: [
      "(a) Definition of total internal reflection (2 marks)",
      "(b) Two conditions: denser-to-less-dense medium, and angle of incidence > critical angle (2 marks)",
      "(c) One valid application e.g. optical fibres, reflecting prisms, or mirages (2 marks)",
    ],
    sampleAnswer:
      "(a) Total internal reflection is the complete reflection of a light ray back into an optically denser medium when it strikes the boundary with a less dense medium at an angle of incidence greater than the critical angle.\n(b) 1. Light must travel from an optically denser medium to an optically less dense medium. 2. The angle of incidence in the denser medium must be greater than the critical angle.\n(c) Optical fibres used in telecommunications and medical endoscopy.",
  },

  // =========================================================================
  // CHEMISTRY (8 questions: 3 JAMB, 3 WAEC [2 MCQ, 1 Theory], 2 NECO [1 MCQ, 1 Theory])
  // =========================================================================
  {
    id: "jamb-chm-01",
    exam: "jamb",
    subject: "chemistry",
    year: "2023",
    type: "mcq",
    topic: "Atomic Structure",
    difficulty: "easy",
    question:
      "An element X has an atomic number of 11 and a mass number of 23. How many neutrons does an atom of X contain?",
    options: {
      A: "11",
      B: "12",
      C: "23",
      D: "34",
    },
    correctAnswer: "B",
    hint: "Mass number equals protons plus neutrons, while atomic number equals the number of protons.",
    explanation:
      "Number of neutrons = Mass number − Atomic number = 23 − 11 = 12 neutrons.",
  },
  {
    id: "jamb-chm-02",
    exam: "jamb",
    subject: "chemistry",
    year: "2022",
    type: "mcq",
    topic: "Gas Laws",
    difficulty: "medium",
    question:
      "A fixed mass of gas occupies 300 cm³ at 27 °C. What volume will it occupy at 127 °C if the pressure remains constant?",
    options: {
      A: "225 cm³",
      B: "400 cm³",
      C: "600 cm³",
      D: "1411 cm³",
    },
    correctAnswer: "B",
    hint: "Always convert temperatures from °C to Kelvin (K = °C + 273) before applying Charles' Law (V₁/T₁ = V₂/T₂).",
    explanation:
      "Convert temperatures to Kelvin: T₁ = 27 + 273 = 300 K; T₂ = 127 + 273 = 400 K. By Charles' Law, V₂ = V₁ × (T₂ / T₁) = 300 × (400 / 300) = 400 cm³.",
  },
  {
    id: "jamb-chm-03",
    exam: "jamb",
    subject: "chemistry",
    year: "2024",
    type: "mcq",
    topic: "Organic Chemistry",
    difficulty: "easy",
    question: "Which of the following is the general formula for alkynes?",
    options: {
      A: "CₙH₂ₙ₊₂",
      B: "CₙH₂ₙ",
      C: "CₙH₂ₙ₋₂",
      D: "CₙH₂ₙ₊₁OH",
    },
    correctAnswer: "C",
    hint: "Alkanes have single bonds (CₙH₂ₙ₊₂), alkenes have a double bond (CₙH₂ₙ), and alkynes have a triple bond.",
    explanation:
      "Alkynes contain a carbon-carbon triple bond, giving them two fewer hydrogens than alkenes. Their general formula is CₙH₂ₙ₋₂.",
  },
  {
    id: "waec-chm-01",
    exam: "waec",
    subject: "chemistry",
    year: "2023",
    type: "mcq",
    topic: "Stoichiometry",
    difficulty: "easy",
    question:
      "Calculate the mass of 0.5 mole of sodium hydroxide (NaOH). (Na = 23, O = 16, H = 1)",
    options: {
      A: "10 g",
      B: "20 g",
      C: "40 g",
      D: "80 g",
    },
    correctAnswer: "B",
    hint: "First calculate the molar mass of NaOH by adding the atomic masses, then multiply by 0.5.",
    explanation:
      "Molar mass of NaOH = 23 + 16 + 1 = 40 g/mol. Mass = moles × molar mass = 0.5 × 40 = 20 g.",
  },
  {
    id: "waec-chm-02",
    exam: "waec",
    subject: "chemistry",
    year: "2022",
    type: "mcq",
    topic: "Acids, Bases & Salts",
    difficulty: "medium",
    question: "Which of the following salts is insoluble in water?",
    options: {
      A: "NaCl",
      B: "KNO₃",
      C: "AgCl",
      D: "NH₄Cl",
    },
    correctAnswer: "C",
    hint: "Remember the solubility rules: all sodium, potassium, ammonium, and nitrate salts are soluble, but silver halides are a famous exception.",
    explanation:
      "Silver chloride (AgCl) is insoluble in water and forms a white precipitate. NaCl, KNO₃, and NH₄Cl are all soluble in water.",
  },
  {
    id: "neco-chm-01",
    exam: "neco",
    subject: "chemistry",
    year: "2023",
    type: "mcq",
    topic: "Chemical Bonding",
    difficulty: "easy",
    question:
      "What type of bond is formed between potassium (atomic number 19) and chlorine (atomic number 17)?",
    options: {
      A: "Covalent bond",
      B: "Electrovalent (ionic) bond",
      C: "Metallic bond",
      D: "Hydrogen bond",
    },
    correctAnswer: "B",
    hint: "Potassium (2, 8, 8, 1) is a reactive metal and chlorine (2, 8, 7) is a non-metal. What happens when a metal reacts with a non-metal?",
    explanation:
      "Potassium transfers its single valence electron to chlorine, forming K⁺ and Cl⁻ ions held together by electrostatic attraction. This electron transfer forms an electrovalent (ionic) bond.",
  },
  {
    id: "waec-chm-theory-01",
    exam: "waec",
    subject: "chemistry",
    year: "2023",
    type: "theory",
    topic: "Stoichiometry & Titration",
    difficulty: "hard",
    maxMarks: 8,
    question:
      "25.0 cm³ of 0.10 mol/dm³ NaOH solution required 20.0 cm³ of H₂SO₄ solution for complete neutralization.\n(a) Write a balanced chemical equation for the reaction.\n(b) Calculate the concentration of the H₂SO₄ solution in mol/dm³.",
    hint: "Notice that H₂SO₄ is dibasic, so it reacts with NaOH in a 1 : 2 mole ratio. Use (CₐVₐ) / (C_bV_b) = nₐ / n_b.",
    markingScheme: [
      "(a) Balanced equation: 2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O (2 marks)",
      "(b) Correct mole ratio nₐ/n_b = 1/2 (2 marks)",
      "(b) Substitution into (CₐVₐ)/(C_bV_b) = 1/2 (2 marks)",
      "(b) Correct concentration Cₐ = 0.0625 mol/dm³ (2 marks)",
    ],
    sampleAnswer:
      "(a) 2NaOH(aq) + H₂SO₄(aq) → Na₂SO₄(aq) + 2H₂O(l)\n(b) Using (Cₐ × Vₐ) / (C_b × V_b) = nₐ / n_b:\n(Cₐ × 20.0) / (0.10 × 25.0) = 1 / 2\n20.0 × Cₐ = 2.50 / 2 = 1.25\nCₐ = 1.25 / 20.0 = 0.0625 mol/dm³.",
  },
  {
    id: "neco-chm-theory-01",
    exam: "neco",
    subject: "chemistry",
    year: "2022",
    type: "theory",
    topic: "Organic Chemistry",
    difficulty: "medium",
    maxMarks: 6,
    question:
      "(a) State two differences between saturated and unsaturated hydrocarbons.\n(b) Describe one simple chemical test to distinguish between ethane and ethene, stating the observation for each gas.",
    hint: "Think about carbon-carbon bond types (single vs double/triple) and how alkenes react with bromine water.",
    markingScheme: [
      "(a) Two valid differences: bond type (single vs double/triple) and reaction type (substitution vs addition) (2 marks)",
      "(b) Reagent named: bromine water or acidified KMnO₄ (2 marks)",
      "(b) Correct observations: ethene decolorizes bromine water; ethane shows no change (2 marks)",
    ],
    sampleAnswer:
      "(a) 1. Saturated hydrocarbons (alkanes) contain only carbon-carbon single bonds, whereas unsaturated hydrocarbons (alkenes/alkynes) contain at least one double or triple carbon-carbon bond. 2. Saturated hydrocarbons undergo substitution reactions, while unsaturated hydrocarbons undergo addition reactions.\n(b) Bubble each gas separately through reddish-brown bromine water. Ethene decolorizes the bromine water rapidly, whereas ethane produces no observable colour change.",
  },

  // =========================================================================
  // BIOLOGY (8 questions: 3 JAMB, 3 WAEC [2 MCQ, 1 Theory], 2 NECO [1 MCQ, 1 Theory])
  // =========================================================================
  {
    id: "jamb-bio-01",
    exam: "jamb",
    subject: "biology",
    year: "2023",
    type: "mcq",
    topic: "Cell Biology",
    difficulty: "easy",
    question:
      "Which cell organelle is primarily responsible for cellular respiration and ATP production in eukaryotic cells?",
    options: {
      A: "Ribosome",
      B: "Mitochondrion",
      C: "Golgi apparatus",
      D: "Lysosome",
    },
    correctAnswer: "B",
    hint: "This organelle is famously nicknamed the 'powerhouse of the cell'.",
    explanation:
      "The mitochondrion carries out aerobic respiration to convert glucose into ATP (cellular energy). Ribosomes synthesize proteins, Golgi packages them, and lysosomes digest waste.",
  },
  {
    id: "jamb-bio-02",
    exam: "jamb",
    subject: "biology",
    year: "2022",
    type: "mcq",
    topic: "Genetics",
    difficulty: "medium",
    question:
      "In a monohybrid cross between two heterozygous tall pea plants (Tt × Tt), where T is dominant over t, what is the expected phenotypic ratio of tall to dwarf offspring?",
    options: {
      A: "1 : 1",
      B: "2 : 1",
      C: "3 : 1",
      D: "1 : 2 : 1",
    },
    correctAnswer: "C",
    hint: "Draw a quick 2×2 Punnett square for Tt × Tt and count how many genotypes contain at least one capital T.",
    explanation:
      "Crossing Tt × Tt gives genotypes TT, Tt, Tt, and tt (a 1:2:1 genotypic ratio). Since T is dominant, TT and Tt are all tall (3), while only tt is dwarf (1), giving a 3 : 1 phenotypic ratio.",
  },
  {
    id: "jamb-bio-03",
    exam: "jamb",
    subject: "biology",
    year: "2024",
    type: "mcq",
    topic: "Human Physiology",
    difficulty: "medium",
    question:
      "Which blood vessel carries oxygenated blood from the lungs to the left atrium of the human heart?",
    options: {
      A: "Pulmonary artery",
      B: "Pulmonary vein",
      C: "Aorta",
      D: "Vena cava",
    },
    correctAnswer: "B",
    hint: "Veins always carry blood TOWARD the heart. Which vein comes from the lungs?",
    explanation:
      "The pulmonary vein is the only vein in the adult body that carries oxygenated blood, returning it from the lungs into the left atrium of the heart.",
  },
  {
    id: "waec-bio-01",
    exam: "waec",
    subject: "biology",
    year: "2023",
    type: "mcq",
    topic: "Photosynthesis",
    difficulty: "medium",
    question:
      "During the light-dependent stage of photosynthesis, oxygen gas is released from the splitting of _____.",
    options: {
      A: "carbon dioxide",
      B: "glucose",
      C: "water",
      D: "chlorophyll",
    },
    correctAnswer: "C",
    hint: "Think about the process called 'photolysis'—light energy splits a liquid molecule absorbed by the roots.",
    explanation:
      "In the light-dependent stage, light energy splits water molecules (H₂O) into hydrogen ions, electrons, and oxygen gas (photolysis of water).",
  },
  {
    id: "waec-bio-02",
    exam: "waec",
    subject: "biology",
    year: "2022",
    type: "mcq",
    topic: "Ecology",
    difficulty: "easy",
    question:
      "In the food chain: Grass → Grasshopper → Toad → Snake → Hawk, which organism occupies the third trophic level?",
    options: {
      A: "Grass",
      B: "Grasshopper",
      C: "Toad",
      D: "Snake",
    },
    correctAnswer: "C",
    hint: "Count from the producer as the 1st trophic level.",
    explanation:
      "Grass is the producer (1st trophic level), Grasshopper is the primary consumer (2nd trophic level), and Toad is the secondary consumer (3rd trophic level).",
  },
  {
    id: "neco-bio-01",
    exam: "neco",
    subject: "biology",
    year: "2023",
    type: "mcq",
    topic: "Human Physiology",
    difficulty: "easy",
    question: "The structural and functional unit of the mammalian kidney is the _____.",
    options: {
      A: "neuron",
      B: "nephron",
      C: "alveolus",
      D: "villus",
    },
    correctAnswer: "B",
    hint: "Don't confuse 'neuron' (nervous system) with the kidney's filtering tubule!",
    explanation:
      "Each mammalian kidney contains millions of nephrons, which filter blood, reabsorb useful substances, and form urine.",
  },
  {
    id: "waec-bio-theory-01",
    exam: "waec",
    subject: "biology",
    year: "2023",
    type: "theory",
    topic: "Osmosis & Diffusion",
    difficulty: "medium",
    maxMarks: 6,
    question:
      "(a) Define osmosis.\n(b) State two differences between osmosis and diffusion.\n(c) Give one biological importance of osmosis in plants.",
    hint: "Remember that osmosis specifically involves water molecules and a semi-permeable membrane.",
    markingScheme: [
      "(a) Definition of osmosis mentioning water molecules, concentration gradient/water potential, and semi-permeable membrane (2 marks)",
      "(b) Two clear differences (e.g. water only vs any substance; requires semi-permeable membrane vs does not) (2 marks)",
      "(c) One biological importance in plants (e.g. absorption of water by root hairs, turgidity for support) (2 marks)",
    ],
    sampleAnswer:
      "(a) Osmosis is the movement of water molecules from a region of higher water potential (dilute solution) to a region of lower water potential (concentrated solution) across a selectively/semi-permeable membrane.\n(b) 1. Osmosis involves only water molecules, whereas diffusion involves gases, liquids, or solutes. 2. Osmosis requires a semi-permeable membrane, whereas diffusion does not.\n(c) Osmosis enables root hair cells to absorb water from the soil and maintains cell turgidity for support in herbaceous plants.",
  },
  {
    id: "neco-bio-theory-01",
    exam: "neco",
    subject: "biology",
    year: "2022",
    type: "theory",
    topic: "Ecology",
    difficulty: "medium",
    maxMarks: 6,
    question:
      "(a) State two reasons why energy decreases along a food chain from producers to tertiary consumers.\n(b) Distinguish between a food chain and a food web.",
    hint: "Think about what an organism uses energy for (movement, heat, respiration) before it is eaten by the next consumer.",
    markingScheme: [
      "(a) Two valid reasons for energy loss (e.g. lost as heat during respiration, undigested waste/faeces, uneaten parts) (4 marks)",
      "(b) Clear distinction: linear feeding pathway vs interconnected network of food chains (2 marks)",
    ],
    sampleAnswer:
      "(a) 1. Much of the energy is lost to the environment as heat during cellular respiration and movement. 2. Some parts of organisms are not eaten or are passed out as undigested waste (faeces).\n(b) A food chain is a single linear sequence showing how energy passes from one organism to another, whereas a food web is a complex network of interconnected food chains in an ecosystem.",
  },

  // =========================================================================
  // LITERATURE IN ENGLISH (8 questions: 3 JAMB, 3 WAEC [2 MCQ, 1 Theory], 2 NECO [1 MCQ, 1 Theory])
  // =========================================================================
  {
    id: "jamb-lit-01",
    exam: "jamb",
    subject: "literature",
    year: "2023",
    type: "mcq",
    topic: "Figures of Speech",
    difficulty: "easy",
    question:
      "Identify the figure of speech in the sentence: 'The classroom was a zoo during the break period.'",
    options: {
      A: "Simile",
      B: "Metaphor",
      C: "Personification",
      D: "Hyperbole",
    },
    correctAnswer: "B",
    hint: "Notice there is a direct comparison without using 'like' or 'as'.",
    explanation:
      "A metaphor makes a direct comparison by stating one thing IS another ('classroom was a zoo') without using 'like' or 'as'.",
  },
  {
    id: "jamb-lit-02",
    exam: "jamb",
    subject: "literature",
    year: "2022",
    type: "mcq",
    topic: "Drama",
    difficulty: "medium",
    question:
      "A speech delivered by a character alone on stage to reveal their innermost thoughts to the audience is called a _____.",
    options: {
      A: "dialogue",
      B: "prologue",
      C: "soliloquy",
      D: "epilogue",
    },
    correctAnswer: "C",
    hint: "The root 'sol-' means alone (like 'solo').",
    explanation:
      "A soliloquy is a dramatic device in which a character speaks their thoughts aloud while alone on stage, letting the audience hear their private feelings.",
  },
  {
    id: "jamb-lit-03",
    exam: "jamb",
    subject: "literature",
    year: "2024",
    type: "mcq",
    topic: "Poetry",
    difficulty: "easy",
    question:
      "The line 'Peter Piper picked a peck of pickled peppers' is a classic example of _____.",
    options: {
      A: "assonance",
      B: "alliteration",
      C: "onomatopoeia",
      D: "oxymoron",
    },
    correctAnswer: "B",
    hint: "Look at the repeated initial consonant sound /p/.",
    explanation:
      "Alliteration is the repetition of the same initial consonant sound in closely connected words, such as the /p/ sound here.",
  },
  {
    id: "waec-lit-01",
    exam: "waec",
    subject: "literature",
    year: "2023",
    type: "mcq",
    topic: "Prose",
    difficulty: "medium",
    question:
      "In narrative prose, the technique of interrupting the chronological sequence of events to present an earlier incident is known as _____.",
    options: {
      A: "foreshadowing",
      B: "flashback",
      C: "suspense",
      D: "irony",
    },
    correctAnswer: "B",
    hint: "Think about looking 'back' into the past.",
    explanation:
      "A flashback interrupts the present timeline of a story to show events that happened earlier, helping explain a character's background or motives.",
  },
  {
    id: "waec-lit-02",
    exam: "waec",
    subject: "literature",
    year: "2022",
    type: "mcq",
    topic: "Figures of Speech",
    difficulty: "hard",
    question:
      "Which figure of speech is used in the line: 'O death, where is thy sting?'",
    options: {
      A: "Apostrophe",
      B: "Euphemism",
      C: "Litotes",
      D: "Paradox",
    },
    correctAnswer: "A",
    hint: "The speaker is directly addressing an abstract concept ('death') as if it were a person present to hear.",
    explanation:
      "Apostrophe is a figure of speech in which a speaker directly addresses an absent person, an inanimate object, or an abstract idea (here, 'death').",
  },
  {
    id: "neco-lit-01",
    exam: "neco",
    subject: "literature",
    year: "2023",
    type: "mcq",
    topic: "Poetry",
    difficulty: "medium",
    question:
      "A fourteen-line poem with a fixed rhyme scheme, traditionally written in iambic pentameter, is called a _____.",
    options: {
      A: "ballad",
      B: "elegy",
      C: "sonnet",
      D: "ode",
    },
    correctAnswer: "C",
    hint: "Shakespeare and Petrarch are famous for writing this 14-line poetic form.",
    explanation:
      "A sonnet is a 14-line lyric poem with a structured rhyme scheme (such as Shakespearean ABAB CDCD EFEF GG or Petrarchan).",
  },
  {
    id: "waec-lit-theory-01",
    exam: "waec",
    subject: "literature",
    year: "2023",
    type: "theory",
    topic: "Unseen Poetry",
    difficulty: "medium",
    maxMarks: 8,
    question:
      "Read the unseen stanza below and answer the questions that follow:\n\n\"The harmattan wind whispers dry secrets at dawn,\nDusty leaves tremble on the silent mango tree,\nTill thunder awakens the sleeping grey lawn,\nAnd silver rain dances to set the earth free.\"\n\n(a) State the rhyme scheme of the stanza.\n(b) Quote one example of personification from the stanza and explain its effect.\n(c) Identify the shift in mood from the first two lines to the last two lines.",
    hint: "Check the ending words: dawn / tree / lawn / free. For personification, look for human actions given to wind, leaves, or rain.",
    markingScheme: [
      "(a) Correct rhyme scheme: ABAB (2 marks)",
      "(b) Valid quote of personification (e.g., 'wind whispers' or 'rain dances') and clear explanation of its vivid imagery (3 marks)",
      "(c) Identifying the shift from dry/tense/quiet anticipation to joyful/energetic relief (3 marks)",
    ],
    sampleAnswer:
      "(a) The rhyme scheme is ABAB (dawn/lawn, tree/free).\n(b) 'And silver rain dances' is personification because the inanimate rain is given the human action of dancing. It creates a joyful, lively image of relief after the dry harmattan.\n(c) The mood shifts from quiet, dry tension and anticipation in the first two lines to energy, renewal, and celebration in the last two lines.",
  },
  {
    id: "neco-lit-theory-01",
    exam: "neco",
    subject: "literature",
    year: "2022",
    type: "theory",
    topic: "Drama & Characterization",
    difficulty: "medium",
    maxMarks: 6,
    question:
      "(a) Distinguish between a tragic hero and an antagonist in drama.\n(b) State two classical features of a tragic hero.",
    hint: "Think of a central noble figure with a fatal flaw (hamartia) versus the character who opposes the protagonist.",
    markingScheme: [
      "(a) Clear distinction between tragic hero (protagonist who suffers downfall) and antagonist (opposing force) (2 marks)",
      "(b) Two classical features: noble birth/high status, tragic flaw (hamartia), reversal of fortune (peripeteia), or audience catharsis (4 marks)",
    ],
    sampleAnswer:
      "(a) A tragic hero is the central protagonist of a tragedy who experiences a downfall, whereas an antagonist is the character or force that opposes the protagonist and creates conflict.\n(b) 1. High social standing or noble character. 2. Possession of a tragic flaw (hamartia), such as excessive pride, that contributes to their downfall.",
  },

  // =========================================================================
  // GOVERNMENT (8 questions: 3 JAMB, 3 WAEC [2 MCQ, 1 Theory], 2 NECO [1 MCQ, 1 Theory])
  // =========================================================================
  {
    id: "jamb-gov-01",
    exam: "jamb",
    subject: "government",
    year: "2023",
    type: "mcq",
    topic: "Arms of Government",
    difficulty: "easy",
    question:
      "The theory of separation of powers is most closely associated with which political philosopher?",
    options: {
      A: "Jean-Jacques Rousseau",
      B: "Baron de Montesquieu",
      C: "Thomas Hobbes",
      D: "John Locke",
    },
    correctAnswer: "B",
    hint: "This French thinker wrote 'The Spirit of the Laws' in 1748.",
    explanation:
      "Baron de Montesquieu formalized the doctrine of separation of powers—dividing government into Legislature, Executive, and Judiciary—to prevent tyranny.",
  },
  {
    id: "jamb-gov-02",
    exam: "jamb",
    subject: "government",
    year: "2022",
    type: "mcq",
    topic: "Nigerian Constitutional Development",
    difficulty: "medium",
    question:
      "Which colonial constitution formally introduced federalism in Nigeria with three regions?",
    options: {
      A: "Clifford Constitution of 1922",
      B: "Richards Constitution of 1946",
      C: "Macpherson Constitution of 1951",
      D: "Lyttleton Constitution of 1954",
    },
    correctAnswer: "D",
    hint: "Richards introduced regionalism in 1946, but true federalism with shared powers began in 1954.",
    explanation:
      "The Lyttleton Constitution of 1954 established a true federal system in Nigeria, dividing powers between the central government and the Northern, Western, and Eastern regions.",
  },
  {
    id: "jamb-gov-03",
    exam: "jamb",
    subject: "government",
    year: "2024",
    type: "mcq",
    topic: "International Organizations",
    difficulty: "easy",
    question:
      "Where is the headquarters (Commission) of the Economic Community of West African States (ECOWAS) located?",
    options: {
      A: "Accra, Ghana",
      B: "Abuja, Nigeria",
      C: "Dakar, Senegal",
      D: "Lomé, Togo",
    },
    correctAnswer: "B",
    hint: "It is in the capital city of the largest economy in West Africa.",
    explanation:
      "The ECOWAS Commission has its headquarters in Abuja, Nigeria.",
  },
  {
    id: "waec-gov-01",
    exam: "waec",
    subject: "government",
    year: "2023",
    type: "mcq",
    topic: "Federalism",
    difficulty: "medium",
    question:
      "Under Nigeria's federal constitution, matters on which both the federal and state governments can legislate are placed on the _____.",
    options: {
      A: "Exclusive Legislative List",
      B: "Concurrent Legislative List",
      C: "Residual Legislative List",
      D: "Reserve Legislative List",
    },
    correctAnswer: "B",
    hint: "Think of the word 'concurrent', meaning happening together or shared.",
    explanation:
      "The Exclusive List belongs solely to the Federal Government, the Residual List belongs to the States, and the Concurrent Legislative List is shared by both.",
  },
  {
    id: "waec-gov-02",
    exam: "waec",
    subject: "government",
    year: "2022",
    type: "mcq",
    topic: "Systems of Government",
    difficulty: "medium",
    question: "A key feature of a parliamentary system of government is that _____.",
    options: {
      A: "the head of state is also the head of government",
      B: "ministers are chosen from outside the legislature",
      C: "there is a fusion of powers between the executive and legislature",
      D: "the prime minister has a fixed term that cannot be ended early",
    },
    correctAnswer: "C",
    hint: "In a parliamentary system (like the UK), the Prime Minister and Cabinet sit inside Parliament.",
    explanation:
      "In a parliamentary system, the executive (Prime Minister and Cabinet) is drawn from and accountable to the legislature, resulting in a fusion of powers.",
  },
  {
    id: "neco-gov-01",
    exam: "neco",
    subject: "government",
    year: "2023",
    type: "mcq",
    topic: "Electoral Systems",
    difficulty: "easy",
    question:
      "The independent body responsible for conducting national elections in Nigeria is _____.",
    options: {
      A: "NLC",
      B: "INEC",
      C: "EFCC",
      D: "NPC",
    },
    correctAnswer: "B",
    hint: "The acronym stands for Independent National Electoral Commission.",
    explanation:
      "INEC (Independent National Electoral Commission) is the constitutional body mandated to organize and supervise federal and state elections in Nigeria.",
  },
  {
    id: "waec-gov-theory-01",
    exam: "waec",
    subject: "government",
    year: "2023",
    type: "theory",
    topic: "Federalism",
    difficulty: "medium",
    maxMarks: 8,
    question:
      "(a) Define federalism.\n(b) State three reasons why Nigeria adopted a federal system of government.",
    hint: "Consider Nigeria's cultural diversity, large land area, and the need to protect minority groups.",
    markingScheme: [
      "(a) Definition of federalism as constitutional division of powers between central and component units (2 marks)",
      "(b) Three valid reasons: ethnic/cultural diversity, large geographical size/population, fear of domination by minorities, bringing government closer to the people (6 marks, 2 each)",
    ],
    sampleAnswer:
      "(a) Federalism is a system of government in which constitutional powers are shared between a central (federal) government and component units (states or regions), each being coordinate and independent within its sphere.\n(b) 1. Cultural and ethnic diversity: Nigeria has over 250 ethnic groups, making unity in diversity necessary. 2. Fear of domination: Minority groups sought protection against domination by larger ethnic groups. 3. Large geographical size and population: Federalism makes administration easier and brings government closer to the grassroots.",
  },
  {
    id: "neco-gov-theory-01",
    exam: "neco",
    subject: "government",
    year: "2022",
    type: "theory",
    topic: "International Organizations",
    difficulty: "medium",
    maxMarks: 6,
    question:
      "Outline three achievements of the Economic Community of West African States (ECOWAS) since its establishment in 1975.",
    hint: "Think about free movement of citizens, peacekeeping (ECOMOG), and regional trade/infrastructure.",
    markingScheme: [
      "Three well-explained achievements: e.g. Free movement of persons/goods (ECOWAS passport), Peacekeeping and conflict resolution (ECOMOG in Liberia/Sierra Leone), Regional economic/infrastructure cooperation (6 marks, 2 each)",
    ],
    sampleAnswer:
      "1. Free Movement of Persons: ECOWAS abolished visa requirements for citizens of member states and introduced the ECOWAS passport to ease travel and trade.\n2. Peacekeeping and Security: Through ECOMOG, ECOWAS helped restore peace and democracy during civil conflicts in Liberia and Sierra Leone.\n3. Economic and Infrastructure Cooperation: ECOWAS has promoted regional trade liberalization and joint projects such as the West African Gas Pipeline.",
  },

  // =========================================================================
  // ECONOMICS (8 questions: 3 JAMB, 3 WAEC [2 MCQ, 1 Theory], 2 NECO [1 MCQ, 1 Theory])
  // =========================================================================
  {
    id: "jamb-eco-01",
    exam: "jamb",
    subject: "economics",
    year: "2023",
    type: "mcq",
    topic: "Demand & Supply",
    difficulty: "easy",
    question:
      "According to the law of demand, ceteris paribus, when the price of a normal good rises, the quantity demanded _____.",
    options: {
      A: "increases",
      B: "decreases",
      C: "remains constant",
      D: "becomes zero",
    },
    correctAnswer: "B",
    hint: "Price and quantity demanded move in opposite directions.",
    explanation:
      "The law of demand states that, all other things being equal (ceteris paribus), the higher the price of a good, the lower the quantity demanded, and vice versa.",
  },
  {
    id: "jamb-eco-02",
    exam: "jamb",
    subject: "economics",
    year: "2022",
    type: "mcq",
    topic: "Elasticity",
    difficulty: "medium",
    question:
      "If the price of a commodity rises from ₦100 to ₦120 and the quantity demanded falls from 50 units to 45 units, what is the price elasticity of demand (in absolute terms)?",
    options: {
      A: "0.25",
      B: "0.50",
      C: "1.00",
      D: "2.00",
    },
    correctAnswer: "B",
    hint: "PED = (% change in quantity demanded) / (% change in price).",
    explanation:
      "Percentage change in quantity = (45 - 50) / 50 × 100% = -10%. Percentage change in price = (120 - 100) / 100 × 100% = +20%. Taking the absolute value, PED = 10% / 20% = 0.50.",
  },
  {
    id: "jamb-eco-03",
    exam: "jamb",
    subject: "economics",
    year: "2024",
    type: "mcq",
    topic: "Market Structures",
    difficulty: "medium",
    question: "Which of the following is a feature of perfect competition?",
    options: {
      A: "Single seller",
      B: "Product differentiation",
      C: "Free entry and exit of firms",
      D: "High barriers to entry",
    },
    correctAnswer: "C",
    hint: "In a perfectly competitive market, no single firm can block new competitors from joining.",
    explanation:
      "Perfect competition is characterized by many buyers and sellers, homogeneous products, perfect knowledge, and free entry and exit of firms.",
  },
  {
    id: "waec-eco-01",
    exam: "waec",
    subject: "economics",
    year: "2023",
    type: "mcq",
    topic: "National Income",
    difficulty: "medium",
    question:
      "Which formula correctly represents Gross Domestic Product (GDP) using the expenditure approach?",
    options: {
      A: "C + I + G + (X - M)",
      B: "C + I + G - (X + M)",
      C: "C + S + T",
      D: "GNP + Net Factor Income from Abroad",
    },
    correctAnswer: "A",
    hint: "Add consumption (C), investment (I), government spending (G), and net exports (Exports minus Imports).",
    explanation:
      "Under the expenditure approach, GDP = C + I + G + (X - M), where C is household consumption, I is investment, G is government spending, X is exports, and M is imports.",
  },
  {
    id: "waec-eco-02",
    exam: "waec",
    subject: "economics",
    year: "2022",
    type: "mcq",
    topic: "Inflation",
    difficulty: "easy",
    question:
      "Inflation caused by rising costs of raw materials and wages is known as _____.",
    options: {
      A: "demand-pull inflation",
      B: "cost-push inflation",
      C: "creeping inflation",
      D: "hyperinflation",
    },
    correctAnswer: "B",
    hint: "When production costs go up, producers 'push' prices higher to maintain margins.",
    explanation:
      "Cost-push inflation occurs when increases in production costs (such as wages, fuel, or raw materials) force firms to raise prices.",
  },
  {
    id: "neco-eco-01",
    exam: "neco",
    subject: "economics",
    year: "2023",
    type: "mcq",
    topic: "Basic Economic Concepts",
    difficulty: "easy",
    question: "Opportunity cost is best defined as _____.",
    options: {
      A: "the total money spent on producing a good",
      B: "the next best alternative forgone",
      C: "the average cost of production",
      D: "the price paid by the consumer",
    },
    correctAnswer: "B",
    hint: "Because resources are scarce, choosing one option means giving up another.",
    explanation:
      "Opportunity cost is the value of the next best alternative sacrificed (forgone) when a choice is made.",
  },
  {
    id: "waec-eco-theory-01",
    exam: "waec",
    subject: "economics",
    year: "2023",
    type: "theory",
    topic: "Demand & Supply",
    difficulty: "medium",
    maxMarks: 8,
    question:
      "Given the demand function Qd = 40 - 2P and the supply function Qs = 10 + 3P, where P is price in Naira:\n(a) Calculate the equilibrium price.\n(b) Calculate the equilibrium quantity.\n(c) State two factors that can cause an increase in demand for a commodity.",
    hint: "At market equilibrium, Quantity Demanded (Qd) equals Quantity Supplied (Qs).",
    markingScheme: [
      "(a) Setting Qd = Qs (40 - 2P = 10 + 3P) and solving for P = ₦6 (3 marks)",
      "(b) Substituting P = 6 into Qd or Qs to get Q = 28 units (3 marks)",
      "(c) Two valid factors increasing demand: rise in consumer income, increase in population, favourable taste/fashion, rise in price of a substitute (2 marks)",
    ],
    sampleAnswer:
      "(a) At equilibrium, Qd = Qs:\n40 - 2P = 10 + 3P\n40 - 10 = 3P + 2P\n30 = 5P => P = ₦6.\n(b) Substitute P = 6 into Qd = 40 - 2(6) = 40 - 12 = 28 units.\n(c) 1. An increase in consumers' disposable income (for a normal good). 2. A rise in the price of a close substitute.",
  },
  {
    id: "neco-eco-theory-01",
    exam: "neco",
    subject: "economics",
    year: "2022",
    type: "theory",
    topic: "Inflation & Monetary Policy",
    difficulty: "medium",
    maxMarks: 6,
    question:
      "(a) Define inflation.\n(b) Explain two monetary policy tools the Central Bank of Nigeria (CBN) can use to control inflation.",
    hint: "Think about how the CBN reduces the amount of money circulating in the economy (e.g. interest rates, cash reserve ratio, open market operations).",
    markingScheme: [
      "(a) Definition of inflation as a persistent/sustained rise in the general price level (2 marks)",
      "(b) Two monetary policy tools explained accurately (e.g. raising the Monetary Policy Rate/interest rate, Open Market Operations by selling treasury bills, increasing Cash Reserve Ratio) (4 marks, 2 each)",
    ],
    sampleAnswer:
      "(a) Inflation is a persistent and appreciable rise in the general price level of goods and services in an economy over a period of time.\n(b) 1. Increasing the Monetary Policy Rate (interest rate): This makes borrowing more expensive for commercial banks and individuals, reducing spending and money supply. 2. Open Market Operations (OMO): The CBN sells government securities (treasury bills) to commercial banks and the public, mopping up excess liquidity from the economy.",
  },
];
