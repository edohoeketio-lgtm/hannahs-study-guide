/**
 * Core & Digital Technology Question Bank for Hannah's Study Guide
 * Covers Nigerian JAMB UTME, WAEC WASSCE, and NECO SSCE across:
 * - english (25 questions: 9 JAMB MCQ, 8 WAEC MCQ, 4 NECO MCQ, 2 WAEC Theory, 2 NECO Theory)
 * - mathematics (25 questions: 9 JAMB MCQ, 8 WAEC MCQ, 4 NECO MCQ, 2 WAEC Theory, 2 NECO Theory)
 * - digital-technology (25 questions: 9 JAMB MCQ, 8 WAEC MCQ, 4 NECO MCQ, 2 WAEC Theory, 2 NECO Theory)
 */

export const CORE_TECH_QUESTIONS = [
  // =========================================================================
  // ENGLISH LANGUAGE (25 QUESTIONS)
  // =========================================================================

  // --- JAMB MCQs (9) ---
  {
    id: "jamb-eng-101",
    exam: "jamb",
    subject: "english",
    year: "2023",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "medium",
    question:
      "Neither the principal nor the teachers _____ aware of the sudden change in the timetable.",
    options: {
      A: "is",
      B: "was",
      C: "were",
      D: "has been",
    },
    correctAnswer: "C",
    hint: "With 'neither...nor', look at the noun closest to the verb to decide whether it should be singular or plural.",
    explanation:
      "Under the rule of proximity for 'neither...nor', the verb agrees with the nearer subject ('the teachers', which is plural). Therefore, the plural verb 'were' is correct.",
  },
  {
    id: "jamb-eng-102",
    exam: "jamb",
    subject: "english",
    year: "2022",
    type: "mcq",
    topic: "Oral Forms & Stress",
    difficulty: "medium",
    question:
      "Choose the option that has the same vowel sound as the underlined letters in: p**eo**ple",
    options: {
      A: "leopard",
      B: "key",
      C: "pretty",
      D: "dead",
    },
    correctAnswer: "B",
    hint: "Say 'people' aloud and listen for the long vowel sound in the first syllable.",
    explanation:
      "'People' contains the long vowel /iː/, which is the same vowel sound in 'key' (/kiː/). 'Leopard' and 'dead' have /e/, while 'pretty' has /ɪ/.",
  },
  {
    id: "jamb-eng-103",
    exam: "jamb",
    subject: "english",
    year: "2024",
    type: "mcq",
    topic: "Oral Forms & Stress",
    difficulty: "medium",
    question:
      "In the sentence 'Tunde bought a NEW car yesterday', which question does the emphatic stress on 'NEW' best answer?",
    options: {
      A: "Did Tunde buy a new bicycle yesterday?",
      B: "Did Tunde sell a new car yesterday?",
      C: "Did Tunde buy a used car yesterday?",
      D: "Did Chinedu buy a new car yesterday?",
    },
    correctAnswer: "C",
    hint: "Emphatic stress highlights the specific detail being contrasted or corrected.",
    explanation:
      "Because 'NEW' is stressed, the sentence corrects or contrasts the adjective describing the car ('used' vs. 'new'). Thus it answers 'Did Tunde buy a used car yesterday?'.",
  },
  {
    id: "jamb-eng-104",
    exam: "jamb",
    subject: "english",
    year: "2021",
    type: "mcq",
    topic: "Idioms & Figurative Usage",
    difficulty: "easy",
    question:
      "After failing the mock examination, Ada decided to pull her socks up before the final UTME. This means she decided to _____.",
    options: {
      A: "dress more neatly for the examination",
      B: "make a greater effort to improve",
      C: "withdraw from the examination",
      D: "seek help from her classmates",
    },
    correctAnswer: "B",
    hint: "Think about what a student must do after a disappointing mock result to succeed in the real exam.",
    explanation:
      "The idiom 'pull one's socks up' means to make an effort to improve one's work or behaviour after a setback.",
  },
  {
    id: "jamb-eng-105",
    exam: "jamb",
    subject: "english",
    year: "2023",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "medium",
    question:
      "Choose the word most nearly opposite in meaning to the underlined word: The witness gave a **candid** account of what transpired at the meeting.",
    options: {
      A: "frank",
      B: "evasive",
      C: "brief",
      D: "vivid",
    },
    correctAnswer: "B",
    hint: "'Candid' means open, honest, and straightforward. Which option describes someone avoiding the truth?",
    explanation:
      "'Candid' means truthful and straightforward. Its opposite among the options is 'evasive', which means deliberately avoiding giving direct or honest answers.",
  },
  {
    id: "jamb-eng-106",
    exam: "jamb",
    subject: "english",
    year: "2020",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "medium",
    question:
      "Choose the word nearest in meaning to the underlined word: The governor's speech was **concise** and directly addressed the farmers' concerns.",
    options: {
      A: "lengthy",
      B: "vague",
      C: "succinct",
      D: "emotional",
    },
    correctAnswer: "C",
    hint: "If a speech is brief yet clear and complete, which adjective describes it?",
    explanation:
      "'Concise' means expressing much in few words. 'Succinct' is its closest synonym.",
  },
  {
    id: "jamb-eng-107",
    exam: "jamb",
    subject: "english",
    year: "2022",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "medium",
    question:
      "The committee congratulated the outgoing prefect _____ her exemplary leadership.",
    options: {
      A: "for",
      B: "on",
      C: "about",
      D: "with",
    },
    correctAnswer: "B",
    hint: "Which preposition collocates with the verb 'congratulate' in standard English?",
    explanation:
      "In standard English usage, the verb 'congratulate' takes the preposition 'on' (or 'upon') before the achievement: 'congratulated her on her exemplary leadership'.",
  },
  {
    id: "jamb-eng-108",
    exam: "jamb",
    subject: "english",
    year: "2019",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "easy",
    question: "You haven't submitted your assignment yet, _____?",
    options: {
      A: "haven't you",
      B: "have you",
      C: "did you",
      D: "didn't you",
    },
    correctAnswer: "B",
    hint: "A negative main clause takes a positive question tag using the same auxiliary verb.",
    explanation:
      "The statement uses the negative auxiliary 'haven't', so the question tag must be positive with the same auxiliary: 'have you?'.",
  },
  {
    id: "jamb-eng-109",
    exam: "jamb",
    subject: "english",
    year: "2024",
    type: "mcq",
    topic: "Oral Forms & Stress",
    difficulty: "hard",
    question:
      "Choose the option with the correct primary stress pattern for the word 'photographic' (stressed syllable in capitals).",
    options: {
      A: "PHO-to-graph-ic",
      B: "pho-TO-graph-ic",
      C: "pho-to-GRAPH-ic",
      D: "pho-to-graph-IC",
    },
    correctAnswer: "C",
    hint: "Words ending in '-ic' almost always place primary stress on the syllable immediately before '-ic'.",
    explanation:
      "English words ending in '-ic' carry primary stress on the penultimate (second-to-last) syllable: pho-to-GRAPH-ic.",
  },

  // --- WAEC MCQs (8) ---
  {
    id: "waec-eng-101",
    exam: "waec",
    subject: "english",
    year: "2023",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "medium",
    question:
      "By the time the firefighters arrived, the fire _____ most of the market stalls.",
    options: {
      A: "has destroyed",
      B: "had destroyed",
      C: "destroys",
      D: "is destroying",
    },
    correctAnswer: "B",
    hint: "One past action happened before another past action ('arrived'). Which tense shows the earlier past event?",
    explanation:
      "The past perfect tense ('had destroyed') is used for an action that was already completed before another past action ('arrived').",
  },
  {
    id: "waec-eng-102",
    exam: "waec",
    subject: "english",
    year: "2022",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "medium",
    question: "The match had to be _____ because of the heavy downpour.",
    options: {
      A: "called off",
      B: "called out",
      C: "put out",
      D: "turned down",
    },
    correctAnswer: "A",
    hint: "Which phrasal verb means 'cancelled'?",
    explanation:
      "'Call off' is a phrasal verb meaning to cancel an event. 'Put out' means to extinguish (e.g., a fire), and 'turn down' means to reject.",
  },
  {
    id: "waec-eng-103",
    exam: "waec",
    subject: "english",
    year: "2021",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "easy",
    question:
      "The student _____ essay won the national prize was honoured at the assembly.",
    options: {
      A: "who",
      B: "whom",
      C: "whose",
      D: "which",
    },
    correctAnswer: "C",
    hint: "The essay belongs to the student. Which relative pronoun shows possession?",
    explanation:
      "'Whose' is the possessive relative pronoun used to show ownership ('the student whose essay won').",
  },
  {
    id: "waec-eng-104",
    exam: "waec",
    subject: "english",
    year: "2024",
    type: "mcq",
    topic: "Idioms & Figurative Usage",
    difficulty: "medium",
    question:
      "When the auditor visited the office, the corrupt clerk was caught red-handed. This means the clerk was _____.",
    options: {
      A: "injured while working",
      B: "caught in the very act of committing the offence",
      C: "dismissed without prior notice",
      D: "forced to return the stolen money",
    },
    correctAnswer: "B",
    hint: "Imagine someone caught while their hands are still stained from the deed.",
    explanation:
      "To be 'caught red-handed' is an idiom meaning to be discovered in the exact act of doing something wrong or illegal.",
  },
  {
    id: "waec-eng-105",
    exam: "waec",
    subject: "english",
    year: "2020",
    type: "mcq",
    topic: "Oral Forms & Stress",
    difficulty: "medium",
    question:
      "Choose the word that has the same consonant sound as the underlined letters in: **ch**ampagne",
    options: {
      A: "church",
      B: "machine",
      C: "chemistry",
      D: "watch",
    },
    correctAnswer: "B",
    hint: "'Champagne' starts with a soft 'sh' sound (/ʃ/), not 'ch' (/tʃ/) or 'k' (/k/).",
    explanation:
      "In 'champagne', the 'ch' is pronounced /ʃ/. 'Machine' also has /ʃ/ for 'ch'. 'Church' and 'watch' have /tʃ/, while 'chemistry' has /k/.",
  },
  {
    id: "waec-eng-106",
    exam: "waec",
    subject: "english",
    year: "2023",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "hard",
    question:
      "Had I known that the road was flooded, I _____ a different route.",
    options: {
      A: "would take",
      B: "will have taken",
      C: "would have taken",
      D: "had taken",
    },
    correctAnswer: "C",
    hint: "'Had I known...' is an inverted third conditional referring to an unreal past.",
    explanation:
      "'Had I known...' is equivalent to 'If I had known...'. In a third conditional sentence, the main clause requires 'would have + past participle' ('would have taken').",
  },
  {
    id: "waec-eng-107",
    exam: "waec",
    subject: "english",
    year: "2022",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "easy",
    question:
      "In a hospital setting, a doctor who specializes in diagnosing and treating diseases of the heart is called a _____.",
    options: {
      A: "dermatologist",
      B: "cardiologist",
      C: "neurologist",
      D: "paediatrician",
    },
    correctAnswer: "B",
    hint: "Think of the root word 'cardio-', which relates to the heart.",
    explanation:
      "A cardiologist treats heart diseases. A dermatologist treats skin, a neurologist treats the nervous system, and a paediatrician treats children.",
  },
  {
    id: "waec-eng-108",
    exam: "waec",
    subject: "english",
    year: "2021",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "hard",
    question:
      "It is high time the students _____ preparing seriously for their WASSCE.",
    options: {
      A: "start",
      B: "started",
      C: "will start",
      D: "have started",
    },
    correctAnswer: "B",
    hint: "The expression 'It is high time...' takes a past-tense verb form even though the meaning is present/future.",
    explanation:
      "In English grammar, 'It is (high) time + subject' is followed by the past simple tense ('started') to express urgency in the present.",
  },

  // --- NECO MCQs (4) ---
  {
    id: "neco-eng-101",
    exam: "neco",
    subject: "english",
    year: "2023",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "easy",
    question:
      "Choose the word most nearly opposite in meaning to the underlined word: Although the first speaker was **eloquent**, the second was rather _____.",
    options: {
      A: "fluent",
      B: "inarticulate",
      C: "confident",
      D: "persuasive",
    },
    correctAnswer: "B",
    hint: "'Eloquent' means fluent and persuasive in speaking. Look for the word meaning unable to express ideas clearly.",
    explanation:
      "'Eloquent' means well-spoken and expressive. Its antonym here is 'inarticulate', meaning unable to speak clearly or effectively.",
  },
  {
    id: "neco-eng-102",
    exam: "neco",
    subject: "english",
    year: "2022",
    type: "mcq",
    topic: "Oral Forms & Stress",
    difficulty: "medium",
    question: "Choose the option that rhymes with the word: **plough**",
    options: {
      A: "cough",
      B: "though",
      C: "bough",
      D: "rough",
    },
    correctAnswer: "C",
    hint: "Ignore the spelling '-ough' and focus on the /aʊ/ diphthong in 'plough'.",
    explanation:
      "'Plough' (/plaʊ/) rhymes with 'bough' (/baʊ/). The other words have different vowel sounds: 'cough' (/kɒf/), 'though' (/ðəʊ/), and 'rough' (/rʌf/).",
  },
  {
    id: "neco-eng-103",
    exam: "neco",
    subject: "english",
    year: "2024",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "medium",
    question:
      "A pride of lions _____ spotted near the watering hole by the park rangers.",
    options: {
      A: "were",
      B: "are",
      C: "was",
      D: "have been",
    },
    correctAnswer: "C",
    hint: "'A pride of lions' is a singular collective noun phrase acting as one group.",
    explanation:
      "When a collective noun phrase ('A pride of lions') acts as a single unit, it takes a singular verb ('was').",
  },
  {
    id: "neco-eng-104",
    exam: "neco",
    subject: "english",
    year: "2021",
    type: "mcq",
    topic: "Lexis & Structure",
    difficulty: "medium",
    question:
      "Scarcely had the teacher entered the classroom _____ the noise stopped.",
    options: {
      A: "than",
      B: "when",
      C: "then",
      D: "while",
    },
    correctAnswer: "B",
    hint: "'No sooner' pairs with 'than', whereas 'scarcely' and 'hardly' pair with a different conjunction.",
    explanation:
      "The correlative conjunction pattern is 'Scarcely...when' (or 'Hardly...when'), whereas 'than' is used with 'No sooner'.",
  },

  // --- WAEC Theory (2) ---
  {
    id: "waec-eng-theory-101",
    exam: "waec",
    subject: "english",
    year: "2023",
    type: "theory",
    topic: "Essay & Letter Writing",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "Write a structured formal letter (including addresses, salutation, heading, introduction, and three key body points) to the Honourable Commissioner for Education in your state, suggesting three practical ways to improve science laboratory facilities in public secondary schools.",
    hint: "Remember WAEC formal letter format: two addresses, date, 'Dear Sir/Madam', a clear underlined or capitalized heading, no contractions, and 'Yours faithfully' with signature.",
    markingScheme: [
      "Formal letter format: writer's address, date, recipient's title/address, salutation, and appropriate heading (2 marks)",
      "Clear introductory paragraph stating the purpose of the letter politely (2 marks)",
      "Three well-developed, practical recommendations for science laboratories (2 marks each = 6 marks)",
    ],
    sampleAnswer:
      "Government Secondary School,\nP.M.B. 1042,\nIkeja, Lagos State.\n14th October, 2023.\n\nThe Honourable Commissioner,\nMinistry of Education,\nAlausa, Ikeja, Lagos State.\n\nDear Sir/Madam,\n\nRECOMMENDATIONS FOR IMPROVING SCIENCE LABORATORY FACILITIES IN PUBLIC SECONDARY SCHOOLS\n\nI write as a concerned SS3 science student to respectfully suggest practical ways to upgrade science laboratories in our public secondary schools so students can perform WAEC and NECO practicals effectively.\n\nFirst, the Ministry can institute a quarterly laboratory consumables grant dedicated strictly to restocking reagents, glassware, and basic physics apparatus such as ammeters and lenses.\n\nSecond, partnering with local universities and STEM NGOs to run holiday maintenance workshops will ensure existing microscopes and balances are repaired rather than abandoned.\n\nThird, establishing shared zonal science resource centres equipped with modern digital simulations and safety gear will allow nearby schools without full laboratories to conduct weekly hands-on practicals.\n\nI hope these suggestions receive your favourable consideration.\n\nYours faithfully,\n[Signature]\nHannah Adeyemi.",
  },
  {
    id: "waec-eng-theory-102",
    exam: "waec",
    subject: "english",
    year: "2022",
    type: "theory",
    topic: "Comprehension & Summary",
    difficulty: "medium",
    maxMarks: 6,
    question:
      "Read the short passage below and answer the summary question:\n\n'Across rapidly growing Nigerian cities, discarded plastic bottles often clog gutters and drainage channels, worsening seasonal flooding during heavy rains. When community cooperatives collect, sort, and sell these plastics to recycling plants, streets and drains stay clearer, reducing flood risks. In addition, collection hubs provide steady daily income for unemployed youths and reduce the amount of raw petroleum needed to manufacture new packaging.'\n\nIn three concise sentences, one for each, state three benefits of community plastic recycling mentioned in the passage.",
    hint: "Write complete sentences in your own words where possible, and include only one distinct point per sentence.",
    markingScheme: [
      "Point 1: Community plastic recycling keeps drains clear and reduces seasonal flooding (2 marks)",
      "Point 2: It creates employment and steady income for unemployed youths (2 marks)",
      "Point 3: It reduces the amount of raw petroleum required to produce new packaging (2 marks)",
    ],
    sampleAnswer:
      "1. Community plastic recycling keeps urban drainage channels clear, thereby reducing seasonal flooding.\n2. It provides steady income and employment opportunities for jobless youths.\n3. It lowers the volume of raw petroleum needed to manufacture new plastic packaging.",
  },

  // --- NECO Theory (2) ---
  {
    id: "neco-eng-theory-101",
    exam: "neco",
    subject: "english",
    year: "2023",
    type: "theory",
    topic: "Lexis & Structure",
    difficulty: "hard",
    maxMarks: 6,
    question:
      "Identify the grammatical name and function of the highlighted expression in each sentence:\n(a) '**What the principal said** surprised everyone at the assembly.'\n(b) 'We visited the museum **which was built in 1960**.'\n(c) 'She studied hard **so that she could win a scholarship**.'",
    hint: "Ask what each clause does in the sentence: does it act as a noun (subject/object), describe a noun, or tell why an action happened?",
    markingScheme: [
      "(a) Noun clause; functions as the subject of the verb 'surprised' (2 marks)",
      "(b) Adjectival (relative) clause; qualifies the noun 'museum' (2 marks)",
      "(c) Adverbial clause of purpose; modifies the verb 'studied' (2 marks)",
    ],
    sampleAnswer:
      "(a) Grammatical name: Noun clause. Function: Subject of the verb 'surprised'.\n(b) Grammatical name: Adjectival (or relative) clause. Function: Qualifies the noun 'museum'.\n(c) Grammatical name: Adverbial clause of purpose. Function: Modifies the verb 'studied'.",
  },
  {
    id: "neco-eng-theory-102",
    exam: "neco",
    subject: "english",
    year: "2022",
    type: "theory",
    topic: "Essay & Letter Writing",
    difficulty: "medium",
    maxMarks: 8,
    question:
      "As the Senior Prefect of your school, write the opening and two key body paragraphs of a welcome speech to be delivered at your school's Annual Inter-House Sports Competition, addressing the Principal, special guests, parents, and fellow students.",
    hint: "Follow protocol order in your vocatives (from the highest dignitary down to fellow students) and strike an inspiring, celebratory tone.",
    markingScheme: [
      "Appropriate speech title and protocol-ordered vocatives (Principal, special guests, staff, parents, students) (2 marks)",
      "Warm welcome and clear statement of the occasion's purpose (2 marks)",
      "Two well-developed body points highlighting sportsmanship, teamwork, and healthy rivalry (4 marks)",
    ],
    sampleAnswer:
      "A WELCOME SPEECH DELIVERED BY THE SENIOR PREFECT AT THE ANNUAL INTER-HOUSE SPORTS COMPETITION\n\nThe Principal, Distinguished Special Guests, Members of Staff, Proud Parents, and Fellow Students, good morning and welcome to our Annual Inter-House Sports Competition.\n\nIt is my honour to welcome you all to the school sports arena today as we celebrate athletic talent, discipline, and school spirit.\n\nBeyond winning medals, today's events remind us of the value of teamwork, perseverance, and fair play. Every relay baton passed and every race run teaches us to support one another under pressure.\n\nI urge all competitors across the houses to compete with honour, respect the officials' decisions, and cheer one another on so that today remains memorable for everyone present. Thank you.",
  },

  // =========================================================================
  // MATHEMATICS (25 QUESTIONS)
  // =========================================================================

  // --- JAMB MCQs (9) ---
  {
    id: "jamb-math-101",
    exam: "jamb",
    subject: "mathematics",
    year: "2023",
    type: "mcq",
    topic: "Indices & Logarithms",
    difficulty: "medium",
    question: "Solve for x if 2^(2x + 1) = 32.",
    options: {
      A: "1",
      B: "2",
      C: "3",
      D: "4",
    },
    correctAnswer: "B",
    hint: "Express 32 as a power of 2, then equate the exponents.",
    explanation:
      "Write 32 as 2^5. Then 2^(2x + 1) = 2^5, so 2x + 1 = 5. Subtracting 1 gives 2x = 4, hence x = 2.",
  },
  {
    id: "jamb-math-102",
    exam: "jamb",
    subject: "mathematics",
    year: "2022",
    type: "mcq",
    topic: "Quadratic & Simultaneous Equations",
    difficulty: "medium",
    question:
      "Find the sum and product of the roots of the equation 2x^2 - 7x + 6 = 0.",
    options: {
      A: "7/2 and 3",
      B: "-7/2 and 3",
      C: "7/2 and -3",
      D: "3 and 7/2",
    },
    correctAnswer: "A",
    hint: "For ax^2 + bx + c = 0, sum of roots is -b/a and product of roots is c/a.",
    explanation:
      "Here a = 2, b = -7, c = 6. Sum of roots = -(-7)/2 = 7/2. Product of roots = 6/2 = 3.",
  },
  {
    id: "jamb-math-103",
    exam: "jamb",
    subject: "mathematics",
    year: "2024",
    type: "mcq",
    topic: "Differentiation (JAMB)",
    difficulty: "medium",
    question: "Find dy/dx if y = 3x^4 - 5x^2 + 7x - 9.",
    options: {
      A: "12x^3 - 10x + 7",
      B: "12x^3 - 5x + 7",
      C: "4x^3 - 10x + 7",
      D: "12x^4 - 10x^2 + 7",
    },
    correctAnswer: "A",
    hint: "Apply the power rule d/dx(ax^n) = n*a*x^(n-1) to each term; the derivative of a constant is 0.",
    explanation:
      "Differentiating term by term: d/dx(3x^4) = 12x^3, d/dx(-5x^2) = -10x, d/dx(7x) = 7, and d/dx(-9) = 0. Thus dy/dx = 12x^3 - 10x + 7.",
  },
  {
    id: "jamb-math-104",
    exam: "jamb",
    subject: "mathematics",
    year: "2021",
    type: "mcq",
    topic: "Indices & Logarithms",
    difficulty: "medium",
    question: "Evaluate log_2(8) + log_2(4) - log_2(2).",
    options: {
      A: "2",
      B: "3",
      C: "4",
      D: "5",
    },
    correctAnswer: "C",
    hint: "Either evaluate each base-2 logarithm directly or combine them using log_2((8 * 4) / 2).",
    explanation:
      "Since 8 = 2^3, 4 = 2^2, and 2 = 2^1, we get log_2(8) = 3, log_2(4) = 2, and log_2(2) = 1. Therefore, 3 + 2 - 1 = 4.",
  },
  {
    id: "jamb-math-105",
    exam: "jamb",
    subject: "mathematics",
    year: "2023",
    type: "mcq",
    topic: "Sets & Venn Diagrams",
    difficulty: "easy",
    question:
      "In a class of 40 students, 25 offer Biology and 20 offer Chemistry. If every student offers at least one of the two subjects, how many students offer both?",
    options: {
      A: "5",
      B: "10",
      C: "15",
      D: "20",
    },
    correctAnswer: "A",
    hint: "Use n(B U C) = n(B) + n(C) - n(B ∩ C).",
    explanation:
      "Let x be the number offering both. Since every student offers at least one subject, 40 = 25 + 20 - x, so 40 = 45 - x, giving x = 5.",
  },
  {
    id: "jamb-math-106",
    exam: "jamb",
    subject: "mathematics",
    year: "2020",
    type: "mcq",
    topic: "Matrices & Determinants",
    difficulty: "medium",
    question:
      "Find the determinant of the 2x2 matrix A = [[5, 3], [2, 4]].",
    options: {
      A: "10",
      B: "14",
      C: "20",
      D: "26",
    },
    correctAnswer: "B",
    hint: "For [[a, b], [c, d]], the determinant is ad - bc.",
    explanation:
      "det(A) = (5 * 4) - (3 * 2) = 20 - 6 = 14.",
  },
  {
    id: "jamb-math-107",
    exam: "jamb",
    subject: "mathematics",
    year: "2022",
    type: "mcq",
    topic: "Coordinate Geometry",
    difficulty: "medium",
    question:
      "Find the gradient of the straight line passing through the points P(2, -1) and Q(6, 7).",
    options: {
      A: "1/2",
      B: "2",
      C: "3/2",
      D: "4",
    },
    correctAnswer: "B",
    hint: "Use the gradient formula m = (y2 - y1) / (x2 - x1).",
    explanation:
      "m = (7 - (-1)) / (6 - 2) = (7 + 1) / 4 = 8 / 4 = 2.",
  },
  {
    id: "jamb-math-108",
    exam: "jamb",
    subject: "mathematics",
    year: "2024",
    type: "mcq",
    topic: "Permutations & Combinations",
    difficulty: "hard",
    question:
      "In how many ways can a quiz team of 4 students be selected from a group of 6 students?",
    options: {
      A: "12",
      B: "15",
      C: "24",
      D: "30",
    },
    correctAnswer: "B",
    hint: "Order of selection does not matter here, so use combinations: 6C4.",
    explanation:
      "6C4 = 6! / (4! * 2!) = (6 * 5) / (2 * 1) = 30 / 2 = 15 ways.",
  },
  {
    id: "jamb-math-109",
    exam: "jamb",
    subject: "mathematics",
    year: "2019",
    type: "mcq",
    topic: "Sequences & Series",
    difficulty: "medium",
    question:
      "The first term of an arithmetic progression (AP) is 3 and the common difference is 4. Find the 10th term.",
    options: {
      A: "35",
      B: "39",
      C: "40",
      D: "43",
    },
    correctAnswer: "B",
    hint: "Recall the nth term of an AP is T_n = a + (n - 1)d.",
    explanation:
      "With a = 3, d = 4, and n = 10: T_10 = 3 + (10 - 1)(4) = 3 + 36 = 39.",
  },

  // --- WAEC MCQs (8) ---
  {
    id: "waec-math-101",
    exam: "waec",
    subject: "mathematics",
    year: "2023",
    type: "mcq",
    topic: "Mensuration",
    difficulty: "medium",
    question:
      "Calculate the volume of a cylinder of radius 7 cm and height 10 cm. (Take pi = 22/7)",
    options: {
      A: "440 cm^3",
      B: "770 cm^3",
      C: "1540 cm^3",
      D: "3080 cm^3",
    },
    correctAnswer: "C",
    hint: "The volume of a cylinder is V = pi * r^2 * h.",
    explanation:
      "V = (22/7) * 7 * 7 * 10 = 22 * 7 * 10 = 1540 cm^3.",
  },
  {
    id: "waec-math-102",
    exam: "waec",
    subject: "mathematics",
    year: "2022",
    type: "mcq",
    topic: "Trigonometry",
    difficulty: "medium",
    question:
      "In a right-angled triangle, sin(theta) = 3/5 where theta is acute. Find cos(theta).",
    options: {
      A: "3/4",
      B: "4/5",
      C: "5/4",
      D: "4/3",
    },
    correctAnswer: "B",
    hint: "Use Pythagoras' theorem on a 3-4-5 right-angled triangle.",
    explanation:
      "Opposite = 3 and Hypotenuse = 5, so Adjacent = sqrt(5^2 - 3^2) = sqrt(25 - 9) = 4. Therefore, cos(theta) = Adjacent / Hypotenuse = 4/5.",
  },
  {
    id: "waec-math-103",
    exam: "waec",
    subject: "mathematics",
    year: "2021",
    type: "mcq",
    topic: "Probability",
    difficulty: "easy",
    question:
      "A fair six-sided die is tossed once. What is the probability of obtaining a prime number?",
    options: {
      A: "1/6",
      B: "1/3",
      C: "1/2",
      D: "2/3",
    },
    correctAnswer: "C",
    hint: "List the prime numbers between 1 and 6 (remember 1 is not prime).",
    explanation:
      "The possible outcomes are {1, 2, 3, 4, 5, 6}. The prime numbers are {2, 3, 5}, which is 3 outcomes out of 6. P(prime) = 3/6 = 1/2.",
  },
  {
    id: "waec-math-104",
    exam: "waec",
    subject: "mathematics",
    year: "2024",
    type: "mcq",
    topic: "Quadratic & Simultaneous Equations",
    difficulty: "medium",
    question: "Solve the simultaneous equations: 2x + y = 11 and x - y = 4.",
    options: {
      A: "x = 5, y = 1",
      B: "x = 4, y = 3",
      C: "x = 6, y = -1",
      D: "x = 5, y = -1",
    },
    correctAnswer: "A",
    hint: "Add the two equations together to eliminate y immediately.",
    explanation:
      "Adding (2x + y) + (x - y) = 11 + 4 gives 3x = 15, so x = 5. Substituting x = 5 into x - y = 4 gives 5 - y = 4, so y = 1.",
  },
  {
    id: "waec-math-105",
    exam: "waec",
    subject: "mathematics",
    year: "2020",
    type: "mcq",
    topic: "Circle Theorems",
    difficulty: "medium",
    question:
      "The angle subtended by an arc at the centre of a circle is 130 degrees. What angle does the same arc subtend at the circumference?",
    options: {
      A: "50 degrees",
      B: "65 degrees",
      C: "130 degrees",
      D: "260 degrees",
    },
    correctAnswer: "B",
    hint: "Recall the circle theorem relating the angle at the centre to the angle at the circumference.",
    explanation:
      "The angle subtended at the centre of a circle is twice the angle subtended at the circumference by the same arc. Thus, angle at circumference = 130 / 2 = 65 degrees.",
  },
  {
    id: "waec-math-106",
    exam: "waec",
    subject: "mathematics",
    year: "2023",
    type: "mcq",
    topic: "Variation",
    difficulty: "medium",
    question:
      "If y varies directly as x^2, and y = 36 when x = 3, find y when x = 5.",
    options: {
      A: "60",
      B: "75",
      C: "100",
      D: "144",
    },
    correctAnswer: "C",
    hint: "Write y = k*x^2, solve for the constant k first, then substitute x = 5.",
    explanation:
      "y = k*x^2. Substituting x = 3 and y = 36 gives 36 = k*(3^2) = 9k, so k = 4. When x = 5, y = 4*(5^2) = 4 * 25 = 100.",
  },
  {
    id: "waec-math-107",
    exam: "waec",
    subject: "mathematics",
    year: "2022",
    type: "mcq",
    topic: "Commercial Arithmetic",
    difficulty: "easy",
    question:
      "A trader bought a bag of rice for 40,000 naira and sold it for 46,000 naira. Calculate her percentage profit.",
    options: {
      A: "12%",
      B: "15%",
      C: "18%",
      D: "20%",
    },
    correctAnswer: "B",
    hint: "Percentage profit = (Profit / Cost Price) * 100%.",
    explanation:
      "Profit = 46,000 - 40,000 = 6,000 naira. Percentage profit = (6,000 / 40,000) * 100% = 15%.",
  },
  {
    id: "waec-math-108",
    exam: "waec",
    subject: "mathematics",
    year: "2021",
    type: "mcq",
    topic: "Inequalities",
    difficulty: "medium",
    question: "Solve the linear inequality: 3x - 5 <= 13.",
    options: {
      A: "x <= 4",
      B: "x <= 6",
      C: "x >= 6",
      D: "x < 6",
    },
    correctAnswer: "B",
    hint: "Add 5 to both sides first, then divide by 3.",
    explanation:
      "3x - 5 <= 13 implies 3x <= 18. Dividing both sides by 3 (positive) keeps the inequality sign unchanged: x <= 6.",
  },

  // --- NECO MCQs (4) ---
  {
    id: "neco-math-101",
    exam: "neco",
    subject: "mathematics",
    year: "2023",
    type: "mcq",
    topic: "Surds",
    difficulty: "medium",
    question: "Simplify sqrt(75) + sqrt(27) - sqrt(12).",
    options: {
      A: "4*sqrt(3)",
      B: "6*sqrt(3)",
      C: "8*sqrt(3)",
      D: "10*sqrt(3)",
    },
    correctAnswer: "B",
    hint: "Express each number inside the square root as a square number multiplied by 3.",
    explanation:
      "sqrt(75) = 5*sqrt(3), sqrt(27) = 3*sqrt(3), and sqrt(12) = 2*sqrt(3). Combining like surds: (5 + 3 - 2)*sqrt(3) = 6*sqrt(3).",
  },
  {
    id: "neco-math-102",
    exam: "neco",
    subject: "mathematics",
    year: "2022",
    type: "mcq",
    topic: "Number Bases",
    difficulty: "easy",
    question: "Convert 11011 (base 2) to base 10.",
    options: {
      A: "25",
      B: "26",
      C: "27",
      D: "29",
    },
    correctAnswer: "C",
    hint: "Multiply each binary digit by its place value: 16, 8, 4, 2, 1.",
    explanation:
      "11011_2 = (1 * 2^4) + (1 * 2^3) + (0 * 2^2) + (1 * 2^1) + (1 * 2^0) = 16 + 8 + 0 + 2 + 1 = 27.",
  },
  {
    id: "neco-math-103",
    exam: "neco",
    subject: "mathematics",
    year: "2024",
    type: "mcq",
    topic: "Statistics",
    difficulty: "easy",
    question: "Find the arithmetic mean of the numbers: 4, 7, 9, 10, 15.",
    options: {
      A: "8",
      B: "9",
      C: "10",
      D: "11",
    },
    correctAnswer: "B",
    hint: "Add all five numbers together and divide by 5.",
    explanation:
      "Sum = 4 + 7 + 9 + 10 + 15 = 45. Mean = 45 / 5 = 9.",
  },
  {
    id: "neco-math-104",
    exam: "neco",
    subject: "mathematics",
    year: "2021",
    type: "mcq",
    topic: "Trigonometry",
    difficulty: "hard",
    question:
      "A ship sails 6 km due East from port A to B, and then 8 km due North from B to C. Find the straight-line distance AC.",
    options: {
      A: "10 km",
      B: "12 km",
      C: "14 km",
      D: "15 km",
    },
    correctAnswer: "A",
    hint: "East and North are perpendicular, forming a right-angled triangle ABC.",
    explanation:
      "By Pythagoras' theorem, AC = sqrt(AB^2 + BC^2) = sqrt(6^2 + 8^2) = sqrt(36 + 64) = sqrt(100) = 10 km.",
  },

  // --- WAEC Theory (2) ---
  {
    id: "waec-math-theory-101",
    exam: "waec",
    subject: "mathematics",
    year: "2023",
    type: "theory",
    topic: "Quadratic & Simultaneous Equations",
    difficulty: "medium",
    maxMarks: 8,
    question:
      "Solve the quadratic equation 2x^2 - 5x - 12 = 0 by factorization, and hence state the positive value of x.",
    hint: "Find two numbers whose product is 2 * (-12) = -24 and whose sum is -5.",
    markingScheme: [
      "Split the middle term correctly: 2x^2 - 8x + 3x - 12 = 0 (2 marks)",
      "Factorize completely into (2x + 3)(x - 4) = 0 (2 marks)",
      "State both roots: x = -3/2 and x = 4 (2 marks)",
      "Identify the positive value: x = 4 (2 marks)",
    ],
    sampleAnswer:
      "2x^2 - 5x - 12 = 0\nProduct = 2 * (-12) = -24; Sum = -5 (numbers are -8 and +3).\n2x^2 - 8x + 3x - 12 = 0\n2x(x - 4) + 3(x - 4) = 0\n(2x + 3)(x - 4) = 0\nEither 2x + 3 = 0 => x = -3/2, or x - 4 = 0 => x = 4.\nTherefore, the positive value of x is 4.",
  },
  {
    id: "waec-math-theory-102",
    exam: "waec",
    subject: "mathematics",
    year: "2022",
    type: "theory",
    topic: "Mensuration",
    difficulty: "hard",
    maxMarks: 8,
    question:
      "A solid circular cone has base radius r = 6 cm and vertical height h = 8 cm. Calculate:\n(a) its slant height l;\n(b) its total surface area in terms of pi.",
    hint: "For a cone, slant height l = sqrt(r^2 + h^2), and total surface area = pi*r^2 + pi*r*l.",
    markingScheme: [
      "(a) Apply Pythagoras' theorem l = sqrt(6^2 + 8^2) (2 marks)",
      "(a) Obtain slant height l = 10 cm (1 mark)",
      "(b) State total surface area formula pi*r^2 + pi*r*l (2 marks)",
      "(b) Substitute r = 6, l = 10 to get 36*pi + 60*pi = 96*pi cm^2 (3 marks)",
    ],
    sampleAnswer:
      "(a) Slant height l = sqrt(r^2 + h^2) = sqrt(6^2 + 8^2) = sqrt(36 + 64) = sqrt(100) = 10 cm.\n(b) Total Surface Area = pi*r^2 + pi*r*l = pi*(6^2) + pi*(6)*(10) = 36*pi + 60*pi = 96*pi cm^2.",
  },

  // --- NECO Theory (2) ---
  {
    id: "neco-math-theory-101",
    exam: "neco",
    subject: "mathematics",
    year: "2023",
    type: "theory",
    topic: "Sequences & Series",
    difficulty: "medium",
    maxMarks: 8,
    question:
      "The 2nd term of a geometric progression (GP) is 6 and the 5th term is 48. Find:\n(a) the common ratio r;\n(b) the first term a;\n(c) the sum of the first 4 terms.",
    hint: "Use T_n = a * r^(n - 1) to form two equations and divide T_5 by T_2.",
    markingScheme: [
      "Form equations ar = 6 and ar^4 = 48 (2 marks)",
      "(a) Divide equations to obtain r^3 = 8, hence r = 2 (2 marks)",
      "(b) Substitute r = 2 into ar = 6 to obtain a = 3 (2 marks)",
      "(c) Compute S_4 = 3(2^4 - 1) / (2 - 1) = 45 (2 marks)",
    ],
    sampleAnswer:
      "(a) T_2 = ar = 6 and T_5 = ar^4 = 48.\nDividing T_5 by T_2: (ar^4)/(ar) = 48/6 => r^3 = 8 => r = 2.\n(b) Substituting r = 2 into ar = 6: 2a = 6 => a = 3.\n(c) S_4 = a(r^4 - 1)/(r - 1) = 3(16 - 1)/(2 - 1) = 3 * 15 = 45.",
  },
  {
    id: "neco-math-theory-102",
    exam: "neco",
    subject: "mathematics",
    year: "2022",
    type: "theory",
    topic: "Probability",
    difficulty: "medium",
    maxMarks: 6,
    question:
      "A bag contains 5 red balls and 3 blue balls. Two balls are drawn one after the other without replacement. Find the probability that:\n(a) both balls are red;\n(b) one ball is red and the other is blue.",
    hint: "Without replacement means the total number of balls drops from 8 to 7 on the second draw.",
    markingScheme: [
      "(a) P(RR) = (5/8) * (4/7) = 20/56 = 5/14 (2 marks)",
      "(b) Account for both orders: P(RB) + P(BR) (2 marks)",
      "(b) Compute (5/8)*(3/7) + (3/8)*(5/7) = 30/56 = 15/28 (2 marks)",
    ],
    sampleAnswer:
      "Total balls = 5 + 3 = 8.\n(a) P(both red) = (5/8) * (4/7) = 20/56 = 5/14.\n(b) P(one red and one blue) = P(RB) + P(BR) = (5/8)*(3/7) + (3/8)*(5/7) = 15/56 + 15/56 = 30/56 = 15/28.",
  },

  // =========================================================================
  // DIGITAL TECHNOLOGY / DATA PROCESSING / ICT (25 QUESTIONS)
  // =========================================================================

  // --- JAMB MCQs (9) ---
  {
    id: "jamb-dt-101",
    exam: "jamb",
    subject: "digital-technology",
    year: "2023",
    type: "mcq",
    topic: "Number Systems & Conversions",
    difficulty: "medium",
    question: "Convert the binary number 11110101 (base 2) to hexadecimal.",
    options: {
      A: "E5",
      B: "F5",
      C: "F3",
      D: "D5",
    },
    correctAnswer: "B",
    hint: "Group the 8 binary digits into two 4-bit nibbles from right to left: 1111 and 0101.",
    explanation:
      "Split 11110101 into 1111 (8+4+2+1 = 15 = F in hex) and 0101 (4+1 = 5 in hex). Therefore, the hexadecimal value is F5.",
  },
  {
    id: "jamb-dt-102",
    exam: "jamb",
    subject: "digital-technology",
    year: "2022",
    type: "mcq",
    topic: "Logic Gates",
    difficulty: "easy",
    question:
      "Which logic gate outputs 1 (HIGH) ONLY when all of its inputs are 1 (HIGH)?",
    options: {
      A: "OR gate",
      B: "XOR gate",
      C: "AND gate",
      D: "NAND gate",
    },
    correctAnswer: "C",
    hint: "Think of everyday logic: both condition A AND condition B must be true.",
    explanation:
      "An AND gate produces an output of 1 if and only if all its inputs are 1. Any 0 input results in an output of 0.",
  },
  {
    id: "jamb-dt-103",
    exam: "jamb",
    subject: "digital-technology",
    year: "2024",
    type: "mcq",
    topic: "Database Management & SQL",
    difficulty: "medium",
    question:
      "In a relational database, which SQL command is used to retrieve specific records from a table?",
    options: {
      A: "UPDATE",
      B: "SELECT",
      C: "INSERT",
      D: "CREATE",
    },
    correctAnswer: "B",
    hint: "Which SQL keyword begins a read query?",
    explanation:
      "The SELECT statement queries and retrieves data from one or more database tables. INSERT adds rows, UPDATE modifies rows, and CREATE defines new tables.",
  },
  {
    id: "jamb-dt-104",
    exam: "jamb",
    subject: "digital-technology",
    year: "2021",
    type: "mcq",
    topic: "Computer Networking",
    difficulty: "easy",
    question:
      "Which network device forwards data packets between different computer networks using IP addresses?",
    options: {
      A: "Hub",
      B: "Repeater",
      C: "Router",
      D: "Modem",
    },
    correctAnswer: "C",
    hint: "This device operates at the Network Layer (Layer 3) and determines the best path between networks.",
    explanation:
      "A router inspects destination IP addresses and forwards packets across different networks (such as connecting a school LAN to the internet).",
  },
  {
    id: "jamb-dt-105",
    exam: "jamb",
    subject: "digital-technology",
    year: "2023",
    type: "mcq",
    topic: "Spreadsheets",
    difficulty: "medium",
    question:
      "In Microsoft Excel, what will the formula =AVERAGE(B2:B5) return if B2=10, B3=20, B4=30, and B5=40?",
    options: {
      A: "20",
      B: "25",
      C: "40",
      D: "100",
    },
    correctAnswer: "B",
    hint: "AVERAGE sums the four cells and divides by 4.",
    explanation:
      "Sum of B2:B5 = 10 + 20 + 30 + 40 = 100. Dividing by 4 cells gives 100 / 4 = 25.",
  },
  {
    id: "jamb-dt-106",
    exam: "jamb",
    subject: "digital-technology",
    year: "2020",
    type: "mcq",
    topic: "Cybersecurity",
    difficulty: "easy",
    question:
      "A deceptive email pretending to come from a legitimate bank to steal a user's password or BVN is an example of _____.",
    options: {
      A: "phishing",
      B: "defragmentation",
      C: "encryption",
      D: "tunnelling",
    },
    correctAnswer: "A",
    hint: "Attackers 'fish' for sensitive credentials using fake messages.",
    explanation:
      "Phishing is a social-engineering attack where fraudulent emails or websites impersonate trusted organizations to trick victims into revealing sensitive data.",
  },
  {
    id: "jamb-dt-107",
    exam: "jamb",
    subject: "digital-technology",
    year: "2024",
    type: "mcq",
    topic: "Cloud Computing",
    difficulty: "medium",
    question:
      "Which cloud computing service model provides end-users with ready-to-use software applications over the internet, such as Google Docs or Microsoft 365?",
    options: {
      A: "IaaS (Infrastructure as a Service)",
      B: "PaaS (Platform as a Service)",
      C: "SaaS (Software as a Service)",
      D: "DBaaS (Database as a Service)",
    },
    correctAnswer: "C",
    hint: "End users access complete applications directly via a browser without managing servers or code.",
    explanation:
      "SaaS (Software as a Service) delivers fully managed applications over the internet, whereas PaaS provides developer platforms and IaaS provides raw virtualized hardware.",
  },
  {
    id: "jamb-dt-108",
    exam: "jamb",
    subject: "digital-technology",
    year: "2022",
    type: "mcq",
    topic: "System Development",
    difficulty: "medium",
    question:
      "In the System Development Life Cycle (SDLC), which phase checks whether a proposed system is technically, economically, and operationally viable?",
    options: {
      A: "Feasibility study",
      B: "System maintenance",
      C: "Coding and testing",
      D: "System deployment",
    },
    correctAnswer: "A",
    hint: "This early assessment happens before full-scale design or coding begins.",
    explanation:
      "A feasibility study evaluates technical, economic, legal, and operational viability before committing resources to build the new system.",
  },
  {
    id: "jamb-dt-109",
    exam: "jamb",
    subject: "digital-technology",
    year: "2023",
    type: "mcq",
    topic: "Logic Gates",
    difficulty: "hard",
    question:
      "What is the output of a 2-input NAND gate when Input A = 1 and Input B = 1?",
    options: {
      A: "0",
      B: "1",
      C: "2",
      D: "Undefined",
    },
    correctAnswer: "A",
    hint: "NAND is NOT-AND: first compute A AND B, then invert the result.",
    explanation:
      "For A = 1 and B = 1, A AND B = 1. Inverting 1 with NOT gives 0. Thus, NAND(1, 1) = 0.",
  },

  // --- WAEC MCQs (8) ---
  {
    id: "waec-dt-101",
    exam: "waec",
    subject: "digital-technology",
    year: "2023",
    type: "mcq",
    topic: "Database Management & SQL",
    difficulty: "easy",
    question:
      "In a relational database table, a field (or combination of fields) that uniquely identifies each record is called a _____.",
    options: {
      A: "foreign key",
      B: "primary key",
      C: "candidate attribute",
      D: "data type",
    },
    correctAnswer: "B",
    hint: "It is the main unique, non-null identifier for every row in a table.",
    explanation:
      "A primary key uniquely identifies each record in a table and cannot contain NULL or duplicate values.",
  },
  {
    id: "waec-dt-102",
    exam: "waec",
    subject: "digital-technology",
    year: "2022",
    type: "mcq",
    topic: "Number Systems & Conversions",
    difficulty: "medium",
    question: "Convert the hexadecimal number 2A (base 16) to base 10 (decimal).",
    options: {
      A: "32",
      B: "40",
      C: "42",
      D: "52",
    },
    correctAnswer: "C",
    hint: "In hexadecimal, A represents 10. Multiply each digit by powers of 16.",
    explanation:
      "2A_16 = (2 * 16^1) + (10 * 16^0) = 32 + 10 = 42 in base 10.",
  },
  {
    id: "waec-dt-103",
    exam: "waec",
    subject: "digital-technology",
    year: "2021",
    type: "mcq",
    topic: "Spreadsheets",
    difficulty: "medium",
    question:
      "In Excel, which symbol makes a cell reference absolute (so it does not change when copied across rows or columns), as in =$C$1*B2?",
    options: {
      A: "#",
      B: "$",
      C: "&",
      D: "@",
    },
    correctAnswer: "B",
    hint: "Look closely at the character placed before 'C' and '1' in =$C$1*B2.",
    explanation:
      "The dollar sign ($) locks the column and/or row in a spreadsheet formula, creating an absolute cell reference.",
  },
  {
    id: "waec-dt-104",
    exam: "waec",
    subject: "digital-technology",
    year: "2024",
    type: "mcq",
    topic: "Computer Networking",
    difficulty: "medium",
    question:
      "Which network topology connects all devices to a single central switch or hub?",
    options: {
      A: "Bus topology",
      B: "Ring topology",
      C: "Star topology",
      D: "Mesh topology",
    },
    correctAnswer: "C",
    hint: "Imagine spokes radiating outward from a single central point.",
    explanation:
      "In a star topology, every node has a dedicated cable to a central switch or hub, making fault isolation easy.",
  },
  {
    id: "waec-dt-105",
    exam: "waec",
    subject: "digital-technology",
    year: "2020",
    type: "mcq",
    topic: "Cybersecurity",
    difficulty: "medium",
    question:
      "The process of converting readable plaintext into unreadable ciphertext to protect data during transmission is known as _____.",
    options: {
      A: "compression",
      B: "encryption",
      C: "normalization",
      D: "hashing",
    },
    correctAnswer: "B",
    hint: "Only authorized parties with the right key can reverse this process (decryption).",
    explanation:
      "Encryption scrambles readable plaintext into ciphertext using an algorithm and key so unauthorized users cannot read it.",
  },
  {
    id: "waec-dt-106",
    exam: "waec",
    subject: "digital-technology",
    year: "2023",
    type: "mcq",
    topic: "Database Management & SQL",
    difficulty: "hard",
    question:
      "Which SQL clause is used to filter rows returned by a SELECT query based on a condition?",
    options: {
      A: "ORDER BY",
      B: "GROUP BY",
      C: "WHERE",
      D: "JOIN",
    },
    correctAnswer: "C",
    hint: "ORDER BY sorts rows and GROUP BY aggregates them; which clause specifies a condition?",
    explanation:
      "The WHERE clause filters records so that only rows satisfying the specified condition are returned.",
  },
  {
    id: "waec-dt-107",
    exam: "waec",
    subject: "digital-technology",
    year: "2022",
    type: "mcq",
    topic: "System Development",
    difficulty: "easy",
    question:
      "In a program flowchart, which symbol represents a decision point (a Yes/No or True/False condition)?",
    options: {
      A: "Rectangle",
      B: "Oval",
      C: "Diamond",
      D: "Parallelogram",
    },
    correctAnswer: "C",
    hint: "An oval is Start/Stop, a rectangle is a process, and a parallelogram is Input/Output.",
    explanation:
      "A diamond symbol denotes a decision or branching condition with two or more outgoing paths (e.g., Yes/No).",
  },
  {
    id: "waec-dt-108",
    exam: "waec",
    subject: "digital-technology",
    year: "2021",
    type: "mcq",
    topic: "Logic Gates",
    difficulty: "medium",
    question:
      "Which logic gate produces an output of 1 ONLY when its two inputs are different (one is 0 and the other is 1)?",
    options: {
      A: "AND",
      B: "OR",
      C: "NOR",
      D: "XOR",
    },
    correctAnswer: "D",
    hint: "It stands for 'Exclusive OR'—one or the other, but not both.",
    explanation:
      "An XOR (Exclusive OR) gate outputs 1 when the inputs differ (0,1 or 1,0) and outputs 0 when the inputs are identical (0,0 or 1,1).",
  },

  // --- NECO MCQs (4) ---
  {
    id: "neco-dt-101",
    exam: "neco",
    subject: "digital-technology",
    year: "2023",
    type: "mcq",
    topic: "Number Systems & Conversions",
    difficulty: "medium",
    question: "Add the binary numbers 1011 (base 2) and 0110 (base 2).",
    options: {
      A: "10001 (base 2)",
      B: "10011 (base 2)",
      C: "11001 (base 2)",
      D: "10101 (base 2)",
    },
    correctAnswer: "A",
    hint: "Remember in binary addition: 1 + 1 = 0 carry 1, and 1 + 1 + 1 = 1 carry 1.",
    explanation:
      "1011_2 = 11 and 0110_2 = 6. Their sum is 17, which in binary is 16 + 1 = 10001_2.",
  },
  {
    id: "neco-dt-102",
    exam: "neco",
    subject: "digital-technology",
    year: "2022",
    type: "mcq",
    topic: "Cloud Computing",
    difficulty: "easy",
    question:
      "Which of the following is a primary advantage of cloud storage over storing data solely on a single local hard drive?",
    options: {
      A: "It requires no internet connection to sync files",
      B: "Data can be accessed from multiple devices and backed up off-site",
      C: "It eliminates the need for passwords",
      D: "It increases the physical weight of the computer",
    },
    correctAnswer: "B",
    hint: "Think about what happens if your laptop crashes or is stolen.",
    explanation:
      "Cloud storage keeps data off-site on remote servers, protecting against local hardware failure and enabling access from any authorized device.",
  },
  {
    id: "neco-dt-103",
    exam: "neco",
    subject: "digital-technology",
    year: "2024",
    type: "mcq",
    topic: "Spreadsheets",
    difficulty: "easy",
    question:
      "Which Excel function counts how many cells in a given range contain numeric values?",
    options: {
      A: "SUM",
      B: "COUNT",
      C: "MAX",
      D: "IF",
    },
    correctAnswer: "B",
    hint: "SUM adds values, MAX finds the largest; which one counts numeric entries?",
    explanation:
      "The COUNT function counts the number of cells in a range that contain numbers.",
  },
  {
    id: "neco-dt-104",
    exam: "neco",
    subject: "digital-technology",
    year: "2021",
    type: "mcq",
    topic: "Computer Networking",
    difficulty: "medium",
    question: "What does the acronym DNS stand for in computer networking?",
    options: {
      A: "Digital Network Service",
      B: "Domain Name System",
      C: "Data Node Server",
      D: "Dynamic Network Security",
    },
    correctAnswer: "B",
    hint: "It acts like the internet's phonebook, translating human-readable domain names into IP addresses.",
    explanation:
      "DNS stands for Domain Name System, which resolves domain names (like example.com) into numeric IP addresses.",
  },

  // --- WAEC Theory (2) ---
  {
    id: "waec-dt-theory-101",
    exam: "waec",
    subject: "digital-technology",
    year: "2023",
    type: "theory",
    topic: "Database Management & SQL",
    difficulty: "medium",
    maxMarks: 6,
    question:
      "A school database contains a table named Students with columns StudentID, FullName, Class, and Score.\n(a) Define a primary key and identify the best primary key from the columns listed.\n(b) Write an SQL query to display the FullName and Score of all students in 'SS3' who scored at least 70.",
    hint: "Use SELECT, FROM, and WHERE with AND to combine the two conditions.",
    markingScheme: [
      "(a) Define a primary key as a unique, non-null identifier for each record and identify StudentID (2 marks)",
      "(b) Write SELECT FullName, Score FROM Students (2 marks)",
      "(b) Write WHERE Class = 'SS3' AND Score >= 70 (2 marks)",
    ],
    sampleAnswer:
      "(a) A primary key is a column (or set of columns) that uniquely identifies every record in a database table without duplicates or NULL values. The best primary key is StudentID.\n\n(b)\nSELECT FullName, Score\nFROM Students\nWHERE Class = 'SS3' AND Score >= 70;",
  },
  {
    id: "waec-dt-theory-102",
    exam: "waec",
    subject: "digital-technology",
    year: "2022",
    type: "theory",
    topic: "Logic Gates",
    difficulty: "medium",
    maxMarks: 6,
    question:
      "(a) Write the complete truth table for a 2-input XOR gate with inputs A and B and output Y.\n(b) State one practical difference between an OR gate and an XOR gate.",
    hint: "An XOR gate outputs 1 only when the two inputs are different.",
    markingScheme: [
      "(a) List all 4 input combinations (00, 01, 10, 11) accurately (1 mark)",
      "(a) State correct XOR outputs: 0, 1, 1, 0 respectively (3 marks)",
      "(b) Explain that OR outputs 1 when both inputs are 1, whereas XOR outputs 0 when both inputs are 1 (2 marks)",
    ],
    sampleAnswer:
      "(a) Truth table for 2-input XOR gate (Y = A XOR B):\nA = 0, B = 0 => Y = 0\nA = 0, B = 1 => Y = 1\nA = 1, B = 0 => Y = 1\nA = 1, B = 1 => Y = 0\n\n(b) Difference: When both inputs are 1 (A = 1, B = 1), an OR gate outputs 1, whereas an XOR gate outputs 0.",
  },

  // --- NECO Theory (2) ---
  {
    id: "neco-dt-theory-101",
    exam: "neco",
    subject: "digital-technology",
    year: "2023",
    type: "theory",
    topic: "Cybersecurity",
    difficulty: "medium",
    maxMarks: 8,
    question:
      "Explain four practical measures a secondary school can implement to protect its computer laboratory and student records from malware and unauthorized access.",
    hint: "Think across software protection, user authentication, data backups, and physical/network controls.",
    markingScheme: [
      "Install and regularly update reputable antivirus/anti-malware software (2 marks)",
      "Enforce strong passwords and role-based user accounts (2 marks)",
      "Perform regular automated off-site or cloud backups of student records (2 marks)",
      "Restrict untrusted USB flash drives and enable a firewall/web filter (2 marks)",
    ],
    sampleAnswer:
      "1. Antivirus Protection: Install reputable anti-malware software on all lab computers and schedule automatic signature updates.\n2. Access Control & Strong Passwords: Use separate standard user accounts for students and password-protected administrator accounts for staff handling records.\n3. Regular Off-Site Backups: Back up student records weekly to encrypted cloud storage or an external drive kept securely off-site.\n4. USB & Network Controls: Disable autorun for external USB drives, scan flash drives before use, and enable a network firewall to block malicious websites.",
  },
  {
    id: "neco-dt-theory-102",
    exam: "neco",
    subject: "digital-technology",
    year: "2022",
    type: "theory",
    topic: "System Development",
    difficulty: "medium",
    maxMarks: 6,
    question:
      "Outline three stages of the System Development Life Cycle (SDLC) in order, briefly explaining what happens at each stage.",
    hint: "Start from understanding the problem/feasibility, move to designing the solution, and then building/testing it.",
    markingScheme: [
      "Stage 1: Feasibility Study / Problem Definition — defining the problem and checking technical, economic, and operational viability (2 marks)",
      "Stage 2: System Analysis & Design — gathering user requirements and designing data structures, interfaces, and workflows (2 marks)",
      "Stage 3: Implementation & Testing — writing code, migrating data, and testing for defects before deployment (2 marks)",
    ],
    sampleAnswer:
      "1. Feasibility Study: The team defines the problem and evaluates whether the proposed system is technically, economically, and operationally viable.\n2. System Analysis & Design: Analysts gather user requirements and design the database schema, user interfaces, and system architecture.\n3. Implementation & Testing: Developers build the software and run unit, integration, and user acceptance tests to fix bugs before deployment.",
  },
];
