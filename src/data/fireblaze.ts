/* ============================================================
   FIREBLAZE — CENTRALISED DEMO DATA LAYER
   Swap any array here for a real API call later. Every list is
   structured so a backend can drop straight in.
   Content reflects publicly available Fireblaze information.
   ============================================================ */

export type Lesson = {
  id: string
  title: string
  minutes: number
  kind: 'video' | 'lab' | 'quiz' | 'reading'
}

export type Module = { title: string; lessons: Lesson[] }

export type Course = {
  id: string
  title: string
  short: string
  category: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  duration: string
  mode: string
  fee: string
  tag?: string
  flagship?: boolean
  tech: string[]
  summary: string
  outcomes: string[]
  leadsTo: string[]
  modules: Module[]
  projects: string[]
  rating: number
  learners: number
}

const L = (id: string, title: string, minutes: number, kind: Lesson['kind'] = 'video'): Lesson => ({
  id,
  title,
  minutes,
  kind,
})

export const COURSES: Course[] = [
  {
    id: 'pgp-ds',
    title: 'Post Graduate Program in Data Science & Analytics with GenAI',
    short: 'PGP in Data Science & Analytics',
    category: 'Data Science',
    difficulty: 'Intermediate',
    duration: '6 months',
    mode: 'Nagpur classroom · Live online',
    fee: '₹89,000',
    tag: 'Flagship · NASSCOM Partner Program',
    flagship: true,
    tech: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'SQL', 'Machine Learning', 'GenAI'],
    summary:
      'The complete journey from Excel and SQL to Machine Learning and Generative AI — for students and professionals who want a data career regardless of coding background.',
    outcomes: [
      'Clean, transform and model real datasets with Python and SQL',
      'Build and evaluate supervised & unsupervised ML models',
      'Design dashboards that communicate a business decision',
      'Ship a GenAI-powered capstone end to end',
    ],
    leadsTo: ['Data Analyst', 'Business Analyst', 'Data Scientist'],
    rating: 4.8,
    learners: 4200,
    modules: [
      {
        title: 'Foundations — Data fluency',
        lessons: [
          L('pgp-ds-1', 'How data careers actually work', 12),
          L('pgp-ds-2', 'Excel to pandas: the mental model shift', 34),
          L('pgp-ds-3', 'Lab: your first dataset load', 45, 'lab'),
        ],
      },
      {
        title: 'Python & Statistics',
        lessons: [
          L('pgp-ds-4', 'NumPy arrays and vectorisation', 38),
          L('pgp-ds-5', 'Descriptive statistics you will actually use', 41),
          L('pgp-ds-6', 'Probability, distributions and inference', 44),
          L('pgp-ds-7', 'Checkpoint quiz', 15, 'quiz'),
        ],
      },
      {
        title: 'SQL & Business Intelligence',
        lessons: [
          L('pgp-ds-8', 'Joins, window functions, CTEs', 52),
          L('pgp-ds-9', 'Modelling a star schema', 36, 'reading'),
          L('pgp-ds-10', 'Lab: analytics dashboard build', 60, 'lab'),
        ],
      },
      {
        title: 'Machine Learning & GenAI',
        lessons: [
          L('pgp-ds-11', 'Regression to gradient boosting', 55),
          L('pgp-ds-12', 'Model evaluation without fooling yourself', 42),
          L('pgp-ds-13', 'LLMs, embeddings and RAG basics', 58),
          L('pgp-ds-14', 'Capstone: pitch your model', 30, 'lab'),
        ],
      },
    ],
    projects: [
      'Retail demand forecasting dashboard',
      'Support-ticket triage with a fine-tuned classifier',
      'GenAI document Q&A over a public dataset',
    ],
  },
  {
    id: 'fsd-mern',
    title: 'AI-Powered Full Stack Development — MERN Track',
    short: 'Full Stack Development · MERN',
    category: 'Full Stack',
    difficulty: 'Intermediate',
    duration: '4 months',
    mode: 'Nagpur classroom · Live online',
    fee: '₹75,000',
    tag: 'Flagship Program',
    flagship: true,
    tech: ['React', 'Next.js', 'Node.js', 'MongoDB', 'RAG', 'AI Agents'],
    summary:
      'Build, deploy and evaluate AI-powered web applications with a React front end and MERN backend, adding retrieval-augmented generation and agents.',
    outcomes: [
      'Architect a production React + Node application',
      'Model data in MongoDB and secure APIs',
      'Integrate RAG and AI agents into real product flows',
      'Deploy and monitor a live app',
    ],
    leadsTo: ['AI Application Developer', 'Full Stack Developer', 'Junior GenAI Engineer'],
    rating: 4.7,
    learners: 3800,
    modules: [
      {
        title: 'Web foundations',
        lessons: [
          L('fsd-mern-1', 'HTML, CSS and the box model', 40),
          L('fsd-mern-2', 'Modern JavaScript essentials', 48),
          L('fsd-mern-3', 'Lab: responsive landing page', 50, 'lab'),
        ],
      },
      {
        title: 'React & Next.js',
        lessons: [
          L('fsd-mern-4', 'Components, props and state', 45),
          L('fsd-mern-5', 'Routing, data fetching and caching', 47),
          L('fsd-mern-6', 'Design systems in practice', 38, 'reading'),
          L('fsd-mern-7', 'Checkpoint quiz', 12, 'quiz'),
        ],
      },
      {
        title: 'Backend & data',
        lessons: [
          L('fsd-mern-8', 'REST APIs with Node and Express', 54),
          L('fsd-mern-9', 'MongoDB modelling and indexes', 46),
          L('fsd-mern-10', 'Auth, sessions and security basics', 52),
        ],
      },
      {
        title: 'AI layer & deployment',
        lessons: [
          L('fsd-mern-11', 'Embeddings, vector search and RAG', 56),
          L('fsd-mern-12', 'Building an AI agent workflow', 49),
          L('fsd-mern-13', 'Deploy, observe, iterate', 44, 'lab'),
        ],
      },
    ],
    projects: ['Realtime collaborative task board', 'AI resume screener', 'RAG study assistant'],
  },
  {
    id: 'fsd-python',
    title: 'AI-Powered Full Stack Development — Python Track',
    short: 'Full Stack Development · Python',
    category: 'Full Stack',
    difficulty: 'Intermediate',
    duration: '4 months',
    mode: 'Nagpur classroom · Live online',
    fee: '₹75,000',
    tech: ['React', 'FastAPI', 'Python', 'PostgreSQL', 'RAG'],
    summary:
      'The same AI-powered full stack program delivered on a Python backend — React on the front, FastAPI and Python services behind it.',
    outcomes: [
      'Build typed Python APIs with FastAPI',
      'Model relational data with PostgreSQL',
      'Serve AI features from a Python service layer',
      'Ship and monitor a deployed product',
    ],
    leadsTo: ['AI Application Developer', 'Python Developer', 'Backend Engineer'],
    rating: 4.6,
    learners: 1900,
    modules: [
      {
        title: 'Python for the web',
        lessons: [
          L('fsd-python-1', 'Python fundamentals refresher', 42),
          L('fsd-python-2', 'Typing, testing and packaging', 40, 'reading'),
          L('fsd-python-3', 'Lab: first FastAPI service', 55, 'lab'),
        ],
      },
      {
        title: 'Full stack integration',
        lessons: [
          L('fsd-python-4', 'React talking to FastAPI', 48),
          L('fsd-python-5', 'PostgreSQL and SQLAlchemy', 50),
          L('fsd-python-6', 'Checkpoint quiz', 12, 'quiz'),
        ],
      },
      {
        title: 'AI services',
        lessons: [
          L('fsd-python-7', 'Serving an LLM endpoint', 52),
          L('fsd-python-8', 'RAG pipelines in Python', 54),
          L('fsd-python-9', 'Lab: deploy to the cloud', 46, 'lab'),
        ],
      },
    ],
    projects: ['Document intelligence API', 'AI analytics portal'],
  },
  {
    id: 'ds-cert',
    title: 'Professional Certification in AI-Powered Data Science',
    short: 'Certification · Data Science',
    category: 'Machine Learning',
    difficulty: 'Intermediate',
    duration: '5 months',
    mode: 'Nagpur classroom · Live online',
    fee: '₹75,000',
    tech: ['Python', 'Statistics', 'Machine Learning', 'GenAI'],
    summary:
      'A focused route into data science: Python, Statistics, Machine Learning and AI tools, built around models you can explain in an interview.',
    outcomes: [
      'Explain model choices with statistical reasoning',
      'Build, tune and validate ML pipelines',
      'Communicate results to non-technical stakeholders',
    ],
    leadsTo: ['Data Scientist', 'ML Associate', 'Python Data Analyst'],
    rating: 4.6,
    learners: 1500,
    modules: [
      {
        title: 'Core data science',
        lessons: [
          L('ds-cert-1', 'Python for data science', 44),
          L('ds-cert-2', 'Statistics that earns trust', 46),
          L('ds-cert-3', 'Lab: exploratory analysis', 52, 'lab'),
        ],
      },
      {
        title: 'Machine learning',
        lessons: [
          L('ds-cert-4', 'Supervised learning in depth', 56),
          L('ds-cert-5', 'Unsupervised methods and clustering', 48),
          L('ds-cert-6', 'Feature engineering clinic', 40, 'reading'),
          L('ds-cert-7', 'Checkpoint quiz', 12, 'quiz'),
        ],
      },
      {
        title: 'Applied AI',
        lessons: [
          L('ds-cert-8', 'GenAI for data workflows', 50),
          L('ds-cert-9', 'Capstone modelling sprint', 58, 'lab'),
        ],
      },
    ],
    projects: ['Churn prediction with explainability', 'Recommender prototype'],
  },
  {
    id: 'da-cert',
    title: 'Professional Certification in AI-Powered Data Analytics',
    short: 'Certification · Data Analytics',
    category: 'Data Analytics',
    difficulty: 'Beginner',
    duration: '5 months',
    mode: 'Nagpur classroom · Live online',
    fee: '₹75,000',
    tech: ['Excel', 'SQL', 'Power BI', 'Python', 'GenAI'],
    summary:
      'The fastest honest route into a data career: Excel, SQL and Power BI, then Python and AI tools — built around real business dashboards.',
    outcomes: [
      'Turn messy business questions into clean datasets',
      'Write SQL that an analytics team would ship',
      'Build Power BI dashboards leaders actually open',
    ],
    leadsTo: ['Data Analyst', 'MIS Analyst', 'BI Developer'],
    rating: 4.7,
    learners: 2600,
    modules: [
      {
        title: 'Analytics foundations',
        lessons: [
          L('da-cert-1', 'Excel to Power Query', 40),
          L('da-cert-2', 'Business metrics that matter', 34),
          L('da-cert-3', 'Lab: clean a messy dataset', 48, 'lab'),
        ],
      },
      {
        title: 'SQL & BI',
        lessons: [
          L('da-cert-4', 'SQL for analysts', 52),
          L('da-cert-5', 'DAX and dashboard design', 50),
          L('da-cert-6', 'Checkpoint quiz', 12, 'quiz'),
        ],
      },
      {
        title: 'Python & AI analytics',
        lessons: [
          L('da-cert-7', 'Pandas for reporting', 46),
          L('da-cert-8', 'AI-assisted analysis workflows', 44, 'lab'),
        ],
      },
    ],
    projects: ['Executive sales dashboard', 'Marketing funnel analysis'],
  },
  {
    id: 'fde',
    title: 'Applied AI Forward Deployment Engineering Program',
    short: 'Forward Deployment Engineering',
    category: 'Generative AI',
    difficulty: 'Advanced',
    duration: '26 weeks · weekend',
    mode: 'Live online · Nagpur classroom',
    fee: '₹99,000 online · ₹1,29,999 classroom',
    tag: 'New · For people who already code',
    tech: ['Python', 'RAG & Agents', 'Docker', 'CI/CD', 'LLM Apps'],
    summary:
      'Production Python, data and API integration, RAG and agents, deployment and CI/CD — plus the customer-facing craft of shipping AI into real environments.',
    outcomes: [
      'Ship an LLM application into a real production environment',
      'Design RAG and agent architectures that hold up',
      'Containerise, deploy and monitor AI services',
      'Run a technical engagement with a client',
    ],
    leadsTo: ['Forward Deployed Engineer', 'AI Implementation Engineer', 'Applied AI Engineer'],
    rating: 4.8,
    learners: 700,
    modules: [
      {
        title: 'Engineering foundations',
        lessons: [
          L('fde-1', 'Production Python patterns', 48),
          L('fde-2', 'APIs, data contracts and integrations', 50),
          L('fde-3', 'Lab: integrate a real API', 52, 'lab'),
        ],
      },
      {
        title: 'LLM systems',
        lessons: [
          L('fde-4', 'RAG architecture decisions', 56),
          L('fde-5', 'Agents, tools and guardrails', 58),
          L('fde-6', 'Evaluation and observability', 46, 'reading'),
        ],
      },
      {
        title: 'Deployment craft',
        lessons: [
          L('fde-7', 'Docker and CI/CD for AI services', 52),
          L('fde-8', 'Customer-facing deployment', 40, 'lab'),
          L('fde-9', 'Checkpoint quiz', 12, 'quiz'),
        ],
      },
    ],
    projects: ['Deploy a RAG service with CI/CD', 'Client-style AI enablement brief'],
  },
  {
    id: 'ai-marketing',
    title: 'AI Marketing Pro',
    short: 'AI & Digital Marketing',
    category: 'Generative AI',
    difficulty: 'Beginner',
    duration: '3 months',
    mode: 'Nagpur classroom · Live online',
    fee: '₹55,000',
    tag: 'No coding required',
    tech: ['SEO', 'Meta & Google Ads', 'Analytics', 'GenAI'],
    summary:
      'A 3-month AI and digital marketing course for B.A., BBA, BMS and MBA graduates, freshers and career switchers: SEO, social, paid ads, content, analytics, automation and GenAI tools.',
    outcomes: [
      'Plan and run a paid campaign end to end',
      'Produce content with an AI-assisted workflow',
      'Read analytics and optimise for conversion',
    ],
    leadsTo: ['Digital Marketing Executive', 'Performance Marketing Executive', 'SEO Executive'],
    rating: 4.5,
    learners: 1100,
    modules: [
      {
        title: 'Digital marketing core',
        lessons: [
          L('ai-marketing-1', 'How modern funnels work', 34),
          L('ai-marketing-2', 'SEO, content and search intent', 46),
          L('ai-marketing-3', 'Checkpoint quiz', 12, 'quiz'),
        ],
      },
      {
        title: 'Paid & analytics',
        lessons: [
          L('ai-marketing-4', 'Meta and Google Ads in practice', 52),
          L('ai-marketing-5', 'Analytics and attribution', 44),
        ],
      },
      {
        title: 'AI marketing workflow',
        lessons: [
          L('ai-marketing-6', 'Generative AI for content and creative', 48),
          L('ai-marketing-7', 'Lab: launch a campaign', 54, 'lab'),
        ],
      },
    ],
    projects: ['Live campaign simulation', 'Content engine with GenAI'],
  },
]

