window.PREPHIRE_DATA = window.PREPHIRE_DATA || {};

window.PREPHIRE_DATA.prep = {
  aptitude: {
    id: "aptitude",
    title: "Aptitude",
    subtitle: "Quantitative, Logical Reasoning & Verbal Ability",
    topics: [
      {
        id: "apt-quant",
        title: "Quantitative Aptitude Core",
        readTime: "8 min read",
        notesHtml: `
          <h3>1. Percentages & Successive Change</h3>
          <p>Percentages form the backbone of Profit &amp; Loss, SI/CI, and Data Interpretation.</p>
          <div class="formula-box">
            <strong>Key Shortcuts:</strong><br/>
            • Successive % change of <code>a%</code> and <code>b%</code>: <code>a + b + (ab)/100</code><br/>
            • If A is <code>x%</code> more than B, then B is <code>[x / (100 + x)] × 100%</code> less than A.<br/>
            • Fraction equivalents: 1/6 = 16.67%, 1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/12 = 8.33%.
          </div>
          <h3>2. Time, Speed &amp; Distance</h3>
          <ul>
            <li><strong>Average Speed</strong> for equal distances at speeds <em>x</em> and <em>y</em>: <code>2xy / (x + y)</code> (harmonic mean, never arithmetic!).</li>
            <li><strong>Relative Speed:</strong> Same direction = <code>|v1 - v2|</code>; Opposite direction = <code>v1 + v2</code>.</li>
            <li><strong>Trains:</strong> Time to cross a pole = <code>L / v</code>; Time to cross a platform of length <em>P</em> = <code>(L + P) / v</code>. Convert km/h to m/s by multiplying by <code>5/18</code>.</li>
          </ul>
          <h3>3. Time &amp; Work (LCM Efficiency Method)</h3>
          <p>Assume Total Work = <code>LCM</code> of individual days. Efficiency = <code>Total Work / Days</code>. If A finishes in 12 days and B in 15 days, Total Work = 60 units → A = 5 units/day, B = 4 units/day → Together = 60/9 = 6.67 days.</p>
          <h3>4. Probability &amp; P&amp;C</h3>
          <ul>
            <li><code>nPr = n! / (n - r)!</code> (order matters — arrangements)</li>
            <li><code>nCr = n! / [r!(n - r)!]</code> (order doesn't matter — selections)</li>
            <li>Circular permutations of <em>n</em> distinct items: <code>(n - 1)!</code></li>
            <li>Always compute <code>1 - P(complement)</code> when asked for "at least one".</li>
          </ul>
        `,
        problems: [
          {
            id: "apt-q1",
            question: "A price of an item is increased by 20% and then decreased by 20%. What is the net percentage change?",
            options: ["0% (No change)", "4% increase", "4% decrease", "2% decrease"],
            answer: 2,
            explanation: "Using successive change formula: +20 + (-20) + (20 × -20)/100 = -4%. Hence a 4% decrease."
          },
          {
            id: "apt-q2",
            question: "A train 150 m long running at 54 km/h crosses a platform in 20 seconds. What is the length of the platform?",
            options: ["120 m", "150 m", "180 m", "200 m"],
            answer: 1,
            explanation: "Speed = 54 × (5/18) = 15 m/s. Distance covered in 20s = 15 × 20 = 300 m. Platform length = 300 - 150 = 150 m."
          },
          {
            id: "apt-q3",
            question: "A and B can complete a task in 12 days and 18 days respectively. They work together for 4 days, then A leaves. How many more days will B take to finish the remaining work?",
            options: ["6 days", "8 days", "10 days", "12 days"],
            answer: 1,
            explanation: "Total work = LCM(12, 18) = 36 units. A = 3 u/day, B = 2 u/day. In 4 days together: 4 × (3+2) = 20 units. Remaining = 16 units. B alone takes 16 / 2 = 8 days."
          },
          {
            id: "apt-q4",
            question: "Two fair dice are thrown simultaneously. What is the probability that the sum of the numbers is at least 10?",
            options: ["1/6", "1/9", "5/36", "7/36"],
            answer: 0,
            explanation: "Favorable outcomes for sum >= 10: (4,6),(5,5),(6,4) [sum 10]; (5,6),(6,5) [sum 11]; (6,6) [sum 12]. Total = 6 out of 36 = 1/6."
          }
        ]
      },
      {
        id: "apt-logic",
        title: "Logical Reasoning & Puzzles",
        readTime: "6 min read",
        notesHtml: `
          <h3>1. Syllogisms (Venn Diagram Rule)</h3>
          <p>Always draw the <strong>minimal overlapping</strong> Venn diagram first. A conclusion follows <em>definitely</em> only if it holds true in EVERY valid diagram; a "possibility" holds if it works in at least ONE valid diagram.</p>
          <h3>2. Seating Arrangement Strategy</h3>
          <ul>
            <li>Start with <strong>absolute anchors</strong> (e.g., "A sits 3rd to the left of B, who faces North").</li>
            <li>For circular tables facing center: <strong>Left = Clockwise</strong>, <strong>Right = Counter-clockwise</strong>.</li>
            <li>Maintain 2 parallel cases rather than erasing mid-way when a split condition appears.</li>
          </ul>
          <h3>3. Number &amp; Letter Series Checklist</h3>
          <ol>
            <li>Check 1st &amp; 2nd level differences.</li>
            <li>Check alternating sub-series (odd/even positions).</li>
            <li>Check squares/cubes ± constant (<code>n² ± 1</code>, <code>n³ - n</code>).</li>
            <li>Check multiplicative + offset (<code>×2 + 1</code>, <code>×3 - 2</code>).</li>
          </ol>
        `,
        problems: [
          {
            id: "apt-l1",
            question: "Statements: All coders are thinkers. Some thinkers are leaders. Conclusions: (I) Some coders are leaders. (II) Some leaders are thinkers.",
            options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither follows"],
            answer: 1,
            explanation: "From 'Some thinkers are leaders', 'Some leaders are thinkers' (II) definitely follows. Coders and leaders need not overlap, so (I) does not definitely follow."
          },
          {
            id: "apt-l2",
            question: "Find the next number in the series: 3, 7, 16, 35, 74, ?",
            options: ["149", "151", "153", "155"],
            answer: 2,
            explanation: "Pattern is ×2 + 1, ×2 + 2, ×2 + 3, ×2 + 4, ×2 + 5. Next = 74 × 2 + 5 = 153."
          },
          {
            id: "apt-l3",
            question: "Pointing to a photograph, Rohan said, 'He is the son of the only daughter of my father's mother.' How is the person in the photo related to Rohan (assuming Rohan's father has no sisters)? Wait: if Rohan's father HAS one sister, who is the person?",
            options: ["Rohan's Brother", "Rohan's Cousin", "Rohan's Uncle", "Rohan's Nephew"],
            answer: 1,
            explanation: "Father's mother = Grandmother. Her only daughter = Rohan's Aunt (father's sister). Her son = Rohan's Cousin."
          }
        ]
      },
      {
        id: "apt-verbal",
        title: "Verbal Ability & Grammar",
        readTime: "5 min read",
        notesHtml: `
          <h3>1. Subject-Verb Agreement Traps</h3>
          <ul>
            <li><code>Each / Everyone / Neither / Either</code> always take a <strong>singular verb</strong> (e.g., "Each of the candidates <em>has</em> arrived").</li>
            <li><code>A number of</code> → Plural verb; <code>The number of</code> → Singular verb.</li>
            <li>With <code>Neither A nor B</code> / <code>Not only A but also B</code>, the verb agrees with the <strong>nearest subject (B)</strong>.</li>
          </ul>
          <h3>2. Para-Jumbles &amp; Reading Comprehension</h3>
          <p>Spot <strong>mandatory pairs</strong> using pronoun antecedents (<em>This, They, Such</em>), acronym expansion (first mention full name, next acronym), and chronological/cause-effect connectors (<em>However, Consequently</em>).</p>
        `,
        problems: [
          {
            id: "apt-v1",
            question: "Choose the grammatically correct sentence:",
            options: [
              "Neither the manager nor the developers was informed.",
              "Neither the manager nor the developers were informed.",
              "Neither the manager or the developers were informed.",
              "Neither the manager nor the developers has been informed."
            ],
            answer: 1,
            explanation: "With 'Neither...nor', the verb agrees with the nearer subject ('developers', plural) → 'were informed'."
          },
          {
            id: "apt-v2",
            question: "Select the word closest in meaning to 'MITIGATE':",
            options: ["Aggravate", "Alleviate", "Fabricate", "Instigate"],
            answer: 1,
            explanation: "'Mitigate' means to make less severe or painful, which matches 'Alleviate'."
          }
        ]
      }
    ]
  },

  dsa: {
    id: "dsa",
    title: "DSA Concepts",
    subtitle: "Patterns, Complexity Analysis & Dry-Run Quizzes",
    topics: [
      {
        id: "dsa-patterns",
        title: "Core Patterns & Time Complexity",
        readTime: "7 min read",
        notesHtml: `
          <h3>1. Constraint-to-Complexity Cheatsheet (10⁸ ops/sec rule)</h3>
          <div class="formula-box">
            • <code>N ≤ 12</code> → O(N!) Backtracking / Permutations<br/>
            • <code>N ≤ 20</code> → O(2^N) Subset Bitmask / Recursion<br/>
            • <code>N ≤ 500</code> → O(N³) Floyd-Warshall / Interval DP<br/>
            • <code>N ≤ 5,000</code> → O(N²) Nested Loops / 2D DP<br/>
            • <code>N ≤ 10⁵</code> → O(N log N) Sorting / Binary Search / Heap / Segment Tree<br/>
            • <code>N ≥ 10⁶</code> → O(N) Two Pointers / Hashing / Sliding Window or O(log N)
          </div>
          <h3>2. Pattern Trigger Signals</h3>
          <ul>
            <li><strong>Sorted array / Monotonic predicate:</strong> Binary Search (or Binary Search on Answer).</li>
            <li><strong>Contiguous subarray / substring with condition:</strong> Sliding Window or Prefix Sum + HashMap.</li>
            <li><strong>Next Greater / Smaller Element:</strong> Monotonic Stack.</li>
            <li><strong>Top-K / K-th largest / Merge K lists:</strong> Min/Max Heap (Priority Queue).</li>
            <li><strong>Shortest path in unweighted graph:</strong> BFS; weighted non-negative → Dijkstra.</li>
          </ul>
        `,
        problems: [
          {
            id: "dsa-p1",
            question: "What is the time complexity of building a binary heap from an unsorted array of N elements using bottom-up heapify?",
            options: ["O(N log N)", "O(N)", "O(log N)", "O(N²)"],
            answer: 1,
            explanation: "Bottom-up heapify takes O(N) time because most nodes are near the bottom and sift down very few levels (sum of h/2^(h+1) converges to 1)."
          },
          {
            id: "dsa-p2",
            question: "Which data structure gives O(1) average lookup AND O(1) delete/insert while maintaining access order for an LRU Cache?",
            options: ["Min Heap + Array", "HashMap + Doubly Linked List", "Balanced BST + Queue", "Trie + Stack"],
            answer: 1,
            explanation: "HashMap maps key → node in O(1), while Doubly Linked List moves/evicts nodes at head/tail in O(1)."
          },
          {
            id: "dsa-p3",
            question: "Which algorithm finds shortest paths from a single source when edge weights can be negative (without negative cycles)?",
            options: ["Dijkstra's Algorithm", "Prim's Algorithm", "Bellman-Ford Algorithm", "Kahn's Algorithm"],
            answer: 2,
            explanation: "Dijkstra fails on negative edge weights. Bellman-Ford relaxes all edges V-1 times and handles negative weights (and detects negative cycles)."
          }
        ]
      },
      {
        id: "dsa-trees-graphs",
        title: "Trees, Graphs & DP Revision",
        readTime: "6 min read",
        notesHtml: `
          <h3>1. Tree Traversals & Properties</h3>
          <ul>
            <li><strong>Inorder of a BST</strong> always yields elements in sorted ascending order.</li>
            <li><strong>Diameter / Max Path Sum:</strong> Return single-branch height/gain to parent, update global max using <code>left + right + node</code>.</li>
            <li><strong>LCA in Binary Tree:</strong> Postorder DFS — if both left and right return non-null, current node is LCA.</li>
          </ul>
          <h3>2. Graph Essentials</h3>
          <pre class="code-block">// Kahn's Topological Sort (DAG Cycle Detection)
1. Compute indegree[v] for all vertices
2. Push all v with indegree[v] == 0 into queue
3. Pop u, append to topo, decrement indegree[nei]
4. If topo.size() != V -> graph has a cycle!</pre>
          <h3>3. Dynamic Programming Checklist</h3>
          <p>Define <code>dp[state]</code> clearly in plain English, write base cases, write recurrence transition, check iteration order (bottom-up) vs memoization, and verify space optimization (1D rolling array).</p>
        `,
        problems: [
          {
            id: "dsa-tg1",
            question: "In a directed graph, if Kahn's BFS topological sort processes fewer than V vertices, what does it prove?",
            options: [
              "The graph is disconnected",
              "The graph contains at least one cycle",
              "The graph is a tree",
              "All edges have negative weights"
            ],
            answer: 1,
            explanation: "Vertices inside or reachable only from a directed cycle never reach in-degree 0, so fewer than V vertices get processed."
          },
          {
            id: "dsa-tg2",
            question: "What is the space-optimized space complexity of standard 0/1 Knapsack with N items and capacity W?",
            options: ["O(N × W)", "O(N)", "O(W)", "O(1)"],
            answer: 2,
            explanation: "Using a single 1D array of size W+1 iterated backwards (from W down to weight[i]), space reduces from O(N×W) to O(W)."
          }
        ]
      }
    ]
  },

  technical: {
    id: "technical",
    title: "Technical (CS Core)",
    subtitle: "Operating Systems, DBMS & SQL, Networks & OOPs",
    topics: [
      {
        id: "tech-os",
        title: "Operating Systems",
        readTime: "7 min read",
        notesHtml: `
          <h3>1. Process vs Thread</h3>
          <p>A <strong>process</strong> has an isolated virtual address space (code, data, heap, open files). <strong>Threads</strong> within the same process share code, heap, and open files, while each thread keeps its own <strong>stack, registers, and program counter</strong>.</p>
          <h3>2. Deadlock — 4 Coffman Conditions (All 4 must hold simultaneously)</h3>
          <ol>
            <li><strong>Mutual Exclusion</strong> (non-shareable resource)</li>
            <li><strong>Hold and Wait</strong> (holding one, waiting for another)</li>
            <li><strong>No Preemption</strong></li>
            <li><strong>Circular Wait</strong> (can be prevented via strict resource ordering)</li>
          </ol>
          <h3>3. Virtual Memory &amp; Paging</h3>
          <ul>
            <li><strong>TLB (Translation Lookaside Buffer):</strong> Hardware cache for page table entries.</li>
            <li><strong>Page Fault:</strong> Occurs when requested page is not in RAM; OS loads it from disk (swap).</li>
            <li><strong>Thrashing:</strong> System spends more time swapping pages than executing instructions due to insufficient frames.</li>
          </ul>
        `,
        problems: [
          {
            id: "tech-os1",
            question: "Which memory region is NOT shared among threads of the same process?",
            options: ["Heap", "Global/Static Data", "Thread Stack & Registers", "Open File Descriptors"],
            answer: 2,
            explanation: "Threads share heap, code, global variables, and file descriptors, but each thread has its own stack, registers, and program counter."
          },
          {
            id: "tech-os2",
            question: "Imposing a strict global numbering on locks and requiring threads to acquire them in ascending order prevents which Coffman condition?",
            options: ["Mutual Exclusion", "Circular Wait", "Hold and Wait", "No Preemption"],
            answer: 1,
            explanation: "Lock ordering makes a cycle in the resource-allocation wait graph impossible, breaking Circular Wait."
          }
        ]
      },
      {
        id: "tech-dbms",
        title: "DBMS, Normalization & SQL",
        readTime: "7 min read",
        notesHtml: `
          <h3>1. ACID Properties</h3>
          <ul>
            <li><strong>Atomicity:</strong> All or nothing (Undo/Redo logs).</li>
            <li><strong>Consistency:</strong> Valid state to valid state preserving constraints.</li>
            <li><strong>Isolation:</strong> Concurrent transactions appear serialized (MVCC / Locks).</li>
            <li><strong>Durability:</strong> Committed writes survive crashes (Write-Ahead Logging).</li>
          </ul>
          <h3>2. Normal Forms Quick Recall</h3>
          <div class="formula-box">
            • <strong>1NF:</strong> Atomic values, no repeating groups.<br/>
            • <strong>2NF:</strong> 1NF + No partial dependency (non-prime attribute depending on part of a composite key).<br/>
            • <strong>3NF:</strong> 2NF + No transitive dependency (non-prime → non-prime).<br/>
            • <strong>BCNF:</strong> For every functional dependency X → Y, X is a superkey.
          </div>
          <h3>3. High-Frequency SQL Pattern: 2nd Highest Salary</h3>
          <pre class="code-block">SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary &lt; (SELECT MAX(salary) FROM employees);</pre>
        `,
        problems: [
          {
            id: "tech-db1",
            question: "Which SQL clause filters groups AFTER aggregation (like COUNT or SUM) is computed?",
            options: ["WHERE", "HAVING", "GROUP BY", "DISTINCT"],
            answer: 1,
            explanation: "WHERE filters individual rows before grouping; HAVING filters grouped rows after aggregate functions run."
          },
          {
            id: "tech-db2",
            question: "Why do relational databases typically use B+ Trees instead of Hash Indexes for primary indexes?",
            options: [
              "Hash indexes cannot do O(1) equality lookups",
              "B+ Trees efficiently support range queries (BETWEEN, <, >) and ordered scans",
              "B+ Trees use zero disk space",
              "Hash indexes don't support unique keys"
            ],
            answer: 1,
            explanation: "Hash indexes only support equality (=) lookups, whereas B+ Trees keep keys sorted at leaf nodes linked sequentially for fast range scans."
          }
        ]
      },
      {
        id: "tech-cn-oop",
        title: "Computer Networks & OOPs",
        readTime: "6 min read",
        notesHtml: `
          <h3>1. HTTP Request Lifecycle &amp; TCP vs UDP</h3>
          <ul>
            <li><strong>DNS Lookup</strong> → <strong>TCP 3-Way Handshake</strong> (SYN, SYN-ACK, ACK) → <strong>TLS Handshake</strong> (for HTTPS) → <strong>HTTP Request/Response</strong>.</li>
            <li><strong>TCP:</strong> Reliable, ordered, congestion-controlled (HTTP, SSH, SMTP).</li>
            <li><strong>UDP:</strong> Connectionless, low latency, no retransmission (DNS, Video Calls, Gaming).</li>
          </ul>
          <h3>2. OOPs &amp; SOLID Essentials</h3>
          <ul>
            <li><strong>Compile-time Polymorphism:</strong> Method Overloading; <strong>Runtime Polymorphism:</strong> Method Overriding via virtual dispatch.</li>
            <li><strong>S</strong>ingle Responsibility, <strong>O</strong>pen/Closed, <strong>L</strong>iskov Substitution, <strong>I</strong>nterface Segregation, <strong>D</strong>ependency Inversion.</li>
          </ul>
        `,
        problems: [
          {
            id: "tech-cn1",
            question: "Which HTTP status code indicates that the client must authenticate itself to get the requested response?",
            options: ["400 Bad Request", "401 Unauthorized", "403 Forbidden", "404 Not Found"],
            answer: 1,
            explanation: "401 Unauthorized means missing/invalid authentication; 403 Forbidden means authenticated but lacking permission."
          },
          {
            id: "tech-cn2",
            question: "Which transport layer protocol does DNS primarily use for standard small queries?",
            options: ["TCP", "UDP", "ICMP", "ARP"],
            answer: 1,
            explanation: "Standard DNS queries use UDP port 53 for low overhead (falling back to TCP for zone transfers or payloads > 512 bytes / DNSSEC)."
          }
        ]
      }
    ]
  },

  hr: {
    id: "hr",
    title: "HR & Behavioral",
    subtitle: "STAR Framework, Model Answers & Situational Practice",
    topics: [
      {
        id: "hr-star",
        title: "STAR Method & Core HR Questions",
        readTime: "6 min read",
        notesHtml: `
          <h3>1. The STAR Storytelling Structure</h3>
          <div class="formula-box">
            <strong>S — Situation (15%):</strong> Set concise context (team size, project, constraint).<br/>
            <strong>T — Task (15%):</strong> What YOU were responsible for.<br/>
            <strong>A — Action (50%):</strong> Specific technical/interpersonal steps YOU took ("I" not just "we").<br/>
            <strong>R — Result (20%):</strong> Measurable outcome (latency reduced 40%, delivered 2 days early, user adoption up).
          </div>
          <h3>2. "Tell Me About Yourself" (60-Second Formula)</h3>
          <p><strong>Present → Past → Future:</strong> Start with your current degree/role and core stack, highlight 1–2 concrete projects or internships with impact metrics, and close with why this role/company excites you.</p>
          <h3>3. Handling "Greatest Weakness"</h3>
          <p>Pick a <strong>real, non-fatal skill gap</strong> (e.g., over-polishing UI details before shipping MVP, or hesitation delegating in team projects) and immediately show the <strong>concrete system</strong> you built to fix it (time-boxing, PR checklists).</p>
        `,
        problems: [
          {
            id: "hr-q1",
            question: "When an interviewer asks 'Tell me about a time you disagreed with a teammate', what is the strongest way to frame your response?",
            options: [
              "Explain how you proved the teammate wrong and escalated to the manager immediately.",
              "Focus on objective data/prototypes you shared, how you listened to their concern, and the team outcome achieved.",
              "Say you never disagree with anyone to keep harmony.",
              "Blame the project deadline for the conflict."
            ],
            answer: 1,
            explanation: "Strong behavioral answers show psychological safety, objective trade-off analysis (benchmarks/data), active listening, and commitment to the final team decision."
          },
          {
            id: "hr-q2",
            question: "In the STAR framework, which section should take up the largest portion (~50%) of your answer?",
            options: ["Situation", "Task", "Action", "Background company history"],
            answer: 2,
            explanation: "Interviewers hire you for what you actually did—your Action (decisions, trade-offs, execution) should be the core ~50% of the story."
          }
        ]
      },
      {
        id: "hr-situational",
        title: "Conflict, Failure & Why Us?",
        readTime: "5 min read",
        notesHtml: `
          <h3>1. "Why Do You Want to Join Our Company?"</h3>
          <ul>
            <li>Never give generic praise ("You are a big MNC").</li>
            <li>Connect <strong>1 specific product/engineering challenge</strong> the company works on + <strong>your relevant project/skill</strong> + <strong>growth trajectory</strong>.</li>
          </ul>
          <h3>2. "Tell Me About a Failure / Bug in Production"</h3>
          <p>Own the mistake completely without blaming teammates. Explain root cause, immediate mitigation, and the automated safeguard (test, monitor, lint rule) you added so it never recurs.</p>
          <h3>3. Smart Questions to Ask the Interviewer</h3>
          <ul>
            <li>"What does success look like for someone in this role during their first 90 days?"</li>
            <li>"What is the biggest technical or scaling challenge the team is tackling this quarter?"</li>
          </ul>
        `,
        problems: [
          {
            id: "hr-s1",
            question: "If asked 'Are you open to relocation or working in shifts?', and you are genuinely flexible, what's best?",
            options: [
              "Give a hesitant 'maybe later'",
              "Confirm clearly and enthusiastically while asking politely about onboarding location support",
              "Ask for extra pay immediately before answering",
              "Change the topic to remote work"
            ],
            answer: 1,
            explanation: "In campus/service drives especially, hesitation on relocation can silently disqualify candidates; clear confirmation keeps options open."
          },
          {
            id: "hr-s2",
            question: "When discussing a project failure, what distinguishes a senior-mindset answer?",
            options: [
              "Explaining why QA missed the bug",
              "Taking ownership, summarizing the root cause, and describing the systemic safeguard added afterward",
              "Claiming you have never had a failed project",
              "Describing a minor typo instead of a real challenge"
            ],
            answer: 1,
            explanation: "Ownership plus systemic prevention (tests, alerts, checklists) demonstrates maturity and engineering rigor."
          }
        ]
      }
    ]
  }
};
