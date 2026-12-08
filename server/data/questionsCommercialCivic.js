/**
 * Curated Commercial & Civic Past Questions for Hannah's Study Guide
 * Subjects: Economics (25), Financial Accounting (25), Civic Education (25)
 * Total: 75 authentic Nigerian JAMB UTME, WAEC WASSCE, and NECO SSCE questions.
 */

export const COMMERCIAL_CIVIC_QUESTIONS = [
  // =========================================================================
  // ECONOMICS (25 Questions: 9 JAMB MCQ, 8 WAEC MCQ, 4 NECO MCQ, 2 WAEC Theory, 2 NECO Theory)
  // =========================================================================

  // --- Economics: JAMB MCQs (9) ---
  {
    id: "jamb-econ-101",
    exam: "jamb",
    subject: "economics",
    year: "2023",
    type: "mcq",
    topic: "Demand & Supply",
    difficulty: "medium",
    question:
      "Given the demand function Qd = 60 - 2P and the supply function Qs = 12 + 4P, what are the equilibrium price and equilibrium quantity?",
    options: {
      A: "P = ₦6, Q = 48 units",
      B: "P = ₦8, Q = 44 units",
      C: "P = ₦10, Q = 40 units",
      D: "P = ₦12, Q = 36 units",
    },
    correctAnswer: "B",
    hint: "At market equilibrium, quantity demanded equals quantity supplied (Qd = Qs). Solve for P first, then substitute P back into either equation.",
    explanation:
      "Set Qd = Qs: 60 - 2P = 12 + 4P. Collect like terms: 60 - 12 = 4P + 2P, so 48 = 6P, giving P = ₦8. Substitute P = 8 into Qd: 60 - 2(8) = 60 - 16 = 44 units.",
  },
  {
    id: "jamb-econ-102",
    exam: "jamb",
    subject: "economics",
    year: "2022",
    type: "mcq",
    topic: "Elasticity",
    difficulty: "medium",
    question:
      "When the price of a commodity rises from ₦200 to ₦250, the quantity demanded falls from 100 units to 80 units. What is the price elasticity of demand?",
    options: {
      A: "0.4",
      B: "0.8",
      C: "1.25",
      D: "2.0",
    },
    correctAnswer: "B",
    hint: "Compute the percentage change in quantity demanded and divide it by the percentage change in price (ignore the negative sign for the magnitude).",
    explanation:
      "Percentage change in price = ((250 - 200) / 200) × 100% = +25%. Percentage change in quantity demanded = ((80 - 100) / 100) × 100% = -20%. Price elasticity of demand (magnitude) = |-20% / 25%| = 0.8 (inelastic).",
  },
  {
    id: "jamb-econ-103",
    exam: "jamb",
    subject: "economics",
    year: "2021",
    type: "mcq",
    topic: "Elasticity",
    difficulty: "easy",
    question:
      "If a 10% increase in the price of Milo leads to a 15% increase in the quantity demanded of Bournvita, the cross elasticity of demand between the two goods is:",
    options: {
      A: "-1.5, showing they are complementary goods",
      B: "+0.67, showing they are inferior goods",
      C: "+1.5, showing they are substitute goods",
      D: "-0.67, showing they are normal goods",
    },
    correctAnswer: "C",
    hint: "Cross elasticity of demand = (% change in Qd of Good Y) / (% change in Price of Good X). A positive sign indicates substitutes.",
    explanation:
      "Cross elasticity of demand = +15% / +10% = +1.5. Because the coefficient is positive, an increase in the price of Milo increases the demand for Bournvita, confirming they are substitute goods.",
  },
  {
    id: "jamb-econ-104",
    exam: "jamb",
    subject: "economics",
    year: "2023",
    type: "mcq",
    topic: "Production",
    difficulty: "medium",
    question:
      "A firm employs 4 workers and produces a total output of 80 units. When a 5th worker is hired, total output rises to 95 units. What are the marginal product (MP) and average product (AP) of the 5th worker?",
    options: {
      A: "MP = 15 units, AP = 19 units",
      B: "MP = 19 units, AP = 15 units",
      C: "MP = 15 units, AP = 20 units",
      D: "MP = 95 units, AP = 19 units",
    },
    correctAnswer: "A",
    hint: "Marginal product is the extra output from the additional worker (TP5 - TP4), while average product is total output divided by total workers (TP5 / 5).",
    explanation:
      "Marginal Product (MP) = 95 - 80 = 15 units. Average Product (AP) at 5 workers = 95 / 5 = 19 units.",
  },
  {
    id: "jamb-econ-105",
    exam: "jamb",
    subject: "economics",
    year: "2020",
    type: "mcq",
    topic: "Market Structures",
    difficulty: "easy",
    question:
      "In the short run, a perfectly competitive firm maximizes its profit (or minimizes its loss) at the output level where:",
    options: {
      A: "Average revenue equals average total cost",
      B: "Marginal cost equals marginal revenue and MC is rising",
      C: "Total revenue is at its maximum",
      D: "Average fixed cost equals marginal cost",
    },
    correctAnswer: "B",
    hint: "Think of the universal profit-maximizing condition for firms, plus the second-order condition on the marginal cost curve.",
    explanation:
      "A firm maximizes profit where Marginal Cost (MC) equals Marginal Revenue (MR), provided the MC curve cuts the MR curve from below (i.e., MC is rising at that point).",
  },
  {
    id: "jamb-econ-106",
    exam: "jamb",
    subject: "economics",
    year: "2022",
    type: "mcq",
    topic: "Money & Banking",
    difficulty: "medium",
    question:
      "If the Central Bank of Nigeria (CBN) sets the cash reserve ratio at 20% and commercial banks receive a fresh deposit of ₦100,000, what is the maximum total deposit the banking system can create?",
    options: {
      A: "₦200,000",
      B: "₦400,000",
      C: "₦500,000",
      D: "₦1,000,000",
    },
    correctAnswer: "C",
    hint: "First calculate the credit multiplier using 1 / (Cash Reserve Ratio), then multiply by the initial deposit.",
    explanation:
      "Money/credit multiplier = 1 / 0.20 = 5. Maximum total deposit created = Initial deposit × Multiplier = ₦100,000 × 5 = ₦500,000 (of which ₦400,000 is newly created credit).",
  },
  {
    id: "jamb-econ-107",
    exam: "jamb",
    subject: "economics",
    year: "2021",
    type: "mcq",
    topic: "Inflation",
    difficulty: "easy",
    question:
      "Which of the following monetary policy instruments can the Central Bank use to curb demand-pull inflation?",
    options: {
      A: "Lowering the bank rate (Monetary Policy Rate)",
      B: "Buying government securities in the open market",
      C: "Raising the cash reserve ratio and selling treasury bills",
      D: "Reducing the legal reserve requirement",
    },
    correctAnswer: "C",
    hint: "To fight inflation, the Central Bank needs a contractionary monetary policy that reduces money supply in circulation.",
    explanation:
      "Raising the cash reserve ratio reduces commercial banks' capacity to lend, and selling treasury bills (Open Market Operations) withdraws excess liquidity from the economy, thereby curbing demand-pull inflation.",
  },
  {
    id: "jamb-econ-108",
    exam: "jamb",
    subject: "economics",
    year: "2023",
    type: "mcq",
    topic: "National Income",
    difficulty: "medium",
    question:
      "Using the expenditure approach, calculate Gross Domestic Product (GDP) at market prices if Consumption = ₦400bn, Investment = ₦150bn, Government spending = ₦120bn, Exports = ₦80bn, and Imports = ₦50bn.",
    options: {
      A: "₦670 billion",
      B: "₦700 billion",
      C: "₦750 billion",
      D: "₦800 billion",
    },
    correctAnswer: "B",
    hint: "Recall the expenditure formula: GDP = C + I + G + (X - M).",
    explanation:
      "GDP = C + I + G + (X - M) = 400 + 150 + 120 + (80 - 50) = 670 + 30 = ₦700 billion.",
  },
  {
    id: "jamb-econ-109",
    exam: "jamb",
    subject: "economics",
    year: "2022",
    type: "mcq",
    topic: "International Trade",
    difficulty: "easy",
    question:
      "A country is said to have a favourable terms of trade when:",
    options: {
      A: "The volume of its imports exceeds the volume of its exports",
      B: "The index of export prices rises faster than the index of import prices",
      C: "Its balance of payments is in deficit",
      D: "It imposes high tariffs on all imported raw materials",
    },
    correctAnswer: "B",
    hint: "Terms of trade compares the average price of exports to the average price of imports: (Px / Pm) × 100.",
    explanation:
      "Terms of Trade = (Index of Export Prices / Index of Import Prices) × 100. When export prices rise relative to import prices, a country can buy more imports per unit of export, giving a favourable terms of trade.",
  },

  // --- Economics: WAEC MCQs (8) ---
  {
    id: "waec-econ-101",
    exam: "waec",
    subject: "economics",
    year: "2023",
    type: "mcq",
    topic: "Demand & Supply",
    difficulty: "easy",
    question:
      "Which of the following factors will cause a rightward shift of the demand curve for bread?",
    options: {
      A: "A fall in the price of bread",
      B: "An increase in the price of yam (a substitute)",
      C: "An increase in the cost of flour",
      D: "A decrease in consumers' disposable income (assuming bread is normal)",
    },
    correctAnswer: "B",
    hint: "A change in the commodity's own price causes a movement along the curve, whereas a change in the price of a substitute shifts the entire curve.",
    explanation:
      "When the price of a substitute (yam) rises, consumers switch to bread, increasing the demand for bread at every price level and shifting the demand curve to the right.",
  },
  {
    id: "waec-econ-102",
    exam: "waec",
    subject: "economics",
    year: "2022",
    type: "mcq",
    topic: "Production",
    difficulty: "medium",
    question:
      "A bakery incurs a fixed cost of ₦5,000 and a variable cost of ₦15,000 to produce 100 loaves of bread. What is the average total cost (ATC) per loaf?",
    options: {
      A: "₦50",
      B: "₦150",
      C: "₦200",
      D: "₦250",
    },
    correctAnswer: "C",
    hint: "Total Cost (TC) = Fixed Cost + Variable Cost. Divide TC by total output to get ATC.",
    explanation:
      "Total Cost = ₦5,000 + ₦15,000 = ₦20,000. Average Total Cost = TC / Output = ₦20,000 / 100 = ₦200 per loaf.",
  },
  {
    id: "waec-econ-103",
    exam: "waec",
    subject: "economics",
    year: "2021",
    type: "mcq",
    topic: "Market Structures",
    difficulty: "medium",
    question:
      "Which market structure is characterized by many sellers, product differentiation, free entry and exit, and heavy reliance on advertising?",
    options: {
      A: "Perfect competition",
      B: "Pure monopoly",
      C: "Monopolistic competition",
      D: "Oligopoly",
    },
    correctAnswer: "C",
    hint: "Unlike perfect competition where products are identical, this market features differentiated brands (e.g., soaps, restaurants).",
    explanation:
      "Monopolistic competition combines many firms and free entry/exit with differentiated products, making non-price competition like branding and advertising essential.",
  },
  {
    id: "waec-econ-104",
    exam: "waec",
    subject: "economics",
    year: "2023",
    type: "mcq",
    topic: "Money & Banking",
    difficulty: "easy",
    question:
      "Which function of money enables goods and services to be bought on credit and paid for at a future date?",
    options: {
      A: "Medium of exchange",
      B: "Store of value",
      C: "Unit of account",
      D: "Standard of deferred payment",
    },
    correctAnswer: "D",
    hint: "Look for the function that specifically relates to future settlement of debts and credit transactions.",
    explanation:
      "As a standard of deferred payment, money provides a reliable unit in which future obligations, loans, and hire-purchase agreements can be expressed and settled.",
  },
  {
    id: "waec-econ-105",
    exam: "waec",
    subject: "economics",
    year: "2020",
    type: "mcq",
    topic: "Inflation",
    difficulty: "medium",
    question:
      "Inflation caused by a sharp rise in the prices of imported raw materials, electricity tariffs, and wages is best described as:",
    options: {
      A: "Demand-pull inflation",
      B: "Cost-push inflation",
      C: "Creeping inflation",
      D: "Imported deflation",
    },
    correctAnswer: "B",
    hint: "When production inputs become more expensive, producers pass the higher costs on to consumers via higher prices.",
    explanation:
      "Cost-push inflation occurs when rising costs of production (wages, energy, imported inputs) force firms to raise prices to maintain their profit margins.",
  },
  {
    id: "waec-econ-106",
    exam: "waec",
    subject: "economics",
    year: "2022",
    type: "mcq",
    topic: "National Income",
    difficulty: "medium",
    question:
      "Which of the following is excluded when computing National Income to avoid the problem of double counting?",
    options: {
      A: "Net factor income from abroad",
      B: "Value of final consumer goods",
      C: "Value of intermediate goods",
      D: "Government expenditure on public infrastructure",
    },
    correctAnswer: "C",
    hint: "Counting both flour sold to a baker and the final loaf of bread would count the flour twice.",
    explanation:
      "Intermediate goods are inputs used up in producing final goods. Including them alongside final output would result in double counting, so only final goods (or value added at each stage) are counted.",
  },
  {
    id: "waec-econ-107",
    exam: "waec",
    subject: "economics",
    year: "2021",
    type: "mcq",
    topic: "International Trade",
    difficulty: "easy",
    question:
      "The principle of comparative cost advantage states that a country should specialize in producing and exporting goods in which it has:",
    options: {
      A: "The highest absolute cost of production",
      B: "The lowest opportunity cost of production",
      C: "Zero transport costs",
      D: "The largest domestic market",
    },
    correctAnswer: "B",
    hint: "David Ricardo's theory focuses on relative efficiency measured by what must be given up to produce a good.",
    explanation:
      "Under comparative advantage, even if one country is more efficient in all goods, both countries gain from trade when each specializes in the good it produces at a lower opportunity cost.",
  },
  {
    id: "waec-econ-108",
    exam: "waec",
    subject: "economics",
    year: "2023",
    type: "mcq",
    topic: "Production",
    difficulty: "medium",
    question:
      "The law of diminishing returns begins to operate in the short run when:",
    options: {
      A: "All factors of production are varied simultaneously",
      B: "Total product becomes zero",
      C: "Marginal product of the variable factor starts to decline",
      D: "Average fixed cost rises continuously",
    },
    correctAnswer: "C",
    hint: "This law applies when at least one factor is fixed and successive units of a variable factor (like labour) are added.",
    explanation:
      "The law of diminishing returns states that as more units of a variable factor are combined with a fixed factor, a point is reached where the marginal product (extra output per additional unit) begins to fall.",
  },

  // --- Economics: NECO MCQs (4) ---
  {
    id: "neco-econ-101",
    exam: "neco",
    subject: "economics",
    year: "2023",
    type: "mcq",
    topic: "Elasticity",
    difficulty: "medium",
    question:
      "If the demand for a product is price inelastic, a decrease in its price will cause total revenue to:",
    options: {
      A: "Increase",
      B: "Decrease",
      C: "Remain unchanged",
      D: "Become zero",
    },
    correctAnswer: "B",
    hint: "With inelastic demand, the percentage increase in quantity demanded is smaller than the percentage fall in price.",
    explanation:
      "When demand is price inelastic (PED < 1), a price cut leads to a proportionately smaller rise in quantity demanded, so Total Revenue (P × Q) decreases.",
  },
  {
    id: "neco-econ-102",
    exam: "neco",
    subject: "economics",
    year: "2022",
    type: "mcq",
    topic: "Money & Banking",
    difficulty: "easy",
    question:
      "Which institution in Nigeria is primarily responsible for insuring depositors' funds against bank failure?",
    options: {
      A: "Securities and Exchange Commission (SEC)",
      B: "Nigeria Deposit Insurance Corporation (NDIC)",
      C: "Nigerian Stock Exchange (NGX)",
      D: "Bank of Industry (BOI)",
    },
    correctAnswer: "B",
    hint: "Its name literally includes 'Deposit Insurance'.",
    explanation:
      "The Nigeria Deposit Insurance Corporation (NDIC) protects depositors by guaranteeing insured deposits in licensed banks and assisting in orderly bank resolution.",
  },
  {
    id: "neco-econ-103",
    exam: "neco",
    subject: "economics",
    year: "2021",
    type: "mcq",
    topic: "National Income",
    difficulty: "medium",
    question:
      "How is Gross National Product (GNP) derived from Gross Domestic Product (GDP)?",
    options: {
      A: "GDP minus depreciation",
      B: "GDP plus net factor income from abroad",
      C: "GDP minus indirect taxes plus subsidies",
      D: "GDP plus imports minus exports",
    },
    correctAnswer: "B",
    hint: "GDP measures output within geographical borders, while GNP measures output by nationals regardless of location.",
    explanation:
      "GNP = GDP + Net Factor Income from Abroad (income earned by citizens abroad minus income earned by foreigners domestically).",
  },
  {
    id: "neco-econ-104",
    exam: "neco",
    subject: "economics",
    year: "2023",
    type: "mcq",
    topic: "International Trade",
    difficulty: "easy",
    question:
      "A physical limit placed on the quantity of a specific good that can be imported into a country within a given period is called a:",
    options: {
      A: "Tariff",
      B: "Subsidy",
      C: "Quota",
      D: "Devaluation",
    },
    correctAnswer: "C",
    hint: "A tariff is a tax on imports; this tool restricts the physical volume directly.",
    explanation:
      "An import quota sets a maximum physical quantity (or value) of a good that may be imported during a specified period to protect domestic industries.",
  },

  // --- Economics: WAEC Theory (2) ---
  {
    id: "waec-econ-theory-101",
    exam: "waec",
    subject: "economics",
    year: "2022",
    type: "theory",
    topic: "Elasticity",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "(a) Define Price Elasticity of Demand (PED). (2 marks)\n(b) When the price of a tin of milk increases from ₦400 to ₦500, quantity demanded falls from 200 tins to 160 tins. Calculate the Price Elasticity of Demand and state whether demand is elastic or inelastic. (4 marks)\n(c) Explain two determinants of price elasticity of demand. (4 marks)",
    hint: "Use %ΔQd / %ΔP for part (b), then compare your answer with 1 to classify elasticity. For (c), think about substitutes and necessity.",
    markingScheme: [
      "Definition of Price Elasticity of Demand as responsiveness of quantity demanded to a change in price (2 marks)",
      "Calculation: %ΔP = +25%, %ΔQd = -20%, PED = 0.8 (3 marks)",
      "Correct classification: Demand is price inelastic since PED < 1 (1 mark)",
      "Two well-explained determinants, e.g., availability of close substitutes and degree of necessity (2 marks each = 4 marks)",
    ],
    sampleAnswer:
      "(a) Price Elasticity of Demand (PED) is the degree of responsiveness of the quantity demanded of a commodity to a change in its own price, other factors held constant.\n\n(b) Percentage change in price = ((500 - 400) / 400) × 100% = +25%.\nPercentage change in quantity demanded = ((160 - 200) / 200) × 100% = -20%.\nPED = |-20% / 25%| = 0.8.\nSince PED (0.8) is less than 1, demand for the tin of milk is price inelastic.\n\n(c) Two determinants of PED:\n1. Availability of close substitutes: Goods with many close substitutes (e.g., different brands of detergent) have elastic demand because consumers can easily switch when price rises.\n2. Degree of necessity: Essential goods like salt or basic food items have inelastic demand because consumers must buy them even if prices rise.",
  },
  {
    id: "waec-econ-theory-102",
    exam: "waec",
    subject: "economics",
    year: "2023",
    type: "theory",
    topic: "Market Structures",
    difficulty: "medium",
    maxMarks: 8,
    question:
      "Distinguish between Perfect Competition and Monopoly under the following headings:\n(a) Number of buyers and sellers (2 marks)\n(b) Nature of the product (2 marks)\n(c) Entry and exit conditions (2 marks)\n(d) Control over price (2 marks)",
    hint: "Contrast 'many small firms, identical product, free entry, price taker' against 'single seller, unique product, barriers to entry, price maker'.",
    markingScheme: [
      "Number of buyers and sellers: many buyers and sellers in perfect competition vs. single seller and many buyers in monopoly (2 marks)",
      "Nature of product: homogeneous/identical product vs. unique product with no close substitutes (2 marks)",
      "Entry and exit: free entry and exit vs. strong barriers to entry (2 marks)",
      "Control over price: price taker vs. price maker (2 marks)",
    ],
    sampleAnswer:
      "(a) Number of buyers and sellers: Perfect competition has a very large number of both buyers and sellers, whereas a monopoly has only one seller (or producer) serving many buyers.\n\n(b) Nature of the product: Under perfect competition, all firms sell homogeneous (identical) products; under monopoly, the product is unique with no close substitutes.\n\n(c) Entry and exit conditions: Perfect competition allows free entry and exit of firms in the long run, whereas a monopoly is protected by strong barriers to entry such as patents, legal franchises, or control of key raw materials.\n\n(d) Control over price: A perfectly competitive firm is a price taker with no individual influence over market price, whereas a monopolist is a price maker who can set either price or output.",
  },

  // --- Economics: NECO Theory (2) ---
  {
    id: "neco-econ-theory-101",
    exam: "neco",
    subject: "economics",
    year: "2022",
    type: "theory",
    topic: "Inflation",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "(a) Distinguish between demand-pull inflation and cost-push inflation. (4 marks)\n(b) Explain three measures a government or Central Bank can adopt to control inflation. (6 marks)",
    hint: "Focus on 'excess aggregate demand' vs 'rising production costs' in (a), and contractionary fiscal/monetary policies in (b).",
    markingScheme: [
      "Clear definition/distinction of demand-pull inflation (2 marks)",
      "Clear definition/distinction of cost-push inflation (2 marks)",
      "Three valid anti-inflationary measures (e.g., raising interest rates, increasing taxes/cutting government spending, boosting domestic production) at 2 marks each (6 marks)",
    ],
    sampleAnswer:
      "(a) Demand-pull inflation occurs when aggregate demand in the economy exceeds aggregate supply at full employment ('too much money chasing too few goods'). In contrast, cost-push inflation arises from rising costs of production—such as higher wages, fuel prices, or imported raw materials—which force producers to raise selling prices.\n\n(b) Three measures to control inflation:\n1. Contractionary monetary policy: The Central Bank raises the Monetary Policy Rate (interest rate) and cash reserve ratio to discourage borrowing and reduce money supply.\n2. Contractionary fiscal policy: The government reduces non-essential public spending and increases direct taxes to curb excessive disposable income and aggregate demand.\n3. Increasing domestic output: Providing incentives and infrastructure for agriculture and manufacturing increases the supply of goods, easing upward pressure on prices.",
  },
  {
    id: "neco-econ-theory-102",
    exam: "neco",
    subject: "economics",
    year: "2023",
    type: "theory",
    topic: "International Trade",
    difficulty: "hard",
    maxMarks: 10,
    question:
      "(a) Distinguish between absolute advantage and comparative advantage in international trade. (4 marks)\n(b) State and explain three reasons why countries impose trade barriers such as tariffs and quotas. (6 marks)",
    hint: "Absolute advantage looks at producing more with the same resources; comparative advantage looks at lower opportunity cost. For (b), consider infant industries, employment, and revenue.",
    markingScheme: [
      "Explanation of absolute advantage (2 marks)",
      "Explanation of comparative advantage (2 marks)",
      "Three valid reasons for trade barriers with clear explanations at 2 marks each (6 marks)",
    ],
    sampleAnswer:
      "(a) A country has an absolute advantage in producing a good if it can produce more of that good with the same amount of resources (or at a lower absolute cost) than another country. A country has a comparative advantage if it can produce a good at a lower opportunity cost than another country, even if it does not hold an absolute advantage.\n\n(b) Three reasons for imposing trade barriers:\n1. Protection of infant industries: Newly established domestic industries need temporary protection from established foreign competitors until they achieve economies of scale.\n2. Protection of domestic employment: Restricting cheap imports helps local firms survive and retain workers.\n3. Correction of balance of payments deficit: Tariffs and quotas reduce import expenditure, helping to conserve foreign exchange and improve the trade balance.",
  },

  // =========================================================================
  // FINANCIAL ACCOUNTING (25 Questions: 9 JAMB MCQ, 8 WAEC MCQ, 4 NECO MCQ, 2 WAEC Theory, 2 NECO Theory)
  // =========================================================================

  // --- Financial Accounting: JAMB MCQs (9) ---
  {
    id: "jamb-acct-101",
    exam: "jamb",
    subject: "financial-accounting",
    year: "2023",
    type: "mcq",
    topic: "Double Entry",
    difficulty: "easy",
    question:
      "A trader pays ₦45,000 by cheque to settle an amount owed to a supplier, Musa Enterprises. Which double entry records this transaction in the trader's books?",
    options: {
      A: "Debit Bank ₦45,000; Credit Musa Enterprises ₦45,000",
      B: "Debit Musa Enterprises ₦45,000; Credit Bank ₦45,000",
      C: "Debit Purchases ₦45,000; Credit Bank ₦45,000",
      D: "Debit Musa Enterprises ₦45,000; Credit Cash ₦45,000",
    },
    correctAnswer: "B",
    hint: "Debit the receiver (the supplier) and credit the giver (Bank, since payment is by cheque).",
    explanation:
      "Paying a creditor by cheque reduces the Bank asset (Credit Bank ₦45,000) and reduces the liability owed to Musa Enterprises (Debit Musa Enterprises ₦45,000).",
  },
  {
    id: "jamb-acct-102",
    exam: "jamb",
    subject: "financial-accounting",
    year: "2022",
    type: "mcq",
    topic: "Double Entry",
    difficulty: "easy",
    question:
      "If the total assets of a business are ₦850,000 and its total liabilities are ₦320,000, what is the owner's capital?",
    options: {
      A: "₦530,000",
      B: "₦1,170,000",
      C: "₦320,000",
      D: "₦430,000",
    },
    correctAnswer: "A",
    hint: "Use the fundamental accounting equation: Assets = Capital + Liabilities.",
    explanation:
      "Capital = Assets - Liabilities = ₦850,000 - ₦320,000 = ₦530,000.",
  },
  {
    id: "jamb-acct-103",
    exam: "jamb",
    subject: "financial-accounting",
    year: "2021",
    type: "mcq",
    topic: "Trial Balance",
    difficulty: "medium",
    question:
      "The purchases day book was overcast by ₦12,000. Assuming no other errors occurred, what journal entry is required to correct this error?",
    options: {
      A: "Debit Purchases ₦12,000; Credit Suspense ₦12,000",
      B: "Debit Suspense ₦12,000; Credit Purchases ₦12,000",
      C: "Debit Sales ₦12,000; Credit Suspense ₦12,000",
      D: "Debit Purchases ₦24,000; Credit Suspense ₦24,000",
    },
    correctAnswer: "B",
    hint: "Purchases has a normal debit balance. Overcasting it makes the debit side of the trial balance ₦12,000 too high, so the suspense account starts with a credit balance.",
    explanation:
      "Because Purchases (a debit account) was overstated by ₦12,000, we must Credit Purchases ₦12,000 to reduce it and Debit Suspense ₦12,000 to clear the suspense balance.",
  },
  {
    id: "jamb-acct-104",
    exam: "jamb",
    subject: "financial-accounting",
    year: "2023",
    type: "mcq",
    topic: "Bank Reconciliation",
    difficulty: "medium",
    question:
      "A cash book shows a debit bank balance of ₦145,000. Bank charges of ₦4,000 appear only on the bank statement. Unpresented cheques total ₦32,000 and uncredited lodgements total ₦18,000. What is the balance as per the bank statement?",
    options: {
      A: "₦127,000",
      B: "₦141,000",
      C: "₦155,000",
      D: "₦163,000",
    },
    correctAnswer: "C",
    hint: "First adjust the cash book for bank charges (₦145,000 - ₦4,000), then add unpresented cheques and subtract uncredited lodgements.",
    explanation:
      "Adjusted Cash Book balance = ₦145,000 - ₦4,000 = ₦141,000. Bank Statement balance = ₦141,000 + ₦32,000 (unpresented cheques) - ₦18,000 (uncredited lodgements) = ₦155,000.",
  },
  {
    id: "jamb-acct-105",
    exam: "jamb",
    subject: "financial-accounting",
    year: "2022",
    type: "mcq",
    topic: "Depreciation",
    difficulty: "medium",
    question:
      "A delivery van was bought for ₦400,000 and is depreciated at 20% per annum using the reducing balance method. What is its net book value at the end of Year 2?",
    options: {
      A: "₦240,000",
      B: "₦256,000",
      C: "₦320,000",
      D: "₦144,000",
    },
    correctAnswer: "B",
    hint: "Calculate Year 1 depreciation on ₦400,000, subtract it to get Year 1 NBV, then take 20% of Year 1 NBV for Year 2.",
    explanation:
      "Year 1 depreciation = 20% × ₦400,000 = ₦80,000; NBV at end of Year 1 = ₦320,000. Year 2 depreciation = 20% × ₦320,000 = ₦64,000; NBV at end of Year 2 = ₦320,000 - ₦64,000 = ₦256,000.",
  },
  {
    id: "jamb-acct-106",
    exam: "jamb",
    subject: "financial-accounting",
    year: "2020",
    type: "mcq",
    topic: "Control Accounts",
    difficulty: "medium",
    question:
      "From the following data: Opening debtors ₦45,000; Credit sales ₦210,000; Cash received from debtors ₦180,000; Discount allowed ₦5,000; Returns inwards ₦8,000; Bad debts written off ₦2,000. What is the closing debtors balance?",
    options: {
      A: "₦60,000",
      B: "₦62,000",
      C: "₦65,000",
      D: "₦70,000",
    },
    correctAnswer: "A",
    hint: "Debit items (opening debtors + credit sales) increase debtors; Credit items (cash received, discount allowed, returns inwards, bad debts) reduce debtors.",
    explanation:
      "Closing debtors = (45,000 + 210,000) - (180,000 + 5,000 + 8,000 + 2,000) = 255,000 - 195,000 = ₦60,000.",
  },
  {
    id: "jamb-acct-107",
    exam: "jamb",
    subject: "financial-accounting",
    year: "2023",
    type: "mcq",
    topic: "Partnerships",
    difficulty: "medium",
    question:
      "In the absence of a Partnership Deed, how does the Partnership Act dictate that profits and losses should be shared among partners?",
    options: {
      A: "In proportion to capital contributed",
      B: "Equally among all partners",
      C: "According to seniority in the firm",
      D: "After paying 10% interest on capital",
    },
    correctAnswer: "B",
    hint: "When partners have no written agreement, the default statutory rule is completely symmetric.",
    explanation:
      "In the absence of a partnership agreement, profits and losses are shared equally, no interest is allowed on capital or charged on drawings, and no partner receives a salary (though 5% p.a. applies to partners' loans).",
  },
  {
    id: "jamb-acct-108",
    exam: "jamb",
    subject: "financial-accounting",
    year: "2021",
    type: "mcq",
    topic: "Company Accounts",
    difficulty: "easy",
    question:
      "A company issues 100,000 ordinary shares of ₦1.00 each at ₦1.40 per share, fully paid. How much should be credited to the Share Premium account?",
    options: {
      A: "₦100,000",
      B: "₦140,000",
      C: "₦40,000",
      D: "₦240,000",
    },
    correctAnswer: "C",
    hint: "Share premium is the excess of the issue price over the nominal (par) value per share.",
    explanation:
      "Nominal value = ₦1.00; Issue price = ₦1.40; Premium per share = ₦0.40. Total Share Premium = 100,000 × ₦0.40 = ₦40,000 (while ₦100,000 goes to Ordinary Share Capital).",
  },
  {
    id: "jamb-acct-109",
    exam: "jamb",
    subject: "financial-accounting",
    year: "2022",
    type: "mcq",
    topic: "Incomplete Records",
    difficulty: "medium",
    question:
      "A sole trader's opening capital was ₦120,000 and closing capital was ₦165,000. During the year, drawings were ₦25,000 and additional capital introduced was ₦15,000. What was the net profit for the year?",
    options: {
      A: "₦35,000",
      B: "₦45,000",
      C: "₦55,000",
      D: "₦85,000",
    },
    correctAnswer: "C",
    hint: "Net Profit = Closing Capital + Drawings - Additional Capital - Opening Capital.",
    explanation:
      "Net Profit = ₦165,000 + ₦25,000 - ₦15,000 - ₦120,000 = ₦55,000.",
  },

  // --- Financial Accounting: WAEC MCQs (8) ---
  {
    id: "waec-acct-101",
    exam: "waec",
    subject: "financial-accounting",
    year: "2023",
    type: "mcq",
    topic: "Trial Balance",
    difficulty: "easy",
    question:
      "Which of the following errors will NOT affect the agreement of a Trial Balance?",
    options: {
      A: "Single-sided posting of cash received",
      B: "Error of principle",
      C: "Incorrect addition of the sales day book",
      D: "Transposition error on one side of an entry only",
    },
    correctAnswer: "B",
    hint: "If both debit and credit are posted with the same amount, even to the wrong class of account, the trial balance still balances.",
    explanation:
      "An error of principle (e.g., debiting Motor Expenses instead of Motor Vehicles) still records equal debit and credit amounts, so the Trial Balance totals remain equal.",
  },
  {
    id: "waec-acct-102",
    exam: "waec",
    subject: "financial-accounting",
    year: "2022",
    type: "mcq",
    topic: "Depreciation",
    difficulty: "easy",
    question:
      "A machine costs ₦500,000, has an estimated useful life of 5 years, and a residual value of ₦50,000. What is the annual depreciation charge under the straight-line method?",
    options: {
      A: "₦90,000",
      B: "₦100,000",
      C: "₦110,000",
      D: "₦450,000",
    },
    correctAnswer: "A",
    hint: "Straight-line depreciation = (Cost - Residual Value) / Useful Life.",
    explanation:
      "Annual depreciation = (₦500,000 - ₦50,000) / 5 = ₦450,000 / 5 = ₦90,000 per year.",
  },
  {
    id: "waec-acct-103",
    exam: "waec",
    subject: "financial-accounting",
    year: "2021",
    type: "mcq",
    topic: "Bank Reconciliation",
    difficulty: "easy",
    question:
      "Which of the following items appears in the Bank Statement but causes an adjustment in the Cash Book before preparing a Bank Reconciliation Statement?",
    options: {
      A: "Unpresented cheques",
      B: "Uncredited lodgements",
      C: "Standing order payment made by the bank",
      D: "Bank error in crediting another customer's cheque",
    },
    correctAnswer: "C",
    hint: "Items already known by the trader (unpresented cheques, uncredited lodgements) go in the reconciliation statement; items initiated by the bank go in the adjusted cash book.",
    explanation:
      "A standing order is paid directly by the bank on the customer's behalf and has not yet been recorded in the Cash Book, so it must be credited in the Adjusted Cash Book.",
  },
  {
    id: "waec-acct-104",
    exam: "waec",
    subject: "financial-accounting",
    year: "2023",
    type: "mcq",
    topic: "Control Accounts",
    difficulty: "medium",
    question:
      "In a Purchases Ledger Control Account, which of the following items is entered on the DEBIT side?",
    options: {
      A: "Credit purchases",
      B: "Interest charged by suppliers on overdue accounts",
      C: "Cash paid to suppliers and discount received",
      D: "Opening credit balance of creditors",
    },
    correctAnswer: "C",
    hint: "Creditors (payables) have a credit normal balance, so anything that reduces what we owe suppliers is debited.",
    explanation:
      "Cash paid to suppliers and discounts received both reduce the liability owed to creditors, so they appear on the debit side of the Purchases Ledger Control Account.",
  },
  {
    id: "waec-acct-105",
    exam: "waec",
    subject: "financial-accounting",
    year: "2022",
    type: "mcq",
    topic: "Partnerships",
    difficulty: "medium",
    question:
      "Why is 'Interest on Drawings' charged to partners in the Profit and Loss Appropriation Account?",
    options: {
      A: "To reward partners who contribute extra capital",
      B: "To discourage partners from withdrawing cash excessively before year-end",
      C: "To pay salaries to active partners",
      D: "To reduce the firm's net profit",
    },
    correctAnswer: "B",
    hint: "Drawings take cash out of the business; charging interest acts as a deterrent.",
    explanation:
      "Interest on drawings discourages partners from making frequent or large cash withdrawals from the business, and it is added to net profit in the Appropriation Account.",
  },
  {
    id: "waec-acct-106",
    exam: "waec",
    subject: "financial-accounting",
    year: "2020",
    type: "mcq",
    topic: "Company Accounts",
    difficulty: "easy",
    question:
      "Which of the following statements accurately describes Preference Shares compared to Ordinary Shares?",
    options: {
      A: "Preference shareholders always have higher voting power at AGMs",
      B: "Preference shareholders receive a fixed rate of dividend before ordinary shareholders",
      C: "Preference dividends are an allowable expense before profit is calculated",
      D: "Preference shareholders are treated as external creditors of the company",
    },
    correctAnswer: "B",
    hint: "The word 'preference' refers to priority in dividend distribution and capital repayment.",
    explanation:
      "Preference shareholders are entitled to a fixed percentage dividend before any dividend is paid to ordinary shareholders, though they usually carry limited or no voting rights.",
  },
  {
    id: "waec-acct-107",
    exam: "waec",
    subject: "financial-accounting",
    year: "2021",
    type: "mcq",
    topic: "Incomplete Records",
    difficulty: "medium",
    question:
      "A trader sells goods at a mark-up of 25% on cost. If total sales for the year are ₦200,000, what is the gross profit?",
    options: {
      A: "₦40,000",
      B: "₦50,000",
      C: "₦33,333",
      D: "₦45,000",
    },
    correctAnswer: "A",
    hint: "Convert mark-up (1/4 on cost) to margin on selling price: 1 / (4 + 1) = 1/5 = 20%.",
    explanation:
      "A mark-up of 25% (1/4) on cost equals a margin of 1/(4+1) = 1/5 (20%) on selling price. Gross Profit = 20% × ₦200,000 = ₦40,000 (and Cost of Sales = ₦160,000; check: 40,000 / 160,000 = 25%).",
  },
  {
    id: "waec-acct-108",
    exam: "waec",
    subject: "financial-accounting",
    year: "2023",
    type: "mcq",
    topic: "Double Entry",
    difficulty: "easy",
    question:
      "Which source document is used by a seller to notify a buyer that their account has been credited for goods returned?",
    options: {
      A: "Debit note",
      B: "Credit note",
      C: "Sales invoice",
      D: "Petty cash voucher",
    },
    correctAnswer: "B",
    hint: "When a customer returns goods, the seller reduces the customer's debit balance by crediting their account.",
    explanation:
      "A credit note is issued by the seller to the buyer when goods are returned (or an overcharge occurs), indicating that the buyer's account has been credited.",
  },

  // --- Financial Accounting: NECO MCQs (4) ---
  {
    id: "neco-acct-101",
    exam: "neco",
    subject: "financial-accounting",
    year: "2023",
    type: "mcq",
    topic: "Trial Balance",
    difficulty: "easy",
    question:
      "Which of the following accounts normally has a CREDIT balance in the Trial Balance?",
    options: {
      A: "Returns inwards",
      B: "Carriage outwards",
      C: "Provision for doubtful debts",
      D: "Prepaid rent",
    },
    correctAnswer: "C",
    hint: "Returns inwards, carriage outwards, and prepayments are debit balances; provisions against assets carry credit balances.",
    explanation:
      "Provision for doubtful debts is a contra-asset account (reducing debtors), so it carries a credit balance in the Trial Balance.",
  },
  {
    id: "neco-acct-102",
    exam: "neco",
    subject: "financial-accounting",
    year: "2022",
    type: "mcq",
    topic: "Control Accounts",
    difficulty: "medium",
    question:
      "What does 'contra settlement' (set-off) mean in Control Accounts?",
    options: {
      A: "Writing off a bad debt",
      B: "Offsetting a balance when the same party is both a debtor and a creditor",
      C: "Transferring cash from bank to petty cash",
      D: "Correcting a casting error in the cash book",
    },
    correctAnswer: "B",
    hint: "Think of a business that both buys from and sells to the same trader.",
    explanation:
      "A contra entry (set-off) occurs when a customer is also a supplier; the smaller balance is offset against the larger one by crediting the Sales Ledger Control Account and debiting the Purchases Ledger Control Account.",
  },
  {
    id: "neco-acct-103",
    exam: "neco",
    subject: "financial-accounting",
    year: "2021",
    type: "mcq",
    topic: "Partnerships",
    difficulty: "medium",
    question:
      "When a new partner is admitted and Goodwill is valued at ₦100,000 (with no Goodwill account retained in the books), in what ratio is Goodwill initially credited to the old partners?",
    options: {
      A: "New profit-sharing ratio",
      B: "Old profit-sharing ratio",
      C: "Equal ratio regardless of agreement",
      D: "Capital ratio",
    },
    correctAnswer: "B",
    hint: "Goodwill built up before admission belongs to the existing partners.",
    explanation:
      "Goodwill created prior to admission is credited to the old partners in their old profit-sharing ratio (and if written off, debited to all partners in the new ratio).",
  },
  {
    id: "neco-acct-104",
    exam: "neco",
    subject: "financial-accounting",
    year: "2023",
    type: "mcq",
    topic: "Company Accounts",
    difficulty: "easy",
    question:
      "Under Nigerian company practice, a debenture holder is best described as:",
    options: {
      A: "A part-owner of the company entitled to dividends",
      B: "A long-term creditor entitled to a fixed rate of interest",
      C: "A promoter who receives preliminary expenses",
      D: "A director appointed at the AGM",
    },
    correctAnswer: "B",
    hint: "Debentures represent loan capital rather than equity.",
    explanation:
      "A debenture is a long-term loan instrument; debenture holders are creditors of the company and receive fixed interest whether or not the company makes a profit.",
  },

  // --- Financial Accounting: WAEC Theory (2) ---
  {
    id: "waec-acct-theory-101",
    exam: "waec",
    subject: "financial-accounting",
    year: "2023",
    type: "theory",
    topic: "Bank Reconciliation",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "On 31st December 2022, Adeola's Cash Book (bank column) showed a debit balance of ₦250,000, whereas her Bank Statement showed a different balance. Investigation revealed:\n(i) Bank charges of ₦6,500 and a standing order of ₦18,500 appeared only on the Bank Statement.\n(ii) A dividend of ₦12,000 was paid directly into the bank.\n(iii) Cheques issued to suppliers amounting to ₦42,000 had not been presented for payment.\n(iv) A cheque of ₦28,000 paid into the bank on 30th December had not been credited.\n\nRequired:\n(a) Prepare the Adjusted Cash Book as at 31st December 2022. (5 marks)\n(b) Prepare a Bank Reconciliation Statement to determine the balance as per the Bank Statement. (5 marks)",
    hint: "Put items (i) and (ii) in the Adjusted Cash Book first. Then use items (iii) and (iv) in the Bank Reconciliation Statement.",
    markingScheme: [
      "Adjusted Cash Book: Opening balance Dr ₦250,000 + Dividend Dr ₦12,000 (2 marks)",
      "Adjusted Cash Book: Bank charges Cr ₦6,500 + Standing order Cr ₦18,500; Closing balance c/d ₦237,000 (3 marks)",
      "Bank Reconciliation Statement: Start with Adjusted Cash Book balance ₦237,000 (1 mark)",
      "Add unpresented cheques ₦42,000 and Less uncredited lodgement ₦28,000 = Bank Statement balance ₦251,000 (4 marks)",
    ],
    sampleAnswer:
      "(a) Adjusted Cash Book (Bank Column) as at 31st Dec 2022:\nDebit side:\n- Balance b/d: ₦250,000\n- Dividend received: ₦12,000\nTotal Debit = ₦262,000\n\nCredit side:\n- Bank charges: ₦6,500\n- Standing order: ₦18,500\n- Balance c/d: ₦237,000\nTotal Credit = ₦262,000\n\n(b) Bank Reconciliation Statement as at 31st Dec 2022:\n- Balance as per Adjusted Cash Book: ₦237,000\n- Add: Unpresented cheques: ₦42,000 -> ₦279,000\n- Less: Uncredited lodgement: ₦28,000\n- Balance as per Bank Statement: ₦251,000",
  },
  {
    id: "waec-acct-theory-102",
    exam: "waec",
    subject: "financial-accounting",
    year: "2022",
    type: "theory",
    topic: "Partnerships",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "Chidi and Bola are in partnership sharing profits and losses in the ratio 3:2. For the year ended 31st December 2021, Net Profit was ₦240,000. Their partnership agreement provides:\n- Interest on capital: Chidi ₦20,000, Bola ₦15,000\n- Annual salary to Bola: ₦25,000\n- Interest on drawings: Chidi ₦3,000, Bola ₦2,000\n\nPrepare the Partnership Profit and Loss Appropriation Account for the year ended 31st December 2021.",
    hint: "Add interest on drawings to Net Profit, then deduct interest on capital and partner's salary to find divisible profit before splitting 3:2.",
    markingScheme: [
      "Net Profit ₦240,000 + Interest on Drawings (Chidi ₦3,000 + Bola ₦2,000 = ₦5,000) = ₦245,000 (3 marks)",
      "Less Interest on Capital (₦20,000 + ₦15,000 = ₦35,000) and Salary to Bola (₦25,000) (3 marks)",
      "Divisible Profit = ₦185,000 (1 mark)",
      "Correct share of profit: Chidi (3/5 × 185,000) = ₦111,000; Bola (2/5 × 185,000) = ₦74,000 (3 marks)",
    ],
    sampleAnswer:
      "Chidi & Bola\nProfit and Loss Appropriation Account for the year ended 31st December 2021:\n- Net Profit b/d: ₦240,000\n- Add: Interest on Drawings (Chidi ₦3,000 + Bola ₦2,000): ₦5,000\nTotal available = ₦245,000\n\nLess Appropriations:\n- Interest on Capital: Chidi ₦20,000, Bola ₦15,000 = ₦35,000\n- Partner's Salary: Bola = ₦25,000\nTotal Appropriations = ₦60,000\n\nDivisible Profit = ₦245,000 - ₦60,000 = ₦185,000\n\nShare of Profit (3:2):\n- Chidi (3/5 × ₦185,000) = ₦111,000\n- Bola (2/5 × ₦185,000) = ₦74,000",
  },

  // --- Financial Accounting: NECO Theory (2) ---
  {
    id: "neco-acct-theory-101",
    exam: "neco",
    subject: "financial-accounting",
    year: "2022",
    type: "theory",
    topic: "Incomplete Records",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "(a) State two disadvantages of keeping incomplete records (single-entry bookkeeping). (4 marks)\n(b) On 1st January 2022, Kemi's assets totalled ₦310,000 and liabilities totalled ₦90,000. On 31st December 2022, her assets were ₦420,000 and liabilities were ₦110,000. During the year she withdrew ₦35,000 for personal use and introduced ₦20,000 extra capital. Calculate her Net Profit for 2022. (6 marks)",
    hint: "Compute opening capital and closing capital using Assets - Liabilities, then apply the Statement of Profit formula.",
    markingScheme: [
      "Two valid disadvantages (e.g., inability to prepare a trial balance/detect errors, difficulty determining profit or preventing fraud) at 2 marks each (4 marks)",
      "Opening Capital = ₦310,000 - ₦90,000 = ₦220,000 (2 marks)",
      "Closing Capital = ₦420,000 - ₦110,000 = ₦310,000 (2 marks)",
      "Net Profit = ₦310,000 + ₦35,000 - ₦20,000 - ₦220,000 = ₦105,000 (2 marks)",
    ],
    sampleAnswer:
      "(a) Two disadvantages of incomplete records:\n1. A Trial Balance cannot be extracted, making arithmetic errors and fraud harder to detect.\n2. Detailed Trading and Profit & Loss accounts cannot be reliably prepared without reconstructing missing figures.\n\n(b) Calculation of Net Profit:\nOpening Capital (1 Jan 2022) = ₦310,000 - ₦90,000 = ₦220,000.\nClosing Capital (31 Dec 2022) = ₦420,000 - ₦110,000 = ₦310,000.\n\nNet Profit = Closing Capital + Drawings - Additional Capital - Opening Capital\n= ₦310,000 + ₦35,000 - ₦20,000 - ₦220,000\n= ₦105,000.",
  },
  {
    id: "neco-acct-theory-102",
    exam: "neco",
    subject: "financial-accounting",
    year: "2023",
    type: "theory",
    topic: "Control Accounts",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "Prepare a Sales Ledger Control Account from the following balances for March 2023:\n- Debtors balance on 1st March: ₦82,000\n- Credit sales: ₦340,000\n- Cash received from debtors: ₦295,000\n- Discount allowed: ₦7,000\n- Returns inwards: ₦11,000\n- Bad debts written off: ₦4,000\n- Dishonoured cheques from customers: ₦15,000",
    hint: "Opening balance, credit sales, and dishonoured cheques go on the Debit side; cash received, discount allowed, returns inwards, and bad debts go on the Credit side.",
    markingScheme: [
      "Debit side: Balance b/d ₦82,000, Credit sales ₦340,000, Dishonoured cheques ₦15,000 = ₦437,000 (4 marks)",
      "Credit side: Cash received ₦295,000, Discount allowed ₦7,000, Returns inwards ₦11,000, Bad debts ₦4,000 = ₦317,000 (4 marks)",
      "Closing Balance c/d = ₦120,000 (2 marks)",
    ],
    sampleAnswer:
      "Sales Ledger Control Account for March 2023:\nDebit Side:\n- Balance b/d: ₦82,000\n- Credit Sales: ₦340,000\n- Dishonoured cheques: ₦15,000\nTotal Debit = ₦437,000\n\nCredit Side:\n- Cash received from debtors: ₦295,000\n- Discount allowed: ₦7,000\n- Returns inwards: ₦11,000\n- Bad debts written off: ₦4,000\n- Balance c/d: ₦120,000\nTotal Credit = ₦437,000",
  },

  // =========================================================================
  // CIVIC EDUCATION (25 Questions: 12 WAEC MCQ, 9 NECO MCQ, 2 WAEC Theory, 2 NECO Theory)
  // Note: Civic Education is a compulsory WAEC/NECO SSCE subject (not a standalone JAMB UTME subject).
  // =========================================================================

  // --- Civic Education: WAEC MCQs (12) ---
  {
    id: "waec-civic-101",
    exam: "waec",
    subject: "civic-education",
    year: "2023",
    type: "mcq",
    topic: "Citizenship",
    difficulty: "easy",
    question:
      "Under the 1999 Constitution of the Federal Republic of Nigeria, a foreign woman married to a Nigerian citizen can acquire Nigerian citizenship by:",
    options: {
      A: "Birth",
      B: "Registration",
      C: "Naturalisation",
      D: "Conquest",
    },
    correctAnswer: "B",
    hint: "Section 26 of the 1999 Constitution provides a specific pathway for foreign spouses of Nigerian citizens.",
    explanation:
      "Section 26 of the 1999 Nigerian Constitution provides for citizenship by registration, which specifically covers any woman who is or has been married to a citizen of Nigeria, as well as persons of full age born outside Nigeria with Nigerian grandparents.",
  },
  {
    id: "waec-civic-102",
    exam: "waec",
    subject: "civic-education",
    year: "2022",
    type: "mcq",
    topic: "Human Rights",
    difficulty: "easy",
    question:
      "Which of the following is a justifiable ground on which a citizen's right to personal liberty may be temporarily restricted under Nigerian law?",
    options: {
      A: "Criticizing government policies peacefully",
      B: "Belonging to an opposition political party",
      C: "Execution of a court sentence or lawful arrest on reasonable suspicion of a crime",
      D: "Practising a minority religion",
    },
    correctAnswer: "C",
    hint: "Fundamental human rights are not absolute; lawful judicial orders and criminal due process are recognized exceptions.",
    explanation:
      "Under Section 35 of the 1999 Constitution, personal liberty may be lawfully restricted in execution of a court sentence or order, or upon reasonable suspicion of having committed a criminal offence.",
  },
  {
    id: "waec-civic-103",
    exam: "waec",
    subject: "civic-education",
    year: "2021",
    type: "mcq",
    topic: "Rule of Law",
    difficulty: "medium",
    question:
      "Who popularized the modern constitutional concept of the 'Rule of Law' and its three core principles (supremacy of law, equality before the law, and fundamental rights)?",
    options: {
      A: "Baron de Montesquieu",
      B: "Professor A.V. Dicey",
      C: "John Locke",
      D: "Jean-Jacques Rousseau",
    },
    correctAnswer: "B",
    hint: "Montesquieu formulated separation of powers; this British jurist formulated the three pillars of the Rule of Law in 1885.",
    explanation:
      "Professor Albert Venn (A.V.) Dicey articulated the three principles of the Rule of Law: supremacy of the regular law over arbitrary power, equality before the law, and protection of individual rights through the courts.",
  },
  {
    id: "waec-civic-104",
    exam: "waec",
    subject: "civic-education",
    year: "2023",
    type: "mcq",
    topic: "Democracy",
    difficulty: "easy",
    question:
      "A major consequence of widespread voter apathy during national elections in Nigeria is that:",
    options: {
      A: "Election costs are completely eliminated",
      B: "Unpopular or unaccountable leaders may be elected by a small minority",
      C: "INEC cancels all future elections permanently",
      D: "The judiciary automatically appoints the president",
    },
    correctAnswer: "B",
    hint: "When eligible citizens stay away from the polls, those who do vote decide the outcome for everyone.",
    explanation:
      "Voter apathy weakens democratic legitimacy because candidates can win office with a low turnout, reducing leaders' accountability to the broader citizenry.",
  },
  {
    id: "waec-civic-105",
    exam: "waec",
    subject: "civic-education",
    year: "2022",
    type: "mcq",
    topic: "Drug Abuse & Cultism Awareness",
    difficulty: "easy",
    question:
      "Which federal agency in Nigeria is specifically mandated to combat illicit drug trafficking and drug abuse?",
    options: {
      A: "FRSC",
      B: "NDLEA",
      C: "EFCC",
      D: "NIMASA",
    },
    correctAnswer: "B",
    hint: "The acronym stands for National Drug Law Enforcement Agency.",
    explanation:
      "The National Drug Law Enforcement Agency (NDLEA) is charged with eliminating the growing, processing, manufacturing, selling, exporting, and trafficking of hard drugs in Nigeria.",
  },
  {
    id: "waec-civic-106",
    exam: "waec",
    subject: "civic-education",
    year: "2021",
    type: "mcq",
    topic: "Drug Abuse & Cultism Awareness",
    difficulty: "easy",
    question:
      "Which of the following is a primary preventive measure against campus cultism among Nigerian youths?",
    options: {
      A: "Encouraging secret initiation rites in schools",
      B: "Moral upbringing, value re-orientation, and strict enforcement of school rules",
      C: "Allowing armed student gangs to settle disputes",
      D: "Ignoring early warning signs of peer pressure",
    },
    correctAnswer: "B",
    hint: "Prevention combines strong family/school values with clear disciplinary enforcement.",
    explanation:
      "Sound moral education, youth empowerment, counselling, and firm enforcement of anti-cultism laws and school regulations are key preventive measures against cultism.",
  },
  {
    id: "waec-civic-107",
    exam: "waec",
    subject: "civic-education",
    year: "2023",
    type: "mcq",
    topic: "Road Safety",
    difficulty: "easy",
    question:
      "On Nigerian highways, a triangular road sign with a red border generally indicates:",
    options: {
      A: "A mandatory instruction that must be obeyed",
      B: "A warning of a potential hazard ahead",
      C: "Direction and distance information",
      D: "A toll-free expressway",
    },
    correctAnswer: "B",
    hint: "Remember the three main shapes of FRSC road signs: circular (regulatory), triangular (warning), rectangular (informatory).",
    explanation:
      "In Nigeria's Highway Code (enforced by the FRSC), triangular signs with red borders are warning signs alerting drivers to hazards such as sharp bends, pedestrian crossings, or narrow bridges ahead.",
  },
  {
    id: "waec-civic-108",
    exam: "waec",
    subject: "civic-education",
    year: "2020",
    type: "mcq",
    topic: "Nigerian Constitution & Civic Duties",
    difficulty: "medium",
    question:
      "Which of the following is a civic duty (obligation) rather than a fundamental right of a Nigerian citizen?",
    options: {
      A: "Freedom of thought, conscience, and religion",
      B: "Prompt payment of taxes and obedience to lawful authority",
      C: "Right to fair hearing in court",
      D: "Freedom of movement within Nigeria",
    },
    correctAnswer: "B",
    hint: "Rights are entitlements protected for you; duties are responsibilities you owe the state.",
    explanation:
      "Section 24 of the 1999 Constitution lists citizens' duties, including abiding by the Constitution, respecting national symbols, paying taxes promptly, and assisting law enforcement.",
  },
  {
    id: "waec-civic-109",
    exam: "waec",
    subject: "civic-education",
    year: "2022",
    type: "mcq",
    topic: "Nigerian Constitution & Civic Duties",
    difficulty: "easy",
    question:
      "In the Nigerian Coat of Arms, what do the two white horses supporting the black shield symbolize?",
    options: {
      A: "Fertile agricultural soil",
      B: "Dignity and pride",
      C: "The Rivers Niger and Benue",
      D: "Strength and courage",
    },
    correctAnswer: "B",
    hint: "The black shield represents fertile soil, the silver 'Y' represents Rivers Niger and Benue, and the red eagle represents strength.",
    explanation:
      "On the Nigerian Coat of Arms, the two white horses symbolize dignity, the black shield represents Nigeria's fertile soil, the silver wavy 'Y' represents Rivers Niger and Benue, and the red eagle stands for strength.",
  },
  {
    id: "waec-civic-110",
    exam: "waec",
    subject: "civic-education",
    year: "2021",
    type: "mcq",
    topic: "Democracy",
    difficulty: "medium",
    question:
      "Which body is constitutionally empowered to conduct, supervise, and announce results of Presidential, National Assembly, and Governorship elections in Nigeria?",
    options: {
      A: "National Orientation Agency (NOA)",
      B: "Independent National Electoral Commission (INEC)",
      C: "Code of Conduct Bureau (CCB)",
      D: "Public Complaints Commission (PCC)",
    },
    correctAnswer: "B",
    hint: "Its acronym is INEC.",
    explanation:
      "The Independent National Electoral Commission (INEC) is established by the 1999 Constitution to organize, undertake, and supervise all federal and state elections, as well as register political parties.",
  },
  {
    id: "waec-civic-111",
    exam: "waec",
    subject: "civic-education",
    year: "2023",
    type: "mcq",
    topic: "Human Rights",
    difficulty: "medium",
    question:
      "The Universal Declaration of Human Rights (UDHR) was adopted by the United Nations General Assembly in:",
    options: {
      A: "1945",
      B: "1948",
      C: "1960",
      D: "1999",
    },
    correctAnswer: "B",
    hint: "It was adopted three years after the founding of the United Nations in 1945.",
    explanation:
      "The UN General Assembly adopted the Universal Declaration of Human Rights (UDHR) on 10th December 1948 in Paris, establishing a global standard of fundamental rights.",
  },
  {
    id: "waec-civic-112",
    exam: "waec",
    subject: "civic-education",
    year: "2022",
    type: "mcq",
    topic: "Rule of Law",
    difficulty: "medium",
    question:
      "Which principle ensures that the Legislature, Executive, and Judiciary check one another so that no single arm of government becomes tyrannical?",
    options: {
      A: "Delegated legislation",
      B: "Separation of powers and checks and balances",
      C: "One-party supremacy",
      D: "Executive immunity",
    },
    correctAnswer: "B",
    hint: "Associated with Baron de Montesquieu, this doctrine divides state power across three branches.",
    explanation:
      "Separation of powers divides governmental functions among the Legislature, Executive, and Judiciary, while checks and balances allow each branch to restrain abuses by the others.",
  },

  // --- Civic Education: NECO MCQs (9) ---
  {
    id: "neco-civic-101",
    exam: "neco",
    subject: "civic-education",
    year: "2023",
    type: "mcq",
    topic: "Citizenship",
    difficulty: "easy",
    question:
      "Which of the following is a condition required for an adult foreigner to acquire Nigerian citizenship by naturalisation?",
    options: {
      A: "Having resided in Nigeria continuously for at least 15 years (or aggregate 15 years out of 20)",
      B: "Being born in Lagos regardless of parents' nationality",
      C: "Holding dual citizenship by birth in two countries",
      D: "Serving as a tourist for 6 months",
    },
    correctAnswer: "A",
    hint: "Section 27 of the 1999 Constitution requires long-term residency, good character, and intention to live in Nigeria.",
    explanation:
      "Under Section 27 of the 1999 Constitution, an applicant for naturalisation must be of full age and capacity, of good character, acceptable to the local community, and have resided in Nigeria for at least 15 years.",
  },
  {
    id: "neco-civic-102",
    exam: "neco",
    subject: "civic-education",
    year: "2022",
    type: "mcq",
    topic: "Road Safety",
    difficulty: "easy",
    question:
      "Which Nigerian agency was established in 1988 to reduce road traffic crashes and promote highway safety?",
    options: {
      A: "Federal Road Safety Corps (FRSC)",
      B: "Nigerian Security and Civil Defence Corps (NSCDC)",
      C: "Federal Airports Authority of Nigeria (FAAN)",
      D: "National Emergency Management Agency (NEMA)",
    },
    correctAnswer: "A",
    hint: "Its officers patrol federal highways and issue driver's licences alongside states.",
    explanation:
      "The Federal Road Safety Corps (FRSC) was established in 1988 to prevent and minimize road traffic crashes, clear obstructions, and educate motorists on safe road use.",
  },
  {
    id: "neco-civic-103",
    exam: "neco",
    subject: "civic-education",
    year: "2021",
    type: "mcq",
    topic: "Drug Abuse & Cultism Awareness",
    difficulty: "easy",
    question:
      "Which of the following is a common behavioural sign of drug abuse among adolescents?",
    options: {
      A: "Consistent punctuality and improved academic focus",
      B: "Sudden withdrawal from family, erratic mood swings, and declining school performance",
      C: "Active participation in constructive community service",
      D: "Balanced sleep patterns and healthy appetite",
    },
    correctAnswer: "B",
    hint: "Look for negative changes in social behaviour, mood, and academic commitment.",
    explanation:
      "Sudden isolation, unexplained mood swings, truancy, bloodshot eyes, and a sharp drop in academic performance are common warning signs of substance abuse.",
  },
  {
    id: "neco-civic-104",
    exam: "neco",
    subject: "civic-education",
    year: "2023",
    type: "mcq",
    topic: "Democracy",
    difficulty: "easy",
    question:
      "Which of the following institutions is considered a vital 'pillar of democracy' outside government because it informs citizens and holds leaders accountable?",
    options: {
      A: "A free and independent press (media)",
      B: "Secret societies",
      C: "Paramilitary vigilantes",
      D: "Unregulated monopolies",
    },
    correctAnswer: "A",
    hint: "Often called the 'Fourth Estate of the Realm'.",
    explanation:
      "A free press educates voters, investigates corruption, and provides a platform for public debate, making it an indispensable pillar of constitutional democracy.",
  },
  {
    id: "neco-civic-105",
    exam: "neco",
    subject: "civic-education",
    year: "2022",
    type: "mcq",
    topic: "Rule of Law",
    difficulty: "medium",
    question:
      "What does the legal maxim 'nemo judex in causa sua' mean under the Rule of Law?",
    options: {
      A: "Everyone is presumed guilty until proven innocent",
      B: "No one should be a judge in their own case",
      C: "The king can do no wrong",
      D: "Ignorance of the law is an excuse",
    },
    correctAnswer: "B",
    hint: "This is one of the two core pillars of natural justice (alongside 'audi alteram partem' — hear the other side).",
    explanation:
      "'Nemo judex in causa sua' means 'no one should be a judge in their own cause,' guaranteeing impartiality and freedom from bias in judicial and administrative hearings.",
  },
  {
    id: "neco-civic-106",
    exam: "neco",
    subject: "civic-education",
    year: "2020",
    type: "mcq",
    topic: "Human Rights",
    difficulty: "easy",
    question:
      "Under Nigerian law, an arrested person must be informed of the reason for their arrest and brought before a court of law within a reasonable time, typically:",
    options: {
      A: "Within 24 to 48 hours",
      B: "Within 30 days",
      C: "Within 6 months",
      D: "Only after a year",
    },
    correctAnswer: "A",
    hint: "Section 35(5) of the 1999 Constitution specifies 1 day (24 hours) where a court is within 40 km, or 2 days (48 hours) otherwise.",
    explanation:
      "Section 35(5) of the 1999 Constitution defines 'a reasonable time' as 24 hours where a competent court is within a 40-kilometre radius, or 48 hours (or longer if deemed reasonable by a court) in other cases.",
  },
  {
    id: "neco-civic-107",
    exam: "neco",
    subject: "civic-education",
    year: "2021",
    type: "mcq",
    topic: "Nigerian Constitution & Civic Duties",
    difficulty: "medium",
    question:
      "The 1999 Constitution of Nigeria is described as 'supreme' because:",
    options: {
      A: "It was written in a single day",
      B: "Any other law that is inconsistent with its provisions is void to the extent of the inconsistency",
      C: "It cannot be amended under any circumstances",
      D: "It applies only to federal ministers",
    },
    correctAnswer: "B",
    hint: "Check Section 1(3) of the 1999 Constitution.",
    explanation:
      "Section 1(1) and 1(3) of the 1999 Constitution establish constitutional supremacy: its provisions bind all authorities and persons, and any inconsistent law is null and void to the extent of its inconsistency.",
  },
  {
    id: "neco-civic-108",
    exam: "neco",
    subject: "civic-education",
    year: "2023",
    type: "mcq",
    topic: "Road Safety",
    difficulty: "easy",
    question:
      "Which of the following practices is most effective in reducing head injuries during motorcycle (okada) crashes?",
    options: {
      A: "Overloading passengers",
      B: "Wearing a properly strapped crash helmet",
      C: "Driving against traffic",
      D: "Using worn-out tyres",
    },
    correctAnswer: "B",
    hint: "Protective gear specifically designed for the head.",
    explanation:
      "Wearing a standard, properly fastened crash helmet absorbs impact energy and significantly lowers the risk of fatal head injuries during motorcycle accidents.",
  },
  {
    id: "neco-civic-109",
    exam: "neco",
    subject: "civic-education",
    year: "2022",
    type: "mcq",
    topic: "Drug Abuse & Cultism Awareness",
    difficulty: "medium",
    question:
      "Which agency regulates the manufacture, importation, and sale of food, drugs, and medical products in Nigeria to prevent fake and substandard drugs?",
    options: {
      A: "NAFDAC",
      B: "INEC",
      C: "NCC",
      D: "NBS",
    },
    correctAnswer: "A",
    hint: "National Agency for Food and Drug Administration and Control.",
    explanation:
      "NAFDAC (National Agency for Food and Drug Administration and Control) safeguards public health by ensuring that food, drugs, cosmetics, and packaged water meet safety and quality standards.",
  },

  // --- Civic Education: WAEC Theory (2) ---
  {
    id: "waec-civic-theory-101",
    exam: "waec",
    subject: "civic-education",
    year: "2023",
    type: "theory",
    topic: "Rule of Law",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "(a) Define the Rule of Law. (2 marks)\n(b) Explain four factors that can limit the effective application of the Rule of Law in a state. (8 marks)",
    hint: "Think about state of emergency, diplomatic/executive immunity, high cost of litigation, and delayed justice.",
    markingScheme: [
      "Clear definition of Rule of Law as supremacy of law over arbitrary power and equality before the law (2 marks)",
      "Four well-explained limitations (e.g., state of emergency, immunity clause, high cost of litigation/poverty, delayed justice/corruption) at 2 marks each (8 marks)",
    ],
    sampleAnswer:
      "(a) The Rule of Law is the constitutional principle that the law is supreme over all citizens and government officials alike, and that every person is equal before the law and entitled to fair legal process.\n\n(b) Four limitations to the Rule of Law:\n1. State of emergency: During wars or severe national crises, certain fundamental rights (such as freedom of movement) may be temporarily suspended.\n2. Constitutional immunity: Under Section 308 of Nigeria's 1999 Constitution, the President, Vice President, Governors, and Deputy Governors cannot be prosecuted in civil or criminal courts while in office.\n3. Poverty and high cost of litigation: Indigent citizens may be unable to afford qualified legal representation to enforce their rights.\n4. Delayed justice and corruption: Prolonged court adjournments and interference with judicial independence undermine public confidence in equal justice.",
  },
  {
    id: "waec-civic-theory-102",
    exam: "waec",
    subject: "civic-education",
    year: "2022",
    type: "theory",
    topic: "Drug Abuse & Cultism Awareness",
    difficulty: "easy",
    maxMarks: 10,
    question:
      "(a) What is drug abuse? (2 marks)\n(b) State and explain four negative effects of drug abuse on the individual and society. (8 marks)",
    hint: "Include health damage, mental illness, crime/violence, and loss of productivity or family breakdown.",
    markingScheme: [
      "Definition of drug abuse as the non-medical, excessive, or self-prescribed use of drugs (2 marks)",
      "Four clearly explained negative effects (health/organ damage, mental disorders, increased crime/cultism, loss of human capital/family instability) at 2 marks each (8 marks)",
    ],
    sampleAnswer:
      "(a) Drug abuse is the habitual, excessive, or non-medical use of legal or illicit substances (such as tramadol, codeine, cannabis, or cocaine) without a qualified doctor's prescription, resulting in harm to the user.\n\n(b) Four negative effects of drug abuse:\n1. Physical health deterioration: Prolonged abuse damages vital organs such as the liver, kidneys, heart, and lungs.\n2. Mental health disorders: Substance abuse can trigger psychosis, severe depression, hallucinations, and addiction.\n3. Increased crime and insecurity: Addicts often engage in theft, cult violence, and armed robbery to fund their habit.\n4. Loss of productivity and family breakdown: Affected youths drop out of school or lose employment, placing heavy emotional and financial burdens on families and the nation.",
  },

  // --- Civic Education: NECO Theory (2) ---
  {
    id: "neco-civic-theory-101",
    exam: "neco",
    subject: "civic-education",
    year: "2023",
    type: "theory",
    topic: "Democracy",
    difficulty: "medium",
    maxMarks: 10,
    question:
      "(a) What is voter apathy? (2 marks)\n(b) Explain four causes of voter apathy in Nigeria and suggest two ways to encourage active political participation. (8 marks)",
    hint: "Causes include electoral violence, rigging/lack of trust, unfulfilled campaign promises, and poor voter education. Solutions include credible elections and civic education.",
    markingScheme: [
      "Definition of voter apathy as lack of interest or reluctance of eligible citizens to register and vote in elections (2 marks)",
      "Four valid causes of voter apathy at 1.5 marks each (6 marks)",
      "Two practical ways to encourage participation (e.g., transparent/credible elections by INEC, intensive civic education) at 1 mark each (2 marks)",
    ],
    sampleAnswer:
      "(a) Voter apathy refers to the indifference, lack of interest, or reluctance of eligible citizens to participate in the electoral process, such as registering to vote or casting ballots on election day.\n\n(b) Four causes of voter apathy in Nigeria:\n1. Electoral violence and insecurity: Fear of thuggery and ballot snatching keeps peaceful citizens away from polling units.\n2. Loss of trust in electoral integrity: Past experiences of rigging make voters feel their votes will not count.\n3. Unfulfilled campaign promises: Repeated failure of elected officials to deliver basic amenities breeds cynicism.\n4. Inconvenient registration and voting logistics: Long queues and delayed arrival of materials discourage turnout.\n\nTwo ways to encourage participation:\n1. Ensuring free, fair, and transparent elections through reliable technology (such as BVAS) and prosecution of electoral offenders.\n2. Continuous civic education by NOA, INEC, and civil society to remind citizens that their vote determines governance.",
  },
  {
    id: "neco-civic-theory-102",
    exam: "neco",
    subject: "civic-education",
    year: "2022",
    type: "theory",
    topic: "Road Safety",
    difficulty: "easy",
    maxMarks: 10,
    question:
      "(a) State four causes of road traffic accidents in Nigeria. (4 marks)\n(b) Explain three roles of the Federal Road Safety Corps (FRSC) in promoting road safety. (6 marks)",
    hint: "Think of overspeeding, drunk driving, bad roads, and poorly maintained vehicles in (a); and patrol/enforcement, driver education, and rescue operations in (b).",
    markingScheme: [
      "Four valid causes of road accidents (e.g., overspeeding, drunk/distracted driving, poor vehicle maintenance, bad road conditions) at 1 mark each (4 marks)",
      "Three well-explained roles of FRSC (e.g., enforcing traffic laws, public enlightenment, rescue/emergency response, licensing/vehicle inspection) at 2 marks each (6 marks)",
    ],
    sampleAnswer:
      "(a) Four causes of road traffic accidents in Nigeria:\n1. Overspeeding and reckless overtaking.\n2. Driving under the influence of alcohol or hard drugs.\n3. Poor vehicle maintenance (e.g., worn-out tyres and faulty brakes).\n4. Bad road conditions and inadequate road signage.\n\n(b) Three roles of the Federal Road Safety Corps (FRSC):\n1. Enforcement of traffic laws: FRSC officers patrol highways to arrest offenders for overspeeding, overloading, or failure to use seatbelts and helmets.\n2. Public enlightenment and driver education: The Corps organizes safety campaigns in motor parks, schools, and media to teach defensive driving and traffic rules.\n3. Emergency rescue and clearing of obstructions: FRSC rescue teams provide prompt first aid to crash victims and remove broken-down vehicles to prevent secondary collisions.",
  },
];