export const COURSE_CATEGORIES = [
  'All',
  'Artificial Intelligence',
  'Data Science',
  'Machine Learning',
  'Full Stack',
  'Data Analytics',
  'Generative AI',
  'Python',
  'Cloud',
] as const

export function getCourse(id: string) {
  return COURSES.find((c) => c.id === id)
}

export function courseLessons(c: Course): Lesson[] {
  return c.modules.flatMap((m) => m.lessons)
}

/* ------------------------------------------------------------
   Daily challenges (proposed enhancement — clearly labelled)
   ------------------------------------------------------------ */
export type Challenge = {
  id: string
  title: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  topic: string
  minutes: number
  statement: string
  starter: string
  solution: string
  explanation: string
  xp: number
  kind: 'code' | 'quiz'
  options?: string[]
  answerIndex?: number
}

export const CHALLENGES: Challenge[] = [
  {
    id: 'c1',
    title: 'Two Sum',
    difficulty: 'Easy',
    topic: 'Arrays',
    minutes: 15,
    xp: 80,
    kind: 'code',
    statement:
      'Given an array of integers `nums` and an integer `target`, return the indices of the two numbers that add up to `target`. Assume exactly one solution exists and you may not use the same element twice.',
    starter: `def two_sum(nums, target):\n    # return two indices\n    pass`,
    solution: `def two_sum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        if target - n in seen:\n            return [seen[target - n], i]\n        seen[n] = i\n    return []`,
    explanation:
      'A single pass hash map turns the O(n²) double loop into O(n). For each value, we ask whether its complement has already been seen.',
  },
  {
    id: 'c2',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    topic: 'Stacks',
    minutes: 12,
    xp: 80,
    kind: 'code',
    statement:
      'Given a string containing only the characters `()[]{}`, determine if the brackets are balanced and correctly ordered.',
    starter: `def is_valid(s):\n    # return True or False\n    pass`,
    solution: `def is_valid(s):\n    stack = []\n    pairs = {')': '(', ']': '[', '}': '{'}\n    for ch in s:\n        if ch in '([{':\n            stack.append(ch)\n        elif not stack or stack.pop() != pairs[ch]:\n            return False\n    return not stack`,
    explanation:
      'A stack is the natural structure for nested, last-opened-first-closed problems. Any mismatch or leftovers mean the string is invalid.',
  },
  {
    id: 'c3',
    title: 'Which SQL clause filters groups?',
    difficulty: 'Medium',
    topic: 'SQL',
    minutes: 8,
    xp: 60,
    kind: 'quiz',
    statement: 'After grouping rows with GROUP BY, which clause filters the resulting groups?',
    options: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'],
    answerIndex: 1,
    starter: '',
    solution: '',
    explanation:
      'WHERE filters rows before grouping. HAVING filters aggregates after grouping, which is why it can reference COUNT, SUM and AVG.',
  },
  {
    id: 'c4',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    topic: 'Sliding Window',
    minutes: 25,
    xp: 120,
    kind: 'code',
    statement:
      'Given a string `s`, find the length of the longest substring that contains no repeated characters.',
    starter: `def length_of_longest(s):\n    pass`,
    solution: `def length_of_longest(s):\n    seen = {}\n    left = best = 0\n    for right, ch in enumerate(s):\n        if ch in seen and seen[ch] >= left:\n            left = seen[ch] + 1\n        seen[ch] = right\n        best = max(best, right - left + 1)\n    return best`,
    explanation:
      'A sliding window with a last-seen index map keeps the window valid in linear time, moving the left edge only as far as required.',
  },
  {
    id: 'c5',
    title: 'Explain gradient descent',
    difficulty: 'Hard',
    topic: 'Machine Learning',
    minutes: 20,
    xp: 140,
    kind: 'quiz',
    statement:
      'You notice training loss decreasing while validation loss rises. What is the most likely cause?',
    options: [
      'Learning rate too small',
      'Overfitting to the training set',
      'Not enough epochs',
      'Incorrect loss function',
    ],
    answerIndex: 1,
    starter: '',
    solution: '',
    explanation:
      'Diverging train and validation curves are the classic overfitting signature. Remedies include regularisation, more data, or early stopping.',
  },
]

