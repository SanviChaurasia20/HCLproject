window.PREPHIRE_DATA = window.PREPHIRE_DATA || {};

window.PREPHIRE_DATA.companies = [
  {
    id: "comp-tcs",
    name: "TCS (Tata Consultancy Services)",
    category: "Service & Enterprise",
    color: "#3b82f6",
    roles: ["Ninja (3.36 LPA)", "Digital (7.0 LPA)", "Prime (9.0 LPA)"],
    mode: "TCS NQT (On-Center iON) + In-person/Virtual Interview",
    eligibility: {
      academics: "Minimum 60% or 6.0 CGPA in Class 10, Class 12, Diploma, Graduation & Post-Graduation",
      backlogs: "No active backlogs at the time of appearing; at most 1 pending backlog allowed only until joining rules permit (check current drive).",
      gapYears: "Maximum overall academic gap of up to 24 months (2 years) with valid reason.",
      branches: "B.E./B.Tech, M.E./M.Tech, MCA, M.Sc (CS/IT) — all engineering streams eligible."
    },
    examPattern: [
      { round: "Part A: Foundation Section", sections: "Numerical Ability (20Q) • Verbal Ability (25Q) • Reasoning Ability (20Q)", duration: "75 mins", negativeMarking: "No", notes: "Mandatory qualifier for all roles" },
      { round: "Part B: Advanced Section", sections: "Advanced Quant & Reasoning (10-15Q) • Advanced Coding (2-3 Problems)", duration: "115 mins", negativeMarking: "No", notes: "High score upgrades candidate from Ninja to Digital/Prime" },
      { round: "Technical + Managerial + HR", sections: "Coding logic, SQL, OOPs, OS/DBMS, Resume Projects, Relocation & Shift flexibility", duration: "35 - 50 mins", negativeMarking: "N/A", notes: "Prime interviews probe deeper DSA & system concepts" }
    ],
    syllabus: {
      aptitude: ["Percentages, Profit & Loss, Ratio & Proportion", "Time, Speed & Distance, Time & Work", "Permutations, Combinations & Probability", "Number System, Divisibility & Averages", "Data Interpretation & Seating Arrangement", "Reading Comprehension & Para-jumbles"],
      coding: ["Arrays, Strings & Matrix Traversal", "Hashing & Frequency Counting", "Number Theory (GCD, Primes, Palindromes)", "Recursion, Sorting & Sliding Window", "Dynamic Programming / Greedy (for Prime track)"],
      technical: ["C/Java/Python fundamentals & pointers/references", "OOPs (Inheritance, Polymorphism, Abstraction)", "DBMS & SQL Joins, Normalization, Keys", "OS basics & SDLC / Agile concepts"]
    },
    tips: [
      "Speed in Foundation Numerical + Reasoning decides cutoff; practice timed 25-minute drills.",
      "Passing at least 1.5–2 Advanced Coding problems cleanly puts you strongly in Digital/Prime contention.",
      "Be thoroughly prepared to explain every line and architecture decision of your resume projects."
    ]
  },
  {
    id: "comp-infosys",
    name: "Infosys",
    category: "Service & Enterprise",
    color: "#06b6d4",
    roles: ["Systems Engineer (3.6 LPA)", "DSE (6.25 LPA)", "Specialist Programmer (9.5 LPA)"],
    mode: "Online Assessment (InfyTQ / HackWithInfy / Campus Test) + Interview",
    eligibility: {
      academics: "60% or 6.0 CGPA in 10th, 12th, and Graduation (65% for some SP/DSE drives)",
      backlogs: "Zero active backlogs",
      gapYears: "Up to 2 years academic gap permitted",
      branches: "B.E./B.Tech, M.E./M.Tech, MCA, M.Sc (CS/IT/Electronics)"
    },
    examPattern: [
      { round: "SE Online Test", sections: "Reasoning (15Q) • Mathematical Ability (10Q) • Verbal (20Q) • Pseudocode (5Q) • Puzzle Solving (4Q)", duration: "100 mins", negativeMarking: "No", notes: "Sectional time limits & cutoffs apply" },
      { round: "SP / DSE Coding Round", sections: "3 Coding Problems (1 Easy-Med, 1 Medium, 1 Hard DP/Graph)", duration: "180 mins", negativeMarking: "No", notes: "Conducted on HackerRank/Infosys portal; 2+ solved qualifies for SP" },
      { round: "Technical & Behavioral Interview", sections: "DSA live coding, SQL queries, OOPs, Project deep dive, Situational HR", duration: "40 - 60 mins", negativeMarking: "N/A", notes: "SP interview focuses heavily on optimal time complexity" }
    ],
    syllabus: {
      aptitude: ["Cryptarithmetic & Visual Puzzles", "Syllogisms & Data Sufficiency", "Percentages, Mixtures & Probability", "Pseudocode Bitwise & Loop Tracing"],
      coding: ["Greedy & Prefix Sums", "Dynamic Programming (Knapsack, LIS, Grid DP)", "Graphs (BFS/DFS, Shortest Path, DSU)", "Trees & Binary Search on Answer"],
      technical: ["DBMS Normalization & Complex SQL Queries", "OOPs Design & Exception Handling", "Operating Systems (Threads, Deadlock)", "Basic REST APIs & Web Fundamentals"]
    },
    tips: [
      "For SE role, do not ignore the Pseudocode & Puzzle sections—they carry high weightage per question.",
      "For SP/DSE, master DP + Greedy + Graphs; partial test-case passes still add points.",
      "Practice dry-running bitwise and recursion pseudocode without an IDE."
    ]
  },
  {
    id: "comp-accenture",
    name: "Accenture",
    category: "Service & Enterprise",
    color: "#8b5cf6",
    roles: ["Associate Software Engineer (4.5 LPA)", "Advanced ASE (6.5 LPA)"],
    mode: "Cognitive & Technical + Coding + Communication Assessment + Interview",
    eligibility: {
      academics: "No rigid 60% cutoff in several off-campus drives, though 6.0+ CGPA / 60% is standard for campus drives",
      backlogs: "No active backlogs at assessment/joining",
      gapYears: "Maximum 1 year gap in education (not between graduation)",
      branches: "All Engineering/MCA/M.Sc streams"
    },
    examPattern: [
      { round: "Round 1: Cognitive & Technical", sections: "English, Critical Reasoning, Abstract Reasoning (50Q) + Pseudocode, MS Office, Networking/Cloud (40Q)", duration: "90 mins", negativeMarking: "No", notes: "Elimination round; instant result within minutes" },
      { round: "Round 2: Coding Assessment", sections: "2 Coding Questions (1 Array/String logic, 1 Moderate algorithmic problem)", duration: "45 mins", negativeMarking: "No", notes: "Unlocks right after clearing Round 1" },
      { round: "Round 3: Communication Assessment", sections: "Reading, Listening, Storytelling, Pronunciation & Grammar", duration: "20 mins", negativeMarking: "No", notes: "Non-elimination in some tracks, crucial for final selection" },
      { round: "Round 4: Interview (Tech + HR)", sections: "Resume projects, Teamwork scenarios, Strengths/Weaknesses, Core CS basics", duration: "20 - 30 mins", negativeMarking: "N/A", notes: "Mostly resume & behavioral focused" }
    ],
    syllabus: {
      aptitude: ["Abstract Pattern Recognition & Flowcharts", "Critical & Logical Deduction", "Sentence Correction & Reading Comprehension"],
      coding: ["String Manipulation & Palindromes", "Array Subarrays, Hashing & Math Logic", "Basic Recursion & Sliding Window"],
      technical: ["Pseudocode (C/C++ style loops, bitwise &, |, ^, <<, >>)", "MS Word/Excel shortcuts & formulas", "Cloud Computing & Computer Networks basics"]
    },
    tips: [
      "Use a quiet room and headset for the Communication Assessment—clarity and pacing matter greatly.",
      "Practice Accenture-style bitwise pseudocode MCQs; they are quick marks if you know operator precedence.",
      "Prepare 2 crisp STAR stories about team conflict and project ownership for the final interview."
    ]
  },
  {
    id: "comp-amazon",
    name: "Amazon",
    category: "Product-Based (FAANG)",
    color: "#f59e0b",
    roles: ["SDE Intern", "SDE-1 (18 - 26+ LPA)", "SDE-2"],
    mode: "Online Assessment (OA) + 3-4 Technical + Bar Raiser Interviews",
    eligibility: {
      academics: "7.0+ CGPA (campus drives); resume/project shortlisting for off-campus",
      backlogs: "Zero active backlogs",
      gapYears: "Evaluated case-by-case; strong skills/projects outweigh gaps off-campus",
      branches: "CS, IT, ECE, EE and allied branches (open to all with strong DSA for off-campus)"
    },
    examPattern: [
      { round: "Online Assessment (OA)", sections: "2 Coding Problems (Medium-Hard) + Work Style Survey (Leadership Principles) + Debugging/Work Simulation", duration: "90 - 120 mins", negativeMarking: "No", notes: "Work Style survey has real filtering weight—be consistent!" },
      { round: "Tech Round 1 & 2", sections: "2 Live DSA Coding Problems per round + 1-2 Leadership Principle behavioral questions", duration: "60 mins each", negativeMarking: "N/A", notes: "Expected to write compilable, clean edge-case-safe code" },
      { round: "Bar Raiser / Final Round", sections: "DSA / LLD (OOP Design) + Deep Leadership Principles (Ownership, Dive Deep, Bias for Action)", duration: "60 mins", negativeMarking: "N/A", notes: "Evaluates long-term hiring bar across Amazon" }
    ],
    syllabus: {
      aptitude: ["Amazon Work Style & Work Simulation scenarios (not traditional quant)"],
      coding: ["Arrays, Sliding Window & Monotonic Stack", "Trees (BFS/DFS, LCA, Serialization, Views)", "Graphs (Topological Sort, Dijkstra, Islands, Shortest Path)", "Dynamic Programming (0/1 Knapsack, Partition, House Robber, Word Break)", "Heaps / Priority Queues & Tries"],
      technical: ["Operating Systems (Processes vs Threads, Virtual Memory, Deadlocks)", "DBMS (Indexing, B+ Trees, ACID, Transactions)", "OOPs & Low-Level Design (Parking Lot, LRU Cache, Splitwise)"]
    },
    tips: [
      "Prepare 6–8 distinct STAR stories mapped to Amazon's 16 Leadership Principles (especially Ownership, Customer Obsession, Disagree & Commit, Dive Deep).",
      "Always clarify constraints, talk through brute-force first, then optimize time & space before coding.",
      "Test your code manually on empty inputs, single-element arrays, and duplicate values."
    ]
  },
  {
    id: "comp-google",
    name: "Google",
    category: "Product-Based (FAANG)",
    color: "#10b981",
    roles: ["SWE Intern", "SWE University Grad (28 - 38+ LPA)", "SWE L3/L4"],
    mode: "Online Coding Challenge / Resume Screen + 3-4 Onsite Rounds + Googleyness",
    eligibility: {
      academics: "No strict CGPA cutoff off-campus; 7.5+ CGPA common in tier-1/2 campus drives",
      backlogs: "No active backlogs at graduation",
      gapYears: "Not a barrier if skills and projects are strong",
      branches: "Computer Science or equivalent practical programming experience"
    },
    examPattern: [
      { round: "Online Assessment / Phone Screen", sections: "2 Algorithmic Coding Problems (45-90 mins)", duration: "45 - 90 mins", negativeMarking: "No", notes: "Focuses on non-trivial edge cases & clean code" },
      { round: "Technical Interviews (3-4 Rounds)", sections: "45 mins each: 1-2 unseen algorithmic problems + follow-up optimizations", duration: "45 mins each", negativeMarking: "N/A", notes: "Coding happens in a Google Doc / minimal editor without autocomplete" },
      { round: "Googleyness & Leadership", sections: "Behavioral: Ambiguity handling, Inclusive teamwork, Bias toward users, Ethics", duration: "45 mins", negativeMarking: "N/A", notes: "Evaluated alongside technical hiring committee packet" }
    ],
    syllabus: {
      aptitude: ["Not tested via MCQs; analytical complexity estimation is tested live"],
      coding: ["Graphs (BFS/DFS, Union-Find, Shortest Path, SCC)", "Dynamic Programming (Memoization, Bitmask/Interval/Tree DP)", "Trees, Tries & Segment Trees / Fenwick Basics", "Binary Search on Answer, Sweep Line & Intervals", "String Matching & Sliding Window"],
      technical: ["Time & Space Complexity Proof", "Code Modularity, Naming & Edge-Case Rigor", "Concurrency basics (for L4+)"]
    },
    tips: [
      "Practice writing code in a plain text editor without IDE autocomplete and dry-run line by line.",
      "Expect follow-ups like 'What if the input doesn't fit in memory?' or 'What if updates happen dynamically?'.",
      "Communicate trade-offs clearly—Google grades General Cognitive Ability (GCA) and Coding equally."
    ]
  },
  {
    id: "comp-microsoft",
    name: "Microsoft",
    category: "Product-Based (FAANG)",
    color: "#6366f1",
    roles: ["SWE Intern (1.25L/mo)", "SDE-1 / L59 (24 - 40+ LPA)"],
    mode: "Codility OA + 3 Technical/Design Interviews + AA (As Appropriate) Round",
    eligibility: {
      academics: "7.0 - 7.5+ CGPA preferred in campus drives",
      backlogs: "Zero active backlogs",
      gapYears: "Flexible with valid academic/work history",
      branches: "B.E./B.Tech/M.Tech (CS/IT/Circuit branches)"
    },
    examPattern: [
      { round: "Online Assessment (Codility)", sections: "2-3 DSA Coding Problems (String/Array/Tree/DP)", duration: "90 - 110 mins", negativeMarking: "No", notes: "Hidden performance tests check O(N) vs O(N^2)" },
      { round: "Technical Rounds (2-3 Rounds)", sections: "Live DSA Coding + Resume Project Architecture + CS Core (OS/DBMS/OOPs)", duration: "45 - 60 mins each", negativeMarking: "N/A", notes: "Clean modular code & test cases emphasized" },
      { round: "AA (As Appropriate) Round", sections: "Senior Leader / Hiring Manager: Design problem + Motivation + Growth Mindset", duration: "45 - 60 mins", negativeMarking: "N/A", notes: "Final cultural and technical bar check" }
    ],
    syllabus: {
      aptitude: ["Not tested separately"],
      coding: ["Linked Lists, Stacks & Queues", "Binary Trees & BST (Traversals, Validation, Serialization)", "Backtracking & Recursion", "Arrays, Two Pointers & DP"],
      technical: ["OS (Scheduling, Synchronization, Virtual Memory)", "OOPs Design Patterns (Singleton, Factory, Observer)", "DBMS & SQL Joins"]
    },
    tips: [
      "Microsoft loves well-structured, readable code with clear helper functions rather than clever one-liners.",
      "Revise OS synchronization (mutex vs semaphore) and Linked List / Tree pointer manipulation thoroughly.",
      "Show genuine curiosity and growth mindset in the AA round."
    ]
  },
  {
    id: "comp-flipkart",
    name: "Flipkart",
    category: "E-Commerce & Product",
    color: "#ec4899",
    roles: ["SDE-1 (18 - 26 LPA)", "Frontend Engineer", "Data/Product Analyst"],
    mode: "OA / Flipkart GRiD + Machine Coding + Problem Solving + HM Round",
    eligibility: {
      academics: "6.5+ CGPA (campus) • Open to all via Flipkart GRiD hackathon",
      backlogs: "No active backlogs",
      gapYears: "No strict restriction for experienced/GRiD hires",
      branches: "B.E./B.Tech/M.Tech (All engineering branches via GRiD)"
    },
    examPattern: [
      { round: "Online Coding / GRiD", sections: "3 DSA Problems (Arrays, Graphs, DP) or Domain Quiz + Coding", duration: "90 mins", negativeMarking: "No", notes: "Speed + all test cases pass required" },
      { round: "Machine Coding Round (SDE-1/Frontend)", sections: "Build a working console/UI app in 90 mins (e.g. Splitwise, Snake & Ladder, Cart UI)", duration: "90 + 30 mins eval", negativeMarking: "N/A", notes: "Evaluates modularity, SOLID principles, extensibility & working demo" },
      { round: "PS/DS & Hiring Manager", sections: "2 DSA problems + Project architecture + Cultural fit", duration: "60 mins each", negativeMarking: "N/A", notes: "Deep dive into scale & ownership" }
    ],
    syllabus: {
      aptitude: ["Guesstimates & A/B testing case studies (for Analyst roles)"],
      coding: ["Graphs, Trees, Greedy & DP", "Stack/Queue & Sliding Window"],
      technical: ["Low-Level Design (LLD) & Machine Coding in Java/Python/JS", "SOLID Principles & Design Patterns", "React Performance & State Management (for Frontend)"]
    },
    tips: [
      "Practice timed 90-minute Machine Coding (Splitwise, Parking Lot, Cab Booking) with clean interfaces and an executable driver/test file.",
      "Do not over-engineer with databases in Machine Coding—in-memory repositories with clean service layers are expected."
    ]
  },
  {
    id: "comp-atlassian",
    name: "Atlassian",
    category: "E-Commerce & Product",
    color: "#2563eb",
    roles: ["SDE Intern", "P30/P40 Backend & Full Stack (30 - 52 LPA)"],
    mode: "Karats/HackerRank OA + Code Design + Data Structures + Values Interview",
    eligibility: {
      academics: "7.0+ CGPA for campus; strong engineering track record for experienced",
      backlogs: "No active backlogs",
      gapYears: "Evaluated holistically",
      branches: "CS/IT and allied engineering"
    },
    examPattern: [
      { round: "Online Coding Assessment", sections: "3-4 Practical DSA & Implementation Problems", duration: "90 mins", negativeMarking: "No", notes: "Focus on clean multi-step logic" },
      { round: "Code Design & Data Structures", sections: "Practical problem (e.g. Rate Limiter, Router, File Collection Tracker) with unit tests & extensibility", duration: "60 mins each", negativeMarking: "N/A", notes: "Not abstract leetcode—clean production-style coding!" },
      { round: "Values & Management Interview", sections: "Atlassian 5 Values (Open company no bullshit, Build with heart & balance, Play as a team, etc.)", duration: "45 mins", negativeMarking: "N/A", notes: "Values round carries full veto power" }
    ],
    syllabus: {
      aptitude: ["Not applicable"],
      coding: ["HashMaps, Heaps, Tries & Sorting", "Rate Limiter / Middleware / Interval Merging", "Concurrency & Thread-safe structures"],
      technical: ["Unit Testing & Refactoring live code", "System Design (for P40+)"]
    },
    tips: [
      "Write unit tests during your Code Design interview—Atlassian interviewers explicitly check testability!",
      "Prepare real examples demonstrating 'Open company, no bullshit' and 'Don't #@!% the customer'."
    ]
  },
  {
    id: "comp-goldman",
    name: "Goldman Sachs",
    category: "Fintech & Quant",
    color: "#0ea5e9",
    roles: ["Summer Analyst (1.0L/mo)", "New Analyst / Associate Engineer (22 - 30 LPA)"],
    mode: "Engineering Campus Hiring Program (Aptitude + Coding) + 3 Technical Rounds",
    eligibility: {
      academics: "6.5 - 7.0+ CGPA; open across engineering colleges via Engineering Hiring Program",
      backlogs: "Zero active backlogs",
      gapYears: "Generally max 1-2 years",
      branches: "All B.Tech/B.E./M.Tech branches"
    },
    examPattern: [
      { round: "Round 1: Aptitude + Coding", sections: "Numerical & Logical Reasoning + Quant Probability + CS Fundamentals + 2 Coding Questions", duration: "135 mins", negativeMarking: "Yes (-2 in some MCQs)", notes: "Careful of negative marking in quant MCQs!" },
      { round: "Round 2: Advanced Technical", sections: "2-3 DSA Questions + 1 CS Core / Quant Puzzle", duration: "90 mins", negativeMarking: "No", notes: "Top performers invited to CoderPad interviews" },
      { round: "Superday Interviews (2-3 Rounds)", sections: "CoderPad Live DSA + Probability Puzzles + Resume Projects + Risk/Finance interest", duration: "45 mins each", negativeMarking: "N/A", notes: "Clean complexity analysis & edge-case handling" }
    ],
    syllabus: {
      aptitude: ["Probability, Bayes Theorem & Expected Value", "Permutations, Combinations & Brainteasers", "Quantitative Speed Math & Data Interpretation"],
      coding: ["Arrays, Prefix Sums & HashMaps", "Dynamic Programming & Greedy", "Trees, Graphs & String Algorithms"],
      technical: ["OOPs, Multithreading & Memory Management", "DBMS & SQL", "Time/Space Complexity"]
    },
    tips: [
      "Do NOT guess blindly in MCQs—Goldman Sachs aptitude sections often include negative marking.",
      "Brush up classic probability puzzles (dice expectations, Monty Hall, coin flips) alongside medium-hard DSA."
    ]
  }
];
