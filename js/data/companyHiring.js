/* ==========================================================================
   Company Hiring Process & Exam Pattern Dataset
   ========================================================================== */

export const COMPANY_HIRING_GUIDES = [
  {
    id: "comp-amazon",
    name: "Amazon",
    logo: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=120&auto=format&fit=crop&q=80",
    type: "Product Giant (FAANG/MAMAA)",
    package: "SDE-1: ₹28 - ₹45 LPA | SDE-2: ₹50 - ₹85 LPA",
    eligibility: [
      "B.Tech / B.E. / M.Tech / MCA in CS, IT, ECE, or related branches.",
      "6.5+ CGPA or 65% aggregate throughout 10th, 12th, and Graduation.",
      "No active backlogs at the time of interview."
    ],
    examPattern: {
      totalDuration: "120 - 150 minutes",
      sections: [
        { name: "Online Debugging", questions: 7, time: "20 mins", details: "Fix syntax & logical bugs in C++/Java/Python." },
        { name: "Coding / DSA Assessment", questions: 2, time: "70 mins", details: "Medium-to-Hard Data Structures & Algorithms." },
        { name: "Work Style Survey", questions: 20, time: "20 mins", details: "Situational Judgment based on 16 Leadership Principles." }
      ]
    },
    syllabus: {
      dsa: "Arrays, Two Pointers, Sliding Window, Strings, Linked Lists, Trees (BST, Traversal), Graphs (BFS/DFS), Dynamic Programming, Heap/Priority Queue.",
      coreCS: "Operating Systems (Threads, Deadlocks), DBMS (SQL Queries, Indexing), System Design (HLD & LLD for SDE-2).",
      behavioral: "Amazon 16 Leadership Principles (Customer Obsession, Ownership, Bias for Action, Deliver Results, Have Backbone; Disagree and Commit)."
    },
    selectionRounds: [
      "Step 1: Online Technical Assessment (OA) on HackerRank.",
      "Step 2: Technical Interview 1 (DSA Problem Solving & Code Quality).",
      "Step 3: Technical Interview 2 (Advanced DSA + LLD / System Design).",
      "Step 4: Bar Raiser Interview (Focus on Leadership Principles + Problem Solving)."
    ],
    pastQuestions: [
      "Reorganize String such that no two adjacent characters are same.",
      "Find Median from Data Stream (Two Heaps approach).",
      "Design LRU Cache with O(1) Get and Put operations.",
      "Tell me about a time when you had to make a decision without sufficient data."
    ]
  },
  {
    id: "comp-tcs",
    name: "TCS (Tata Consultancy Services)",
    logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=120&auto=format&fit=crop&q=80",
    type: "IT Services Leader",
    package: "Ninja Cadre: ₹3.36 - ₹4.0 LPA | Digital Cadre: ₹7.0 - ₹9.0 LPA | Prime Cadre: ₹9.0 - ₹11.5 LPA",
    eligibility: [
      "B.E / B.Tech / M.E / M.Tech / MCA / M.Sc.",
      "Minimum 60% or 6.0 CGPA in 10th, 12th, Diploma, and Graduation.",
      "Max 1 active backlog permitted at the time of exam (must clear before joining)."
    ],
    examPattern: {
      totalDuration: "165 minutes (TCS NQT)",
      sections: [
        { name: "Foundation Cognitive (Numerical, Verbal, Reasoning)", questions: 65, time: "75 mins", details: "Adaptive test, no negative marking." },
        { name: "Advanced Cognitive", questions: 20, time: "35 mins", details: "Higher difficulty Quantitative & Reasoning." },
        { name: "Advanced Coding", questions: 2, time: "55 mins", details: "Problem 1: Easy (15 mins) | Problem 2: Medium (40 mins)." }
      ]
    },
    syllabus: {
      aptitude: "Percentages, Profit & Loss, Time & Work, Permutations, Syllogisms, Reading Comprehension, Error Spotting.",
      coding: "Basic Array Manipulation, Strings, Pattern Printing, Matrix, Number Theory, Recursion.",
      technical: "C/C++ basics, Pointers, Functions, OOPs concepts, SQL basic queries."
    },
    selectionRounds: [
      "Step 1: TCS NQT (National Qualifier Test) / Campus Test.",
      "Step 2: Technical Interview (Resume projects, C/Java basics, Data Structures).",
      "Step 3: HR & Managerial Round."
    ],
    pastQuestions: [
      "Count frequency of each element in an array and print in sorted order.",
      "Find if a number is Armstrong or Strong number.",
      "Write SQL query to find the 2nd highest salary from Employee table."
    ]
  },
  {
    id: "comp-google",
    name: "Google",
    logo: "https://images.unsplash.com/photo-1573804633927-bf77132966a2?w=120&auto=format&fit=crop&q=80",
    type: "Product Giant (FAANG/MAMAA)",
    package: "L3 (Entry): ₹32 - ₹55 LPA | L4 (Mid): ₹60 - ₹95 LPA",
    eligibility: [
      "BS / MS / PhD in Computer Science or equivalent technical field.",
      "Strong algorithmic foundation and clean coding standards."
    ],
    examPattern: {
      totalDuration: "45 minutes per round",
      sections: [
        { name: "Online Challenge / Screening", questions: 2, time: "60 mins", details: "Algorithmic problem solving on Google Recruiter Platform." },
        { name: "Virtual Onsite Interviews", questions: 4, time: "45 mins each", details: "3x DSA & Algorithm rounds + 1x Googliness & Leadership." }
      ]
    },
    syllabus: {
      dsa: "Graph Algorithms (Dijkstra, Topological Sort, Union-Find), Dynamic Programming (Trees & Grids), Tries, Binary Search Variations.",
      systemDesign: "Web-scale architecture, Load balancing, Sharding, Consistency vs Availability (CAP Theorem).",
      googliness: "Cultural alignment, Handling ambiguity, Inclusive leadership, Collaboration."
    },
    selectionRounds: [
      "Step 1: Resume Screening / Recruiter Call.",
      "Step 2: Technical Phone Screen (45 mins Google Docs coding).",
      "Step 3: 4x Onsite Interviews (DSA, Algorithmic efficiency, System Architecture, Googliness).",
      "Step 4: Hiring Committee Review & HC Approval."
    ],
    pastQuestions: [
      "Find shortest path in grid with obstacle elimination.",
      "Word Ladder II (BFS + Backtracking for shortest transformation sequence).",
      "Design a rate limiter for API endpoints."
    ]
  }
];