/* ------------------------------------------------------------
   Tech League (Fireblaze hackathon format)
   Real format, sample schedule data clearly labelled.
   ------------------------------------------------------------ */
export type Hackathon = {
  id: string
  name: string
  season: string
  theme: string
  status: 'upcoming' | 'active' | 'past'
  format: string
  duration: string
  teamSize: string
  prize: string
  problem: string
  rules: string[]
  judges: string[]
  timeline: { label: string; date: string }[]
  teams: number
  location: string
}

export const HACKATHONS: Hackathon[] = [
  {
    id: 'ftl-6',
    name: 'Fireblaze Tech League',
    season: 'Season 6',
    theme: 'AI for Public Health Logistics',
    status: 'upcoming',
    format: 'Build week + judged demo day',
    duration: '21 days build · 8.5 hr finals',
    teamSize: '2–4 students',
    prize: 'Mentorship · Internship track · Certificates',
    problem:
      'Design an AI system that predicts and rebalances medicine stock across a district clinic network using erratic supply and rainfall data. Working prototype, honest evaluation, clear constraints.',
    rules: [
      'Teams of 2 to 4, all members must attend the demo day',
      'One submission per team, original work only',
      'Public datasets or clearly-licensed data only',
      '15-minute demo followed by 10 minutes of judging',
    ],
    judges: ['Fireblaze faculty panel', 'Invited industry professionals'],
    timeline: [
      { label: 'Registrations open', date: 'Sample · 12 Nov 2026' },
      { label: 'Problem statement released', date: 'Sample · 20 Nov 2026' },
      { label: 'Build week begins', date: 'Sample · 22 Nov 2026' },
      { label: 'Submission deadline', date: 'Sample · 10 Dec 2026' },
      { label: 'Demo day', date: 'Sample · 13 Dec 2026' },
    ],
    teams: 0,
    location: 'Fireblaze Nagpur centres · Hybrid',
  },
  {
    id: 'ftl-5',
    name: 'Fireblaze Tech League',
    season: 'Season 5',
    theme: 'AI-Powered Cold Chain',
    status: 'past',
    format: 'Build week + judged demo day',
    duration: '21 days build · 8.5 hr finals',
    teamSize: '2–4 students',
    prize: 'Certificates · Faculty mentorship',
    problem:
      'Minimise spoilage across a cold-chain route: predict temperature excursions and route interventions before product is lost.',
    rules: ['Teams of 2 to 4', 'One submission per team', 'Demo day attendance required'],
    judges: ['Fireblaze faculty panel', 'Invited industry professionals'],
    timeline: [
      { label: 'Build week', date: '4 Oct 2026' },
      { label: 'Demo day', date: '25 Oct 2026' },
    ],
    teams: 14,
    location: 'Fireblaze Nandanvan centre, Nagpur',
  },
  {
    id: 'ftl-4',
    name: 'Fireblaze Tech League',
    season: 'Season 4',
    theme: 'ICU Intelligence',
    status: 'past',
    format: 'Build week + judged demo day',
    duration: '21 days build',
    teamSize: '2–4 students',
    prize: 'Certificates · Faculty mentorship',
    problem: 'Surface early deterioration signals from ICU vitals streams for clinician review.',
    rules: ['Teams of 2 to 4', 'Ethical use of data only'],
    judges: ['Fireblaze faculty panel'],
    timeline: [{ label: 'Demo day', date: 'Sample · Sep 2026' }],
    teams: 12,
    location: 'Fireblaze Nagpur centres',
  },
  {
    id: 'ftl-3',
    name: 'Fireblaze Tech League',
    season: 'Season 3',
    theme: 'Mining Pit-to-Dispatch Logistics',
    status: 'past',
    format: 'Build week + judged demo day',
    duration: '21 days build',
    teamSize: '2–4 students',
    prize: 'Certificates',
    problem: 'Optimise truck allocation between pit and dispatch to cut idle time.',
    rules: ['Teams of 2 to 4'],
    judges: ['Fireblaze faculty panel'],
    timeline: [{ label: 'Demo day', date: 'Sample · Aug 2026' }],
    teams: 11,
    location: 'Fireblaze Nandanvan centre, Nagpur',
  },
]

