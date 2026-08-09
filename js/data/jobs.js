/* ==========================================================================
   Jobs & Recruiter Dataset
   ========================================================================== */

export const INITIAL_JOBS = [
  {
    id: "job-1",
    title: "Senior Full Stack Software Engineer",
    company: "Google",
    logo: "https://images.unsplash.com/photo-1573804633927-bf77132966a2?w=120&auto=format&fit=crop&q=80",
    location: "Mountain View, CA (Hybrid)",
    workplaceType: "Hybrid",
    type: "Full-Time",
    experienceLevel: "Senior",
    salaryRange: "$165,000 - $220,000 / yr",
    salaryMin: 165000,
    salaryMax: 220000,
    postedDate: "2 days ago",
    category: "Full Stack",
    skills: ["React", "Node.js", "TypeScript", "System Design", "GCP"],
    atsKeywords: ["react", "typescript", "node", "system design", "distributed systems", "gcp", "rest api", "graphql"],
    description: "We are seeking an experienced Full Stack Software Engineer to architect and build next-generation cloud services for Google Workspace. You will work on massive-scale frontends and resilient microservices.",
    responsibilities: [
      "Design, build, and maintain high-performance frontend interfaces using React & TypeScript.",
      "Architect resilient backend microservices in Node.js/Go deployed on Kubernetes.",
      "Collaborate with UX designers and product managers to define feature specifications.",
      "Participate in code reviews, mentorship, and system design discussions."
    ],
    qualifications: [
      "B.S. or M.S. in Computer Science or equivalent practical experience.",
      "5+ years of software engineering experience with modern JavaScript/TypeScript ecosystems.",
      "Deep understanding of distributed systems, web performance, and modern CSS architecture."
    ],
    selectionRounds: [
      "Round 1: Online Technical Assessment (2 DSA Problems)",
      "Round 2: Technical Phone Screen (Data Structures & Coding)",
      "Round 3: Virtual Onsite - 2x Coding, 1x System Design, 1x Googliness (HR/Behavioral)"
    ]
  },
  {
    id: "job-2",
    title: "AI / ML Research Engineer",
    company: "Meta",
    logo: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=120&auto=format&fit=crop&q=80",
    location: "Menlo Park, CA (Remote)",
    workplaceType: "Remote",
    type: "Full-Time",
    experienceLevel: "Mid-Level",
    salaryRange: "$150,000 - $200,000 / yr",
    salaryMin: 150000,
    salaryMax: 200000,
    postedDate: "1 day ago",
    category: "AI / ML",
    skills: ["PyTorch", "Python", "LLMs", "CUDA", "Transformers"],
    atsKeywords: ["pytorch", "python", "machine learning", "deep learning", "transformers", "llm", "cuda", "nlp"],
    description: "Join Meta AI (FAIR) to push the boundaries of Large Language Models and multimodal generative AI systems. You will optimize inference engines and fine-tune foundation models.",
    responsibilities: [
      "Implement and train multi-billion parameter transformer architectures.",
      "Optimize Model Inference speed and memory consumption using vLLM and TensorRT.",
      "Collaborate with research scientists to convert novel algorithms into production pipelines."
    ],
    qualifications: [
      "Degree in CS, Data Science, Artificial Intelligence, or related quantitative field.",
      "Strong proficiency in Python, PyTorch, and distributed training setups (DeepSpeed / FSDP).",
      "Solid foundation in linear algebra, probability, and neural network optimization."
    ],
    selectionRounds: [
      "Round 1: Python Coding & ML Fundamentals Screening",
      "Round 2: Deep Learning Coding & Algorithmic Problem Solving",
      "Round 3: System Design for Machine Learning & Model Evaluation",
      "Round 4: Behavioral & Research Culture Fit"
    ]
  },
  {
    id: "job-3",
    title: "Frontend Developer (React / Next.js)",
    company: "Stripe",
    logo: "https://images.unsplash.com/photo-1556742049-0a67daf4005a?w=120&auto=format&fit=crop&q=80",
    location: "San Francisco, CA (On-site)",
    workplaceType: "On-site",
    type: "Full-Time",
    experienceLevel: "Entry-Level",
    salaryRange: "$120,000 - $155,000 / yr",
    salaryMin: 120000,
    salaryMax: 155000,
    postedDate: "3 days ago",
    category: "Frontend",
    skills: ["React", "JavaScript", "CSS3", "Next.js", "Web Performance"],
    atsKeywords: ["react", "javascript", "css", "html", "next.js", "state management", "accessibility", "jest"],
    description: "Stripe is building economic infrastructure for the internet. We are looking for a creative Frontend Engineer with an obsessive eye for detail and sleek user interface design.",
    responsibilities: [
      "Build polished, accessible, and fast web applications used by millions of merchants worldwide.",
      "Design responsive component libraries with strict accessibility (WCAG) standards.",
      "Monitor and optimize web performance metrics (LCP, INP, CLS)."
    ],
    qualifications: [
      "Proficiency in React, HTML5, Vanilla CSS, and modern JavaScript (ES6+).",
      "Experience with component-driven architecture and state management.",
      "Passionate about UI aesthetics, smooth animations, and clean code."
    ],
    selectionRounds: [
      "Round 1: Practical Frontend Coding Challenge (UI component building)",
      "Round 2: JS Concepts & Web Architecture Deep-dive",
      "Round 3: Behavioral & Values Fit Interview"
    ]
  },
  {
    id: "job-4",
    title: "Backend Java / Microservices Engineer",
    company: "Amazon",
    logo: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=120&auto=format&fit=crop&q=80",
    location: "Seattle, WA (Hybrid)",
    workplaceType: "Hybrid",
    type: "Full-Time",
    experienceLevel: "Mid-Level",
    salaryRange: "$140,000 - $185,000 / yr",
    salaryMin: 140000,
    salaryMax: 185000,
    postedDate: "Just now",
    category: "Backend",
    skills: ["Java", "Spring Boot", "AWS", "DynamoDB", "Kafka"],
    atsKeywords: ["java", "spring boot", "aws", "microservices", "dynamodb", "kafka", "rest api", "oops"],
    description: "Amazon Prime Video team is seeking a Backend Engineer to scale real-time streaming metadata microservices supporting hundreds of millions of concurrent global viewers.",
    responsibilities: [
      "Architect low-latency REST & gRPC endpoints in Java and Spring Boot.",
      "Manage AWS cloud infrastructure including Lambda, ECS, SQS, and DynamoDB.",
      "Ensure 99.999% service availability with robust automated testing and telemetry."
    ],
    qualifications: [
      "3+ years of experience developing enterprise Java or Kotlin applications.",
      "Proven track record with object-oriented design and cloud-native microservices.",
      "Solid knowledge of SQL and NoSQL database query tuning."
    ],
    selectionRounds: [
      "Round 1: Amazon Online Assessment (2 DSA Problems + Work Style Survey)",
      "Round 2: Technical Teleconference Screening",
      "Round 3: Virtual Loop - 2x Coding & Algorithms, 1x System Architecture, 1x Bar Raiser (Amazon Leadership Principles)"
    ]
  },
  {
    id: "job-5",
    title: "Systems Software Engineer (C++ / Rust)",
    company: "Apple",
    logo: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=120&auto=format&fit=crop&q=80",
    location: "Cupertino, CA (On-site)",
    workplaceType: "On-site",
    type: "Full-Time",
    experienceLevel: "Senior",
    salaryRange: "$175,000 - $230,000 / yr",
    salaryMin: 175000,
    salaryMax: 230000,
    postedDate: "4 days ago",
    category: "Systems",
    skills: ["C++", "Rust", "Operating Systems", "Memory Management", "Multithreading"],
    atsKeywords: ["c++", "rust", "systems programming", "memory management", "multithreading", "linux", "operating systems"],
    description: "Join Apple's CoreOS team developing low-level kernel drivers and system frameworks powering macOS and iOS devices.",
    responsibilities: [
      "Develop high-performance C++ and Rust core system libraries.",
      "Optimize hardware-software memory interfaces and GPU acceleration pipelines.",
      "Debug complex concurrency issues, deadlocks, and memory leaks."
    ],
    qualifications: [
      "Strong proficiency in C, C++, or Rust with deep knowledge of memory management.",
      "Background in Operating Systems internals, kernel modules, or compilers."
    ],
    selectionRounds: [
      "Round 1: Systems C++ Coding Screening",
      "Round 2: OS Concepts & Concurrency Deep Dive",
      "Round 3: Onsite Technical & Behavioral Panels"
    ]
  }
];

export const INITIAL_APPLICANTS = [
  {
    id: "app-101",
    jobId: "job-1",
    candidateName: "Alex Rivera",
    email: "alex.rivera@example.com",
    phone: "+1 (555) 234-5678",
    appliedDate: "2026-08-07",
    status: "Screening",
    atsScore: 92,
    resumeText: "Experienced Full Stack Engineer with 6 years building React and Node.js microservices on GCP...",
    quizScore: "95%",
    dsaSolved: 120
  },
  {
    id: "app-102",
    jobId: "job-1",
    candidateName: "Sophia Chen",
    email: "sophia.chen@example.com",
    phone: "+1 (555) 876-5432",
    appliedDate: "2026-08-08",
    status: "Applied",
    atsScore: 84,
    resumeText: "Frontend specialist proficient in TypeScript, React, Next.js, and CSS performance optimization...",
    quizScore: "88%",
    dsaSolved: 95
  }
];
