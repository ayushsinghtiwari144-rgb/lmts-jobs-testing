/* ==========================================================================
   Aptitude, Technical Core & HR Preparation Dataset
   ========================================================================== */

export const APTITUDE_CATEGORIES = ["Quantitative Aptitude", "Logical Reasoning", "Verbal Ability"];

export const APTITUDE_QUESTIONS = [
  {
    id: "apt-1",
    category: "Quantitative Aptitude",
    topic: "Speed, Distance & Time",
    question: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
    options: ["120 metres", "150 metres", "180 metres", "324 metres"],
    correctAnswer: 1, // 150 metres
    explanation: "Speed in m/s = 60 * (5/18) = 50/3 m/s. Length of train = Speed * Time = (50/3) * 9 = 150 metres."
  },
  {
    id: "apt-2",
    category: "Quantitative Aptitude",
    topic: "Profit & Loss",
    question: "An article is bought for $600 and sold for $750. What is the gain percentage?",
    options: ["20%", "22.5%", "25%", "30%"],
    correctAnswer: 2, // 25%
    explanation: "Gain = 750 - 600 = $150. Gain % = (150 / 600) * 100 = 25%."
  },
  {
    id: "apt-3",
    category: "Logical Reasoning",
    topic: "Blood Relations",
    question: "Pointing to a photograph of a man, Rahul said, 'His mother is the only daughter of my mother.' How is Rahul related to the man?",
    options: ["Brother", "Uncle", "Father", "Grandfather"],
    correctAnswer: 1, // Uncle
    explanation: "Only daughter of Rahul's mother is Rahul's sister. So the man's mother is Rahul's sister. Thus, Rahul is the man's maternal uncle."
  },
  {
    id: "apt-4",
    category: "Verbal Ability",
    topic: "Synonyms",
    question: "Select the word which is most nearly SIMILAR in meaning to 'METICULOUS'.",
    options: ["Careless", "Painstaking", "Hasty", "Vague"],
    correctAnswer: 1, // Painstaking
    explanation: "'Meticulous' means showing great attention to detail; very careful and precise (synonym: painstaking)."
  }
];

export const TECHNICAL_NOTES = [
  {
    id: "tech-os",
    title: "Operating Systems (OS) Core Concepts",
    subject: "OS",
    summary: "Essential OS revision notes covering Process vs Thread, Deadlocks, CPU Scheduling, and Virtual Memory.",
    content: `
### 1. Process vs Thread
- **Process**: An executing program with its own address space (Code, Data, Heap, Stack). Context switching between processes is heavy.
- **Thread**: Light-weight unit of execution within a process sharing code and data segments. Context switching is fast.

### 2. Deadlock Conditions (Coffman Conditions)
Four necessary conditions for a deadlock:
1. **Mutual Exclusion**: Non-shareable resource.
2. **Hold and Wait**: Process holding resources while waiting for others.
3. **No Preemption**: Resources cannot be forcibly taken away.
4. **Circular Wait**: A closed chain of processes waiting for each other.

### 3. CPU Scheduling Algorithms
- **FCFS**: First Come First Served (Non-preemptive, subject to Convoy effect).
- **SJF / SRTF**: Shortest Job First (Optimal average wait time, can cause starvation).
- **Round Robin**: Time quantum based, preemptive, ideal for time-sharing systems.
`
  },
  {
    id: "tech-dbms",
    title: "DBMS & SQL Architecture",
    subject: "DBMS",
    summary: "ACID Properties, Normalization (1NF to BCNF), Indexing (B+ Trees), and Join strategies.",
    content: `
### 1. ACID Properties
- **Atomicity**: All operations in a transaction succeed or all roll back.
- **Consistency**: Database transitions from one valid state to another.
- **Isolation**: Concurrent transactions execute independently without interference.
- **Durability**: Committed data persists even in system crashes.

### 2. Normalization
- **1NF**: Atomic values, no repeating groups.
- **2NF**: In 1NF + no partial dependency (non-prime attributes fully dependent on candidate key).
- **3NF**: In 2NF + no transitive dependency.
- **BCNF**: For every functional dependency X -> Y, X must be a super key.
`
  },
  {
    id: "tech-oops",
    title: "Object-Oriented Programming (OOPS)",
    subject: "OOPS",
    summary: "The 4 pillars of OOPS: Encapsulation, Abstraction, Inheritance, Polymorphism.",
    content: `
### 1. Encapsulation
Binding data (variables) and code (methods) together into a single unit (class) while restricting direct access using private access modifiers.

### 2. Abstraction
Hiding internal implementation details and showing only necessary functionality (e.g., interfaces and abstract classes).

### 3. Polymorphism
- **Compile-time**: Method Overloading (same method name, different parameters).
- **Runtime**: Method Overriding (subclass redefines parent class method using dynamic dispatch).
`
  }
];

export const HR_PREP_GUIDES = [
  {
    id: "hr-1",
    question: "Tell Me About Yourself",
    category: "Introduction",
    tips: "Structure your response using the **Present-Past-Future** framework in 90 to 120 seconds.",
    sampleAnswer: "I am a Senior Software Engineer with over 4 years of experience specializing in full-stack web applications and cloud architectures. Currently at TechCorp, I lead the development of our customer analytics pipeline serving 2M daily active users. Prior to this, I earned my CS degree and interned at a fintech startup. Moving forward, I am excited about joining your team to solve large-scale distributed systems challenges."
  },
  {
    id: "hr-2",
    question: "Describe a Challenging Conflict or Technical Disagreement You Handled (STAR Method)",
    category: "Behavioral",
    tips: "Use **STAR**: Situation -> Task -> Action -> Result. Focus on empathy, data-driven decisions, and positive outcome.",
    sampleAnswer: "**Situation**: During a critical feature release, our backend lead and I disagreed on using GraphQL vs REST endpoints.\n**Task**: We needed to meet a tight 2-week launch deadline while ensuring low mobile bandwidth consumption.\n**Action**: I benchmarked both approaches on standard network loads, created a quick 1-day prototype, and presented latency metrics to the team.\n**Result**: We chose GraphQL for data-heavy views, reducing payload size by 40% while delivering on schedule."
  },
  {
    id: "hr-3",
    question: "What is your biggest weakness?",
    category: "Self-Awareness",
    tips: "Pick a real professional skill you are actively working to improve. Never say 'I am a perfectionist'.",
    sampleAnswer: "Earlier in my career, I found it difficult to delegate tasks because I wanted to ensure everything was done exactly my way. However, as I stepped into team lead responsibilities, I realized this hindered team growth. I started setting up clear documentation and pair programming sessions, which empowered teammates while allowing me to focus on high-level architecture."
  }
];