export function getHackathon(id: string) {
  return HACKATHONS.find((h) => h.id === id)
}

/* ------------------------------------------------------------
   Community — sample editorial feed
   ------------------------------------------------------------ */
export type Post = {
  id: string
  author: string
  handle: string
  college: string
  time: string
  tag: string
  title: string
  body: string
  likes: number
  comments: number
  avatarSeed: string
}

export const POSTS: Post[] = [
  {
    id: 'p1',
    author: 'Ishita Rane',
    handle: 'ishita.codes',
    college: 'Fireblaze AI School · Nagpur',
    time: '2h',
    tag: 'Project Showcase',
    title: 'I turned my cold-chain capstone into a maps dashboard',
    body: 'The Tech League brief on temperature excursions pushed me to learn folium and a bit of time-series. Sharing the write-up and the repo — critiques welcome, especially on the evaluation section.',
    likes: 128,
    comments: 24,
    avatarSeed: 'ishita',
  },
  {
    id: 'p2',
    author: 'Rohan Deshmukh',
    handle: 'rohan.ml',
    college: 'CampusX Ambassador · Pune',
    time: '5h',
    tag: 'Discussion',
    title: 'RAG vs fine-tuning for a college FAQ bot — what actually worked',
    body: 'We benchmarked both for 200 questions. Short version: RAG won on freshness and cost, fine-tuning won on tone. Long version in the comments with the confusion matrix.',
    likes: 96,
    comments: 41,
    avatarSeed: 'rohan',
  },
  {
    id: 'p3',
    author: 'Sneha Kulkarni',
    handle: 'sneha.builds',
    college: 'Fireblaze AI School · Nagpur',
    time: '1d',
    tag: 'Learning Log',
    title: 'Day 40 of the full stack track — shipping is harder than building',
    body: 'Deployed my first MERN app with a vector search feature. The bug that cost me a weekend was an index that never got created. Lesson learned: always check your indexes.',
    likes: 74,
    comments: 18,
    avatarSeed: 'sneha',
  },
  {
    id: 'p4',
    author: 'Arjun Nair',
    handle: 'arjun.data',
    college: 'CampusX Ambassador · Kochi',
    time: '2d',
    tag: 'Event',
    title: 'Hosted a 60-person prompt-to-pixel challenge on campus',
    body: 'Used the ambassador playbook almost exactly. Tips for first-timers: book the lab two weeks early and bring a backup hotspot. Photos in the thread.',
    likes: 152,
    comments: 33,
    avatarSeed: 'arjun',
  },
]

