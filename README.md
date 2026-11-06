# CS Made Simple — Computer Science Made Simple for Everyone

Founded and curated by **Obel William Dak**. A worldwide educational platform that teaches Computer Science to beginners, university students, self-learners, and aspiring programmers. Built with HTML5, CSS3, React, TypeScript, and Tailwind CSS. Features full-stack Google Gemini AI multi-turn tutoring and is designed to run 100% free forever ($0 hosting budget) on Cloudflare Pages or GitHub Pages with zero external database dependencies.

---

## 🌟 Key Features

1. **AI Computer Science Tutor (Powered by Google Gemini)**:
   - **Multi-turn conversation history**: Maintains contextual memory across continuous learning threads.
   - **Role-based instruction**:
     - *Concept Tutor*: General CS conceptual learning powered by `gemini-3.8-flash`.
     - *Fast Quiz Drill*: Quick flashcard quizzes and rapid concept checks powered by `gemini-3.1-flash-lite`.
     - *Code & Algorithm Specialist*: Deep code reviews, Big-O derivations, and pointer analysis powered by `gemini-4-argon`.
   - **Global & Contextual Access**: Available as a dedicated full-page learning hub (`/chat`) and as a floating assistant docked on every lesson.
   - **Programming & OOP**: Java (JVM, bytecode, classes, encapsulation, inheritance), Python, and C/C++.
   - **Data Structures & Algorithms**: Big-O notation, time and space complexity, arrays vs linked lists.
   - **Computer Networking**: Full OSI 7-layer model walkthrough, TCP vs UDP 3-way handshakes, and IPv4 CIDR subnetting.
   - **Operating Systems**: Process lifecycle states, PCB, CPU scheduling policies (FCFS, SJF, Round Robin), virtual memory, and page faults.
   - **Computer Fundamentals**: Von Neumann architecture, Fetch-Decode-Execute cycle, and Binary/Hex number systems.
   - **Web Development**: Semantic HTML5, CSS Flexbox & Grid layouts, Modern JavaScript, and asynchronous APIs.
   - **Database Management (DBMS)**: Relational data modeling, SQL queries, joins, and 1NF to 3NF normalization.
   - **Cybersecurity**: CIA Triad, symmetric vs asymmetric encryption, and SQL injection defense.
   - **Exam Preparation**: High-yield university revision notes, exam traps, and model exam questions with marking criteria rubrics.

2. **Interactive Concept Simulators**:
   - **8-Bit Binary & Hex Switchboard**: Flip interactive switches to watch electrical binary states convert live into Decimal, Hexadecimal, and ASCII.
   - **OSI 7-Layer Protocol Explorer**: Interactive protocol stack detailing PDUs, protocols, and hardware devices.
   - **CPU Process Scheduler**: Interactive Gantt chart execution simulator for FCFS, Shortest Job First, and Round Robin.
   - **SQL Sandbox**: Test in-memory SQL queries (SELECT, WHERE, ORDER BY, LIMIT) with immediate tabular output.

3. **Interactive Knowledge Quizzes**:
   - 4-choice multiple-choice questions with instant validation and detailed explanations.
   - Filter by discipline and difficulty (Beginner, Intermediate, University Exam).
   - Score tracker and review mode.

4. **Student Learning Dashboard & Local Privacy**:
   - Tracks completed lessons, bookmarked articles, and quiz score history.
   - 100% privacy-friendly: uses browser `localStorage`.
   - Complete data portability: export and import progress backups as JSON.

5. **Search Engine**:
   - Instant search across all lessons, courses, articles, and exam questions with keyboard shortcut `⌘K` / `Ctrl+K`.

6. **Monetization & AdSense Ready**:
   - Non-intrusive, policy-compliant display ad unit placements with clear "ADVERTISEMENT" labels.
   - Dedicated interactive setup guide explaining where to insert publisher IDs (`ca-pub-XXXXXXXXXXXXXXXX`).

7. **Print-Friendly Study Sheets**:
   - 1-click printable lesson view with print-optimized CSS hiding navigation and ads.

---

## 🚀 Quick Start & Installation Instructions

### Prerequisites
- Node.js version 18 or newer installed on your machine.
- npm (bundled with Node.js).

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Local Development Server
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000`.

### Step 3: Build for Production
```bash
npm run build
```
This generates the standalone, optimized static build inside the `dist/` directory.

---

## 🌐 100% Free Hosting & Deployment Guide

### Option 1: Cloudflare Pages (Recommended — Fastest & Easiest)
1. Run `npm run build` locally or push the code to a GitHub repository.
2. Sign up for a free account at [dash.cloudflare.com](https://dash.cloudflare.com).
3. Navigate to **Workers & Pages** > **Create Application** > **Pages**.
4. Choose **Upload Assets** (drag and drop the `dist/` folder) OR **Connect to Git**.
5. If connecting Git, configure:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
6. Click **Save and Deploy**. Your educational site is immediately live worldwide on a global CDN with free SSL and $0 hosting costs.

### Option 2: GitHub Pages
1. Push your project files to a GitHub repository.
2. In your repository on GitHub, click **Settings** > **Pages**.
3. Under **Build and deployment > Source**, select **GitHub Actions**.
4. Choose the static Vite deployment template.
5. Every commit will automatically build and publish your site at `https://<username>.github.io/<repo-name>/`.

---

## 📋 Google AdSense Monetization Checklist

1. [ ] **Domain Verification**: Ensure your custom domain is connected and active.
2. [ ] **Publisher ID**: Open `index.html` and uncomment the script tag in `<head>`, replacing `ca-pub-XXXXXXXXXXXXXXXX` with your approved publisher ID:
   ```html
   <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-YOUR_ID" crossorigin="anonymous"></script>
   ```
3. [ ] **Ad Units**: Replace placeholder slot codes in `src/components/AdSenseBlock.tsx` with your generated display ad units.
4. [ ] **Compliance Guarantee**:
   - Ads are clearly labeled "ADVERTISEMENT".
   - No advertisements interfere with lesson reading or are positioned near quiz answer buttons.
   - Privacy Policy includes mandatory Google AdSense and cookie disclosures.

---

## 🧪 Website Testing Checklist

- [x] **Responsive Layout**: Verified on desktop, tablet, and mobile viewports.
- [x] **Dark / Light Modes**: Toggles smoothly with no split-brain contrast defects.
- [x] **Zero Dead Links**: All course, category, quiz, and tool navigation buttons are fully wired.
- [x] **Interactive Simulators**: Binary converter, OSI explorer, CPU scheduler, and SQL sandbox function in real time.
- [x] **Search System**: Fast client-side fuzzy search with keyboard shortcut `⌘K`.
- [x] **Student Dashboard**: Completed lessons, bookmarks, and quiz scores persist in `localStorage`.
- [x] **SEO & Social Cards**: Semantic HTML5, canonical links, OpenGraph, Twitter Cards, and Schema.org JSON-LD configured.
- [x] **Robots & Sitemap**: `public/robots.txt` and `public/sitemap.xml` ready for search engine indexing.
