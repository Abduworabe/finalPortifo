/* General Professional Portfolio Data — Abdilkerim Juhar (EN / አማ) */

const PORTFOLIO_DATA = {
  roles: {
    en: [
      "Software Engineer",
      "Full-Stack Web Developer",
      "Cross-Platform Mobile Engineer",
      "AI & LLM Systems Builder"
    ],
    am: [
      "ሶፍትዌር ኢንጂነር",
      "Full-Stack ድረ-ገጽ ገንቢ",
      "ሞባይል መተግበሪያ ኢንጂነር",
      "AI እና LLM ሲስተም ገንቢ"
    ]
  },

  i18n: {
    en: {
      nav_about: "About",
      nav_projects: "Projects",
      nav_skills: "Skills",
      nav_ai: "Assistant",
      nav_contact: "Contact",
      hero_badge: "Available for Software Engineering & AI Roles",
      hero_eyebrow: "// SOFTWARE ENGINEER • ETHIOPIA",
      hero_lead: "Software Engineering graduate candidate building scalable <strong>full-stack web applications</strong>, <strong>offline-first mobile apps</strong>, and <strong>autonomous AI/LLM systems</strong> engineered for reliability and real-world scale.",
      cta_explore: "View Projects",
      cta_ai: "Ask Assistant",
      stat_apps: "Production Systems",
      stat_media: "Offline Media Modules",
      stat_docs: "Rendered Doc Pages",
      stat_langs: "Supported Locales",
      hud_focus_label: "CURRENT_FOCUS",
      hud_focus_val: "Full-Stack Architecture • Mobile Engineering • AI & LLMs",
      about_title: "Engineering Scalable, Human-Centered Software",
      about_sub: "Combining strong computer science fundamentals with modern full-stack, mobile, and applied AI execution.",
      about_k1: "SUMMARY",
      about_h1: "Full-Stack, Mobile & Applied AI Engineer",
      about_p1: "I'm <strong>Abdilkerim Juhar</strong>, a graduating Software Engineering student focused on designing and shipping reliable software across web, mobile, and AI platforms. My work spans responsive React & Node.js web apps, 100% offline-first React Native Android suites with automated CI/CD release pipelines, multilingual localization architectures, and multi-tool LangGraph AI agents.",
      about_k2: "ENGINEERING PRINCIPLES",
      about_h2: "Built for Real Constraints",
      about_p2: "Great software works everywhere—not just on fast laptops. I prioritize offline resilience, clean modular architecture, strict typing, automated builds, and accessible multilingual interfaces.",
      about_k3: "COLLABORATION & LEADERSHIP",
      about_h3: "Clear Communicator & Mentor",
      about_p3: "Alongside building production systems, I enjoy collaborating across remote teams, documenting architecture clearly, mentoring developers starting full-stack engineering, and teaching core technical fundamentals.",
      about_k4: "CAREER TRAJECTORY // 2024 → 2030",
      proj_title: "Featured Engineering Projects",
      proj_sub: "Filter by discipline and select any project to review architecture, delivery metrics, and technology stack.",
      f_all: "All",
      f_ai: "AI & Agents",
      f_mobile: "Mobile & Offline",
      f_cloud: "Cloud & CI/CD",
      f_web: "Web & 3D",
      skills_title: "Core Capabilities & Stack",
      skills_sub: "Full-stack engineering discipline paired with mobile delivery and modern AI/LLM tooling.",
      ai_title: "Explore My Profile Interactively",
      ai_sub: "Instant Q&A for hiring managers, engineering teams, and collaborators. Runs 100% locally in your browser.",
      ai_placeholder: "Ask about experience, tech stack, AI projects, mobile apps, or availability...",
      ai_send: "Send",
      contact_title: "Let's Work Together",
      contact_sub: "Open to software engineering internships, junior & remote full-stack roles, mobile app collaborations, and applied AI/LLM research opportunities.",
      copy_gh: "Copy GitHub URL",
      copy_pitch: "Copy Summary",
      inspect_label: "View Case Study",
      view_repo: "GitHub ↗"
    },
    am: {
      nav_about: "ስለ እኔ",
      nav_projects: "ፕሮጀክቶች",
      nav_skills: "ክህሎቶች",
      nav_ai: "ረዳት",
      nav_contact: "ግንኙነት",
      hero_badge: "ለሶፍትዌር ኢንጂነሪንግ እና AI ስራ እድሎች ክፍት",
      hero_eyebrow: "// ሶፍትዌር ኢንጂነር • ኢትዮጵያ",
      hero_lead: "አስተማማኝና ዘመናዊ <strong>Full-Stack ድረ-ገጾችን</strong>፣ <strong>ያለ ኢንተርኔት የሚሰሩ ሞባይል መተግበሪያዎችን</strong> እና <strong>AI/LLM ሲስተሞችን</strong> የምገነባ የሶፍትዌር ኢንጂነሪንግ ተመራቂ ነኝ።",
      cta_explore: "ፕሮጀክቶችን እይ",
      cta_ai: "ረዳት ጠይቅ",
      stat_apps: "የተሰሩ ሲስተሞች",
      stat_media: "ኦፍላይን ሚዲያ ክፍሎች",
      stat_docs: "PDF እና ሰነድ ገጾች",
      stat_langs: "የሚደገፉ ቋንቋዎች",
      hud_focus_label: "የአሁኑ_ትኩረት",
      hud_focus_val: "Full-Stack • ሞባይል ኢንጂነሪንግ • AI እና LLM",
      about_title: "ጠንካራ እና ለተጠቃሚ ምቹ ሶፍትዌር መገንባት",
      about_sub: "ጠንካራ የኮምፒዩተር ሳይንስ መሰረትን ከዘመናዊ Full-Stack፣ ሞባይል እና AI ልማት ጋር በማጣመር።",
      about_k1: "ማጠቃለያ",
      about_h1: "Full-Stack፣ ሞባይል እና AI ኢንጂነር",
      about_p1: "ስሜ <strong>አብዲልከሪም ጁሀር</strong> ይባላል፤ በድረ-ገጽ፣ በሞባይል እና በAI መድረኮች አስተማማኝ ሶፍትዌሮችን በመንደፍና በመገንባት ላይ ያተኮርኩ የሶፍትዌር ኢንጂነሪንግ ተመራቂ ተማሪ ነኝ። React እና Node.js ድረ-ገጾችን፣ 100% ኦፍላይን React Native Android መተግበሪያዎችን፣ CI/CD ፓይፕላይኖችን እና LangGraph AI ኤጀንቶችን እገነባለሁ።",
      about_k2: "የምህንድስና መርሆዎች",
      about_h2: "ለእውነተኛ ሁኔታ የተገነባ",
      about_p2: "ጥሩ ሶፍትዌር ሁሉም ቦታ ይሰራል። ኦፍላይን መቋቋምን፣ ንፁህ አርክቴክቸርን፣ TypeScript ጥንካሬን፣ አውቶሜትድ ግንባታን እና ብዙ ቋንቋ ተደራሽነትን ቅድሚያ እሰጣለሁ።",
      about_k3: "ትብብር እና አመራር",
      about_h3: "ግልጽ ተግባቢ እና መምህር",
      about_p3: "ከስርዓት ግንባታ ጎን ለጎን ከርቀት ቡድኖች ጋር መስራት፣ አርክቴክቸርን በግልጽ መሰነድ፣ እና ጀማሪ ገንቢዎችን መርዳትና ማስተማር እወዳለሁ።",
      about_k4: "የሙያ ጉዞ // 2024 → 2030",
      proj_title: "ተመራጭ የምህንድስና ፕሮጀክቶች",
      proj_sub: "በዘርፍ ለይተህ ማንኛውንም ፕሮጀክት በመንካት አርክቴክቸር፣ ውጤት እና ቴክኖሎጂውን እይ።",
      f_all: "ሁሉም",
      f_ai: "AI እና ኤጀንቶች",
      f_mobile: "ሞባይል እና ኦፍላይን",
      f_cloud: "ክላውድ እና CI/CD",
      f_web: "ድረ-ገጽ እና 3D",
      skills_title: "ዋና ክህሎቶች እና ቴክኖሎጂዎች",
      skills_sub: "Full-Stack ምህንድስና ከሞባይል አቅርቦትና ዘመናዊ AI/LLM መሳሪያዎች ጋር።",
      ai_title: "ስለ እኔ በይነተገናኝ መረጃ",
      ai_sub: "ለቀጣሪዎች፣ ለምህንድስና ቡድኖች እና ለተባባሪዎች ፈጣን መልስ ሰጪ።",
      ai_placeholder: "ስለ ልምድ፣ ቴክ ስታክ፣ AI ፕሮጀክቶች ወይም ስራ ዝግጁነት ጠይቅ...",
      ai_send: "ላክ",
      contact_title: "አብረን እንስራ",
      contact_sub: "ለሶፍትዌር ኢንጂነሪንግ ኢንተርንሺፕ፣ ለርቀት Full-Stack ስራ፣ ለሞባይል ልማት እና ለAI/LLM ምርምር እድሎች ክፍት ነኝ።",
      copy_gh: "GitHub ሊንክ ቅዳ",
      copy_pitch: "ማጠቃለያ ቅዳ",
      inspect_label: "ዝርዝር እይ",
      view_repo: "GitHub ↗"
    }
  },

  timeline: [
    {
      year: "2024",
      title: { en: "Full-Stack Foundations", am: "Full-Stack መሰረት" },
      desc: { en: "HTML, CSS, JS, React, Node.js, Express & SQL.", am: "HTML, CSS, JS, React, Node.js, SQL" }
    },
    {
      year: "2025",
      title: { en: "Offline Mobile & CI/CD", am: "ኦፍላይን ሞባይል እና CI/CD" },
      desc: { en: "Production Expo Android apps & release automation.", am: "Expo Android መተግበሪያዎችና CI/CD" }
    },
    {
      year: "2026",
      title: { en: "AI Agents & Systems", am: "AI ኤጀንቶች እና ሲስተሞች" },
      desc: { en: "LangGraph workflows, NLP alignment & cloud CDN.", am: "LangGraph፣ NLP እና ክላውድ CDN" },
      active: true
    },
    {
      year: "2027",
      title: { en: "SE Graduation & AI/LLM", am: "ምረቃ እና AI/LLM" },
      desc: { en: "B.Sc. Software Engineering & applied AI roles/research.", am: "B.Sc. ሶፍትዌር ኢንጂነሪንግ እና AI" }
    },
    {
      year: "2030",
      title: { en: "Systems Architect", am: "ሲስተምስ አርክቴክት" },
      desc: { en: "Leading scalable AI-native products globally.", am: "ዓለም አቀፍ AI ምርቶችን መምራት" }
    }
  ],

  projects: [
    {
      id: "task-agent",
      category: "ai",
      categoryLabel: "AI & Agents",
      metric: "ReAct • 6 Tools",
      title: "Autonomous Task Runner Agent",
      summary: "A multi-tool autonomous AI execution agent powered by LangGraph, LangChain, and Claude 3.5 Sonnet with persistent thread memory and sandboxed execution.",
      stack: ["Python 3.14", "LangGraph", "LangChain", "Claude 3.5 Sonnet", "DuckDuckGo"],
      repo: "https://github.com/Abduworabe",
      metrics: [
        { value: "6 Tools", label: "Integrated Suite" },
        { value: "ReAct", label: "Plan–Act–Observe" },
        { value: "Stateful", label: "MemorySaver Threads" }
      ],
      highlights: [
        "Implements iterative Plan–Act–Observe ReAct state machines with structured error recovery in LangGraph.",
        "Sandboxed tool suite supporting file CRUD, terminal command execution, live web search, and Python REPL evaluation.",
        "Built rich CLI observability displaying live tool invocations, structured outputs, and markdown summaries.",
        "Verified core tools with automated unit tests inside an isolated workspace boundary."
      ]
    },
    {
      id: "speech-alignment-app",
      category: "ai",
      categoryLabel: "AI • Mobile",
      metric: "4 Locales • TS 5.9",
      title: "AI-Assisted Text Alignment & Reader App",
      summary: "Cross-platform mobile application combining a modular word-level speech/text alignment engine, strict TypeScript architecture, and 4-language localization.",
      stack: ["React Native 0.88", "Expo SDK 58", "TypeScript 5.9", "NLP Alignment", "i18n"],
      repo: "https://github.com/Abduworabe",
      metrics: [
        { value: "4 Langs", label: "AM / OM / AR / EN" },
        { value: "10 Cities", label: "Geo Calculations" },
        { value: "Strict TS", label: "Tested Pipeline" }
      ],
      highlights: [
        "Designed a modular text normalization and word-level discrepancy detection pipeline (omissions, substitutions, additions).",
        "Built an extensible internationalization layer supporting Amharic, Afaan Oromoo, Arabic (RTL), and English.",
        "Implemented astronomical geolocation calculation modules and offline caching for low-connectivity regions.",
        "Backed by automated verification tests running with Node & `tsx`."
      ]
    },
    {
      id: "media-cdn",
      category: "cloud",
      categoryLabel: "Cloud & Data",
      metric: "24/7 CDN • JSON API",
      title: "Unified Cloud Media CDN & Catalog Pipeline",
      summary: "Structured cloud media repository and Python ingestion pipeline delivering unified audio, PDF, and metadata catalogs across multiple regional languages.",
      stack: ["Python", "JSON Schemas", "Cloud CDN", "Resumable Uploads", "Git LFS / XET"],
      repo: "https://github.com/Abduworabe",
      metrics: [
        { value: "12+ Feeds", label: "Indexed Collections" },
        { value: "4 Langs", label: "am / ar / om / en" },
        { value: "24/7", label: "CDN Delivery" }
      ],
      highlights: [
        "Architected normalized JSON registry and configuration schemas unifying audio, documents, and cover media assets.",
        "Engineered resumable Python upload and archive-parsing scripts to automate large-scale content ingestion.",
        "Authored team workflow documentation enabling distributed contributors to submit validated pull requests."
      ]
    },
    {
      id: "offline-monorepo",
      category: "mobile",
      categoryLabel: "Mobile • Offline",
      metric: "136+ Modules • CI/CD",
      title: "Multi-App Offline Android Suite",
      summary: "Production monorepo delivering three standalone 100% offline React Native (Expo SDK 58) Android applications with bundled audio playback and PDF readers.",
      stack: ["React Native", "Expo SDK 58", "expo-audio", "PDF Reader", "GitHub Actions"],
      repo: "https://github.com/Abduworabe",
      metrics: [
        { value: "3 APKs", label: "Standalone Builds" },
        { value: "43+ hrs", label: "Offline Audio" },
        { value: "171 pgs", label: "Indexed PDFs" }
      ],
      highlights: [
        "Eliminated runtime network dependency so users in low-bandwidth regions get instant audio & document access.",
        "Built custom PDF reader supporting Paper, Sepia, and Night modes, zoom, page jump, and persistent reading memory.",
        "Automated Android APK compilation and versioned GitHub Releases on every push to `main`."
      ]
    },
    {
      id: "dual-audio-reader",
      category: "mobile",
      categoryLabel: "Mobile • Offline",
      metric: "10h+ Audio • RTL",
      title: "Trilingual Audio & Document Mobile Engine",
      summary: "Reusable Expo SDK 58 mobile template featuring background audio player, variable speed, sleep timer, bookmarks, and full Amharic/Arabic RTL/English theming.",
      stack: ["React Native", "Expo SDK 58", "AsyncStorage", "Trilingual RTL", "ESLint"],
      repo: "https://github.com/Abduworabe",
      metrics: [
        { value: "23 Tracks", label: "Bundled Audio" },
        { value: "3 UI Langs", label: "EN / AM / AR RTL" },
        { value: "Light/Dark", label: "Adaptive Theme" }
      ],
      highlights: [
        "Implemented MiniPlayer & FullPlayerModal architecture with playback speed, sleep timer, auto-next, and favorites.",
        "Persisted user listening progress, bookmarks, and per-document page state offline via AsyncStorage.",
        "Maintained clean linted codebase with automated GitHub Actions APK delivery."
      ]
    },
    {
      id: "regional-reader",
      category: "cloud",
      categoryLabel: "CI/CD • Mobile",
      metric: "Automated APKs",
      title: "Dual-Release Android CI/CD Monorepo",
      summary: "Monorepo architecture compiling and publishing multiple localized, zero-connectivity Android applications simultaneously through GitHub Actions workflows.",
      stack: ["GitHub Actions", "Monorepo", "Android Gradle", "Expo SDK 58", "JSON Manifests"],
      repo: "https://github.com/Abduworabe",
      metrics: [
        { value: "Zero-Touch", label: "Release Pipeline" },
        { value: "33+ Tracks", label: "Multi-App Media" },
        { value: "102 pgs", label: "Pre-rendered Docs" }
      ],
      highlights: [
        "Designed parallel release workflows that build, sign, and publish separate APK artifacts per app package.",
        "Optimized media assets (compressed audio + pre-rendered page images) for fast startup on budget Android devices.",
        "Expanded regional language accessibility with localized UI controls and offline-first navigation."
      ]
    },
    {
      id: "fullstack-architecture",
      category: "web",
      categoryLabel: "Full-Stack Web",
      metric: "REST • SQL • React",
      title: "Full-Stack Web Application Platform",
      summary: "End-to-end web engineering spanning responsive React interfaces, Node.js/Express REST APIs, relational MySQL schemas, authentication, and cloud deployment.",
      stack: ["React", "JavaScript", "Node.js", "Express", "MySQL"],
      repo: "https://github.com/Abduworabe",
      metrics: [
        { value: "End-to-End", label: "UI → API → DB" },
        { value: "RESTful", label: "Modular Services" },
        { value: "Responsive", label: "Mobile-First UX" }
      ],
      highlights: [
        "Built clean separation between client UI components, Express routing/controllers, and normalized SQL data models.",
        "Applied modern JavaScript patterns, async error handling, environment-based configs, and Git branching workflows.",
        "Strengthened continuously through university software engineering projects and intensive full-stack coursework."
      ]
    },
    {
      id: "portfolio-2030",
      category: "web",
      categoryLabel: "Web & 3D",
      metric: "60fps • 0 Deps",
      title: "Interactive 3D Spatial Portfolio",
      summary: "Zero-dependency futuristic developer portfolio featuring a real-time 3D neural constellation canvas, bilingual EN/አማ UI, Command Palette (⌘K), and instant assistant.",
      stack: ["HTML5", "Modern CSS", "Canvas 3D", "Vanilla JS", "i18n"],
      repo: "https://github.com/Abduworabe/finalPortifo",
      metrics: [
        { value: "0 Deps", label: "Instant First Paint" },
        { value: "60 fps", label: "3D Canvas Engine" },
        { value: "EN / አማ", label: "Bilingual UX" }
      ],
      highlights: [
        "Perspective-projected 3D Fibonacci neural sphere reacting smoothly to pointer parallax and scroll depth.",
        "Includes Dark Nebula & Solar Ceramic light themes, keyboard-driven ⌘K palette, and local interactive assistant.",
        "Configured for one-click deployment on GitHub Pages, Vercel, or Netlify."
      ]
    }
  ],

  radar: [
    { label: "Full-Stack", value: 90 },
    { label: "Mobile/Expo", value: 92 },
    { label: "AI & Agents", value: 85 },
    { label: "CI/CD & Cloud", value: 86 },
    { label: "i18n / UX", value: 91 },
    { label: "Collaboration", value: 90 }
  ],

  skillGroups: [
    {
      title: "Full-Stack Web",
      level: "90%",
      pct: 90,
      tags: ["HTML5", "CSS3", "JavaScript", "React", "Node.js", "Express", "MySQL", "REST APIs"]
    },
    {
      title: "Mobile Engineering",
      level: "92%",
      pct: 92,
      tags: ["React Native", "Expo SDK 58", "TypeScript", "expo-audio", "AsyncStorage", "RTL / i18n"]
    },
    {
      title: "AI & LLM Systems",
      level: "85%",
      pct: 85,
      tags: ["Python", "LangGraph", "LangChain", "ReAct Agents", "Claude API", "NLP Pipelines"]
    },
    {
      title: "Cloud, DevOps & WebGL",
      level: "86%",
      pct: 86,
      tags: ["Git", "GitHub Actions", "Android APK CI", "CDN Catalogs", "Vite / Three.js", "Vercel / Pages"]
    }
  ],

  aiPrompts: [
    "Who is Abdilkerim?",
    "Tech stack",
    "AI & LLM experience",
    "Mobile & CI/CD work",
    "Availability",
    "How to contact?"
  ],

  aiAnswers: [
    {
      keys: ["who", "about", "bio", "abdilkerim", "background", "intro", "summary"],
      answer: "Abdilkerim Juhar is a graduating Software Engineering student based in Ethiopia specializing in full-stack web applications, offline-first React Native mobile apps, CI/CD release automation, and applied AI/LLM agent systems."
    },
    {
      keys: ["stack", "skill", "tech", "code", "language", "framework", "tools"],
      answer: "Core stack: Full-Stack Web (HTML, CSS, JavaScript, React, Node.js, Express, MySQL), Mobile (React Native, Expo SDK 58, TypeScript, offline audio/PDF, RTL i18n), AI & LLMs (Python, LangGraph, LangChain, Claude API), and Delivery (Git, GitHub Actions, Android APK CI, Cloud CDN, Vite/Three.js)."
    },
    {
      keys: ["ai", "llm", "agent", "python", "langgraph", "langchain", "claude", "nlp"],
      answer: "AI projects include an Autonomous Task Runner Agent built with Python, LangGraph, LangChain, and Claude 3.5 Sonnet (ReAct loop, 6 sandboxed tools, persistent thread memory), plus a modular NLP text-normalization and word-level alignment engine built in strict TypeScript."
    },
    {
      keys: ["mobile", "android", "expo", "react native", "offline", "ci", "cd", "apk", "github actions"],
      answer: "Abdilkerim has built multiple 100% offline React Native (Expo SDK 58) Android applications—bundling 190+ audio modules, 300+ rendered PDF pages, trilingual RTL interfaces (Amharic, Afaan Oromoo, Arabic, English), and automated GitHub Actions pipelines that build and publish release APKs."
    },
    {
      keys: ["available", "hire", "job", "intern", "remote", "open", "work", "opportunity", "availability"],
      answer: "Yes—Abdilkerim is open to software engineering internships, junior/entry-level & remote full-stack or mobile roles, freelance collaborations, and applied AI/LLM engineering opportunities worldwide."
    },
    {
      keys: ["contact", "github", "email", "reach", "connect", "link"],
      answer: "You can inspect code and connect via GitHub at github.com/Abduworabe (based in Ethiopia, UTC+3, comfortable collaborating asynchronously across global time zones)."
    }
  ]
};