export const COMMUNITY_GROUPS = [
  { id: 'g1', name: 'Artificial Intelligence', members: 2400, topic: 'Models, papers, applied AI' },
  { id: 'g2', name: 'Full Stack Builders', members: 3100, topic: 'React, APIs, shipping' },
  { id: 'g3', name: 'Data & Analytics', members: 1800, topic: 'SQL, BI, dashboards' },
  { id: 'g4', name: 'CampusX Ambassadors', members: 640, topic: 'Campus events & growth' },
  { id: 'g5', name: 'Interview Prep', members: 2200, topic: 'DSA, mock interviews' },
]

/* ------------------------------------------------------------
   Skill Universe
   ------------------------------------------------------------ */
export type SkillNode = {
  id: string
  name: string
  domain: string
  level: 'Foundation' | 'Intermediate' | 'Advanced'
  x: number
  y: number
  z: number
  requires: string[]
}

export const SKILL_NODES: SkillNode[] = [
  { id: 'python', name: 'Python', domain: 'Languages', level: 'Foundation', x: 0, y: 0, z: 3.2, requires: [] },
  { id: 'sql', name: 'SQL', domain: 'Data', level: 'Foundation', x: 3, y: 1.4, z: 1.4, requires: [] },
  { id: 'stats', name: 'Statistics', domain: 'Data', level: 'Foundation', x: -3.1, y: 1.1, z: 1.2, requires: ['python'] },
  { id: 'pandas', name: 'Pandas', domain: 'Data', level: 'Intermediate', x: -1.9, y: -2.4, z: 1.8, requires: ['python'] },
  { id: 'ml', name: 'Machine Learning', domain: 'AI', level: 'Advanced', x: 2.1, y: -2.6, z: 2, requires: ['stats', 'pandas'] },
  { id: 'dl', name: 'Deep Learning', domain: 'AI', level: 'Advanced', x: 3.4, y: -0.4, z: -1.4, requires: ['ml'] },
  { id: 'genai', name: 'Generative AI', domain: 'AI', level: 'Advanced', x: 0.4, y: 3.3, z: -1.6, requires: ['ml'] },
  { id: 'react', name: 'React', domain: 'Full Stack', level: 'Intermediate', x: -3.3, y: -1.6, z: -1.2, requires: [] },
  { id: 'node', name: 'Node.js', domain: 'Full Stack', level: 'Intermediate', x: -1.2, y: 3.1, z: 2.2, requires: ['react'] },
  { id: 'docker', name: 'Docker', domain: 'Cloud', level: 'Intermediate', x: 1.4, y: 1.8, z: -3, requires: [] },
  { id: 'cloud', name: 'Cloud', domain: 'Cloud', level: 'Intermediate', x: -2.2, y: -3, z: -2, requires: ['docker'] },
  { id: 'powerbi', name: 'Power BI', domain: 'Data', level: 'Intermediate', x: 2.6, y: 2.4, z: 3, requires: ['sql'] },
]

