# PrepHire — Job Portal, Hiring Guides & DSA Prep

A unified placement preparation and job portal web application built with zero external build dependencies (opens directly in any modern browser or via any static file server).

## Included Modules

1. **Dashboard** (`js/views/dashboard.js`)
   - Live readiness score, DSA sheet completion, Prep Hub progress, and job application counters.
   - Quick-jump global search across jobs, companies, study topics, and DSA problems.

2. **Job Portal** (`js/views/jobs.js`, `data/jobs.js`)
   - Filter by role/company/skills, job type (`Full-time` / `Internship`), work mode (`Remote` / `Hybrid` / `On-site`), and experience level.
   - Save/bookmark jobs, submit applications with status tracking (`Applied`, `OA Pending`, `Shortlisted`, `Interview`), and post custom jobs locally.

3. **Preparation Hub** (`js/views/prep.js`, `data/prep.js`)
   - **Aptitude**: Quantitative Aptitude, Logical Reasoning, Verbal Ability.
   - **DSA Concepts**: Patterns, Complexity Cheatsheet, Trees, Graphs & DP Revision.
   - **Technical (CS Core)**: Operating Systems, DBMS & SQL, Computer Networks & OOPs.
   - **HR & Behavioral**: STAR Framework, Core HR Questions, Conflict & Situational Practice.
   - Includes structured study notes (mark-as-read tracking) and interactive practice quizzes with instant explanations.

4. **Companies Hiring Process** (`js/views/companies.js`, `data/companies.js`)
   - Detailed hiring guides for TCS, Infosys, Accenture, Amazon, Google, Microsoft, Flipkart, Atlassian, and Goldman Sachs.
   - Covers eligibility criteria, round-by-round exam pattern tables, negative marking, syllabus breakdown, and preparation tips.

5. **Dedicated DSA Prep Sheet** (`js/views/dsa.js`, `data/dsaSheet.js`)
   - 45 curated problems organized across 10 topic-wise accordions (Arrays & Hashing, Two Pointers & Sliding Window, Binary Search, Linked List, Stack & Queue, Recursion & Backtracking, Trees & BST, Graphs, Dynamic Programming, Greedy/Heaps/Tries).
   - Tracks solved status, Easy/Medium/Hard counts, revision stars, toggleable hints, complexity & approach notes, reference code solutions, and per-problem personal notes.

## Running Locally

- **Option 1 (Direct):** Double-click `index.html` to open it directly in Chrome, Edge, or Firefox.
- **Option 2 (Local Server):** Serve the folder with any static server, e.g.:
  - `npx serve .` or `python -m http.server 8080`