export const SKILL_DOMAINS = ['AI', 'Data', 'Full Stack', 'Cloud', 'Languages'] as const

/* ------------------------------------------------------------
   Ecosystem — verified Fireblaze products & services
   ------------------------------------------------------------ */
export type Product = {
  id: string
  name: string
  kind: 'Product' | 'School' | 'Service'
  blurb: string
  tags: string[]
  href: string
  tone: string
}

export const ECOSYSTEM: Product[] = [
  {
    id: 'tech',
    name: 'Fireblaze Technologies',
    kind: 'Product',
    blurb:
      'AI-powered digital infrastructure since 2017 — building, automating and scaling enterprises with AI, enterprise software and data.',
    tags: ['AI', 'Digital infrastructure'],
    href: 'https://fireblaze.in/',
    tone: '#FF8128',
  },
  {
    id: 'shiksha',
    name: 'Shiksha Saarathi',
    kind: 'Product',
    blurb:
      'An academic management platform connecting institutions, teachers, students and parents through one intelligent system.',
    tags: ['Learning', 'Academic management'],
    href: 'https://fireblaze.in/products/shiksha-saarathi/',
    tone: '#FFB16B',
  },
  {
    id: 'udyog',
    name: 'Mera Udyog',
    kind: 'Product',
    blurb:
      'An all-in-one business management platform consolidating CRM, payroll, employee management and collaboration.',
    tags: ['CRM', 'Payroll', 'Operations'],
    href: 'https://fireblaze.in/products/mera-udyog/',
    tone: '#E85D16',
  },
  {
    id: 'school',
    name: 'Fireblaze AI School',
    kind: 'School',
    blurb:
      "Nagpur's AI and technology training institute delivering industry-focused programs in Data Science, Machine Learning, Full Stack Development and Cloud Computing.",
    tags: ['Artificial Intelligence', 'Training', 'Future tech'],
    href: 'https://fireblazeaischool.in/',
    tone: '#FF8128',
  },
  {
    id: 'custom',
    name: 'Custom Software Development',
    kind: 'Service',
    blurb: 'Bespoke software engineered around your real workflow instead of a generic feature list.',
    tags: ['Engineering'],
    href: 'https://fireblaze.in/services/custom-software-development/',
    tone: '#FFB16B',
  },
  {
    id: 'hrms',
    name: 'HRMS Solutions',
    kind: 'Service',
    blurb: 'Removes manual HR processes, reduces compliance risk and improves employee experience.',
    tags: ['HR', 'Compliance'],
    href: 'https://fireblaze.in/services/hrms-solutions/',
    tone: '#E85D16',
  },
  {
    id: 'crm',
    name: 'CRM Solutions',
    kind: 'Service',
    blurb: 'Prevents revenue loss from weak lead management and fragmented customer data.',
    tags: ['Sales', 'Data'],
    href: 'https://fireblaze.in/services/crm-solutions/',
    tone: '#FF8128',
  },
  {
    id: 'web',
    name: 'Web Development',
    kind: 'Service',
    blurb: 'Replaces slow, outdated web presence with a professional, high-converting digital platform.',
    tags: ['Web'],
    href: 'https://fireblaze.in/services/web-development/',
    tone: '#FFB16B',
  },
  {
    id: 'aisol',
    name: 'AI Solutions',
    kind: 'Service',
    blurb:
      'From AI strategy and consulting to generative and agentic AI, chatbots, LLM integration and RAG systems built into production.',
    tags: ['Generative AI', 'RAG', 'Agents'],
    href: 'https://fireblaze.in/services/ai-solutions/',
    tone: '#FF8128',
  },
  {
    id: 'data',
    name: 'Data & Analytics',
    kind: 'Service',
    blurb:
      'Analytics, interactive dashboards, ETL pipelines and business intelligence that turn existing data into decisions.',
    tags: ['Analytics', 'BI'],
    href: 'https://fireblaze.in/services/data-analytics/',
    tone: '#E85D16',
  },
]

/* ------------------------------------------------------------
   CampusX — ambassador tasks & sample campus data
   ------------------------------------------------------------ */
export const AMBASSADOR_TASKS = [
  { id: 't1', title: 'Host an AI awareness session', points: 300, window: 'This month', status: 'open' as const },
  { id: 't2', title: 'Share 3 self-paced course referrals', points: 120, window: 'Ongoing', status: 'open' as const },
  { id: 't3', title: 'Submit a campus event proposal', points: 250, window: 'This month', status: 'open' as const },
  { id: 't4', title: 'Post a campus activity update', points: 80, window: 'Weekly', status: 'done' as const },
]

export const SAMPLE_CAMPUSES = [
  { id: 'c1', city: 'Nagpur', college: 'Fireblaze Nandanvan Centre', level: 'Hub' },
  { id: 'c2', city: 'Pune', college: 'Sample Campus · Pune', level: 'Active' },
  { id: 'c3', city: 'Kochi', college: 'Sample Campus · Kochi', level: 'Active' },
  { id: 'c4', city: 'Patna', college: 'Amity University, Patna', level: 'Growing' },
  { id: 'c5', city: 'Indore', college: 'Sample Campus · Indore', level: 'Growing' },
  { id: 'c6', city: 'Guwahati', college: 'Sample Campus · Guwahati', level: 'Emerging' },
]

export const EVENT_TYPES = [
  'Technical workshop',
  'AI seminar',
  'Hackathon',
  'Coding competition',
  'Prompt-to-Pixel competition',
  'Treasure hunt',
  'College networking event',
]

/* ------------------------------------------------------------
   College leaderboard — clearly-labelled sample standings.
   Never presented as an official Fireblaze ranking.
   ------------------------------------------------------------ */
export type Standing = { rank: number; name: string; college: string; xp: number }

export const LEADERBOARD: Standing[] = [
  { rank: 1, name: 'Ishita Rane', college: 'Fireblaze · Nagpur', xp: 8420 },
  { rank: 2, name: 'Rohan Deshmukh', college: 'Sample · Pune', xp: 7910 },
  { rank: 3, name: 'Sneha Kulkarni', college: 'Fireblaze · Nagpur', xp: 7330 },
  { rank: 4, name: 'Arjun Nair', college: 'Sample · Kochi', xp: 6980 },
]

/* ------------------------------------------------------------
   Achievements — proposed reward ladder
   ------------------------------------------------------------ */
export type Achievement = {
  id: string
  title: string
  level: string
  tone: string
  material: string
  detail: string
  xp: number
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'ach-spark', title: 'First Ignition', level: 'Spark', tone: '#C08A5A', material: 'Bronze', detail: 'Completed your first lesson.', xp: 100 },
  { id: 'ach-ember', title: 'Consistency Ember', level: 'Ember', tone: '#D7D2CC', material: 'Brushed metal', detail: 'Held a 7-day learning streak.', xp: 300 },
  { id: 'ach-flame', title: 'Challenge Flame', level: 'Flame', tone: '#FF8128', material: 'Orange crystal', detail: 'Solved 10 daily challenges.', xp: 500 },
  { id: 'ach-blaze', title: 'Builder Blaze', level: 'Blaze', tone: '#FFB16B', material: 'Liquid gold', detail: 'Shipped a capstone project.', xp: 800 },
  { id: 'ach-inferno', title: 'Arena Inferno', level: 'Inferno', tone: '#B9C2CC', material: 'Polished titanium', detail: 'Reached a Tech League demo day.', xp: 1200 },
  { id: 'ach-elite', title: 'Fireblaze Elite', level: 'Fireblaze Elite', tone: '#101010', material: 'Illuminated obsidian', detail: 'Mastered a full learning path.', xp: 2000 },
]

/* ------------------------------------------------------------
   Career roadmap (Learn → Practice → Build → Showcase → Apply)
   ------------------------------------------------------------ */
export const CAREER_STAGES = [
  { id: 'learn', title: 'Learn', blurb: 'Structured programs and self-paced courses built around projects, not slides.', actions: ['Pick a path', 'Set a weekly cadence'] },
  { id: 'practice', title: 'Practice', blurb: 'Daily challenges and quizzes turn concepts into reflexes.', actions: ['Solve daily', 'Track accuracy'] },
  { id: 'build', title: 'Build', blurb: 'Capstones and Tech League briefs produce work you can actually show.', actions: ['Ship a capstone', 'Join a huddle'] },
  { id: 'showcase', title: 'Showcase', blurb: 'Portfolio, community and campus events put your work in front of people.', actions: ['Publish a case study', 'Post a showcase'] },
  { id: 'apply', title: 'Apply', blurb: 'Interview prep, resume resources and portfolio-first hiring conversations.', actions: ['Prep interviews', 'Reach out'] },
]

export const CAREER_RESOURCES = [
  { id: 'r1', title: 'Resume that survives a 20-second scan', kind: 'Guide', minutes: 8 },
  { id: 'r2', title: 'Interview loop: DSA to system design', kind: 'Track', minutes: 45 },
  { id: 'r3', title: 'Portfolio case study template', kind: 'Template', minutes: 12 },
  { id: 'r4', title: 'Skill roadmap: Data Science', kind: 'Roadmap', minutes: 6 },
  { id: 'r5', title: 'Skill roadmap: Full Stack + AI', kind: 'Roadmap', minutes: 6 },
]

/* ------------------------------------------------------------
   Verified company statistics (from public Fireblaze pages)
   ------------------------------------------------------------ */
export const COMPANY_STATS = [
  { label: 'Learners trained', value: '20,000+' },
  { label: 'Training since', value: '2017' },
  { label: 'Nagpur centres', value: '3' },
  { label: 'NASSCOM', value: 'Partner institute' },
  { label: 'Professionals upskilled', value: '350+' },
  { label: 'College partners', value: '5' },
]
