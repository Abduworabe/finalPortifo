/* Bilingual content, verified projects, roadmap, skills & AI Twin knowledge base */

const PORTFOLIO_DATA = {
  roles: {
    en: [
      "Software Engineer",
      "AI & LLM Agent Builder",
      "Full-Stack & Offline-First Mobile",
      "Community Mentor & Educator"
    ],
    am: [
      "ሶፍትዌር ኢንጂነር (GC)",
      "AI እና LLM ኤጀንት ገንቢ",
      "Full-Stack እና Offline ሞባይል",
      "የኮሚኒቲ መምህር እና አማካሪ"
    ]
  },

  i18n: {
    en: {
      nav_about: "About",
      nav_projects: "Systems",
      nav_skills: "Matrix",
      nav_ai: "AI Twin",
      nav_contact: "Connect",
      hero_badge: "Open for AI/LLM Scholarships & Global Engineering",
      hero_eyebrow: "// ETHIOPIA • CLASS OF 2027",
      hero_lead: "Graduating Software Engineering student crafting full-stack web platforms, 100% offline-first mobile apps, and autonomous AI/LLM agent systems—driven by the belief that <strong>we go further together</strong>.",
      cta_explore: "Explore Systems",
      cta_ai: "Ask AI Twin",
      stat_apps: "Shipped Systems",
      stat_lessons: "Offline Audio Lessons",
      stat_pages: "Bundled PDF Pages",
      stat_mentor: "Weekly Mentoring",
      hud_focus_label: "ACTIVE_MISSION",
      hud_focus_val: "English Communication → AI & LLM Graduate Research",
      about_title: "Engineering with Purpose & Vision",
      about_sub: "From foundational full-stack development in Ethiopia to building resilient offline apps and preparing for global AI & LLM research.",
      about_k1: "BIO & FOUNDATION",
      about_h1: "Graduating Software Engineer & AI Builder",
      about_p1: "I'm <strong>Abdilkerim Juhar</strong>, a graduating Software Engineering student based in Ethiopia. I built my full-stack foundation across university coursework, Udemy, and Evangadi's Full-Stack Web Application Development track (2024)—and shipped real production-grade mobile apps serving Ethiopian learners in Amharic, Afaan Oromoo, Halaba, Arabic, and English.",
      about_k2: "WHY ENGLISH + AI",
      about_h2: "The Multiplier Skill",
      about_p2: "In global software engineering, coding alone is no longer enough. Mastering spoken and written English unlocks international AI/LLM scholarships, remote teams, research presentations, and leadership.",
      about_k3: "COMMUNITY",
      about_h3: "We Go Further Together",
      about_p3: "Committed to giving back <strong>4–5 hours every week</strong>—guiding beginners starting full-stack web development, debugging projects, and tutoring elementary students to build strong foundations.",
      about_k4: "ROADMAP // 2024 → 2030",
      proj_title: "Built for Real Impact",
      proj_sub: "Filter by domain and click any system to inspect architecture, verified metrics, and tech stack.",
      f_all: "All",
      f_ai: "AI & Agents",
      f_mobile: "Mobile & Offline",
      f_cloud: "Cloud & Data",
      f_web: "3D & Web",
      skills_title: "Full-Stack Depth Meets AI Velocity",
      skills_sub: "A balanced generalist stack engineered for the 2030 AI-native landscape.",
      ai_title: "Ask Abdilkerim's Portfolio Twin",
      ai_sub: "Instant interactive Q&A for recruiters, Evangadi reviewers, and scholarship committees. Zero latency, 100% client-side.",
      ai_placeholder: "Ask about background, AI/LLM goals, projects, mentoring, or contact...",
      ai_send: "Send",
      contact_title: "Let's Build the Future Together",
      contact_sub: "Available for AI/LLM scholarship programs, remote full-stack & mobile collaborations, and mentoring beginners starting their software engineering journey.",
      copy_gh: "Copy GitHub URL",
      copy_pitch: "Copy Bio Pitch",
      inspect_label: "Inspect Architecture",
      view_repo: "GitHub ↗"
    },
    am: {
      nav_about: "ስለ እኔ",
      nav_projects: "ፕሮጀክቶች",
      nav_skills: "ክህሎቶች",
      nav_ai: "AI መንትያ",
      nav_contact: "ግንኙነት",
      hero_badge: "ለAI/LLM ስኮላርሺፕ እና ዓለም አቀፍ ትብብር ክፍት",
      hero_eyebrow: "// ኢትዮጵያ • ተመራቂ 2027",
      hero_lead: "Full-Stack ድረ-ገጾችን፣ 100% ያለ ኢንተርኔት የሚሰሩ ሞባይል መተግበሪያዎችን እና AI/LLM ኤጀንት ሲስተሞችን የምገነባ የሶፍትዌር ኢንጂነሪንግ ተመራቂ ተማሪ ነኝ — <strong>«አብረን የበለጠ እንራመዳለን»</strong>።",
      cta_explore: "ፕሮጀክቶችን እይ",
      cta_ai: "AI ጠይቅ",
      stat_apps: "የተሰሩ ሲስተሞች",
      stat_lessons: "ኦፍላይን ኦዲዮ ትምህርቶች",
      stat_pages: "የተካተቱ PDF ገጾች",
      stat_mentor: "ሳምንታዊ መምሪያ",
      hud_focus_label: "የአሁኑ_ተልእኮ",
      hud_focus_val: "እንግሊዝኛ መግባባት → AI እና LLM ከፍተኛ ትምህርት",
      about_title: "በዓላማና በራዕይ የተገነባ ምህንድስና",
      about_sub: "ከFull-Stack መሰረት እስከ ኦፍላይን ሞባይል መተግበሪያዎች እና ዓለም አቀፍ የAI/LLM ምርምር ዝግጅት።",
      about_k1: "ታሪክና መሰረት",
      about_h1: "ተመራቂ ሶፍትዌር ኢንጂነር እና AI ገንቢ",
      about_p1: "ስሜ <strong>አብዲልከሪም ጁሀር</strong> ይባላል፤ ኢትዮጵያ ውስጥ የምኖር የሶፍትዌር ኢንጂነሪንግ ተመራቂ ተማሪ ነኝ። የFull-Stack እውቀቴን በዩኒቨርሲቲ፣ በUdemy እና በ2024ቱ የኢቫንጋዲ ፕሮግራም ገንብቼ፣ በአማርኛ፣ ኦሮምኛ፣ ሀላብኛ፣ አረብኛና እንግሊዝኛ የሚሰሩ ሞባይል መተግበሪያዎችን ሰርቻለሁ።",
      about_k2: "ለምን እንግሊዝኛ + AI",
      about_h2: "አባዢው ክህሎት",
      about_p2: "ዛሬ በዓለም አቀፍ ሶፍትዌር ምህንድስና ኮድ መጻፍ ብቻ በቂ አይደለም። ጠንካራ እንግሊዝኛ ለAI/LLM ስኮላርሺፕ፣ ለርቀት ቡድን ስራ እና ለአመራር ቁልፍ ነው።",
      about_k3: "ማህበረሰብ",
      about_h3: "አብረን የበለጠ እንራመዳለን",
      about_p3: "በሳምንት <strong>4–5 ሰዓት</strong> ለFull-Stack ጀማሪዎች መምሪያ በመሆን እና የኤለመንተሪ ተማሪዎችን በማስተማር ለማህበረሰቡ መልሼ ለማበርከት ዝግጁ ነኝ።",
      about_k4: "ጉዞ // 2024 → 2030",
      proj_title: "ለእውነተኛ ተጽዕኖ የተገነቡ",
      proj_sub: "በዘርፍ ለይተህ ማንኛውንም ፕሮጀክት በመንካት አርክቴክቸሩንና ውጤቶቹን እይ።",
      f_all: "ሁሉም",
      f_ai: "AI እና ኤጀንቶች",
      f_mobile: "ሞባይል እና ኦፍላይን",
      f_cloud: "ክላውድ እና ዳታ",
      f_web: "3D እና ድረ-ገጽ",
      skills_title: "የFull-Stack ጥልቀት እና የAI ፍጥነት",
      skills_sub: "ለ2030 AI-ተኮር ዓለም የተገነባ ሚዛናዊ የክህሎት ስብስብ።",
      ai_title: "የአብዲልከሪምን AI መንትያ ጠይቅ",
      ai_sub: "ለቀጣሪዎች፣ ለኢቫንጋዲ ገምጋሚዎች እና ለስኮላርሺፕ ኮሚቴዎች ፈጣን በይነገጽ መልስ ሰጪ።",
      ai_placeholder: "ስለ ታሪክ፣ AI/LLM ግብ፣ ፕሮጀክቶች ወይም መምሪያ ጠይቅ...",
      ai_send: "ላክ",
      contact_title: "ወደፊቱን አብረን እንገንባ",
      contact_sub: "ለAI/LLM ስኮላርሺፕ፣ ለርቀት ሶፍትዌርና ሞባይል ትብብር፣ እንዲሁም ለጀማሪዎች መምሪያ ክፍት ነኝ።",
      copy_gh: "GitHub ሊንክ ቅዳ",
      copy_pitch: "አጭር መግለጫ ቅዳ",
      inspect_label: "ዝርዝር እይ",
      view_repo: "GitHub ↗"
    }
  },

  timeline: [
    {
      year: "2024",
      title: { en: "Full-Stack Base", am: "Full-Stack መሰረት" },
      desc: { en: "Evangadi Full-Stack track, university SE & Udemy.", am: "ኢቫንጋዲ 2024፣ ዩኒቨርሲቲ እና Udemy" }
    },
    {
      year: "2025",
      title: { en: "Offline Mobile", am: "ኦፍላይን ሞባይል" },
      desc: { en: "Shipped Expo Android apps w/ CI/CD APKs.", am: "በCI/CD APK የሚወጡ ኦፍላይን መተግበሪያዎች" }
    },
    {
      year: "2026",
      title: { en: "AI & LaunchPad", am: "AI እና LaunchPad" },
      desc: { en: "LangGraph agents, QuraApp & Batch #001.", am: "LangGraph ኤጀንት፣ QuraApp እና Batch #001" },
      active: true
    },
    {
      year: "2027",
      title: { en: "English → LLM", am: "እንግሊዝኛ → LLM" },
      desc: { en: "SE graduation, English mastery & AI scholarship.", am: "ምረቃ፣ እንግሊዝኛ እና AI ስኮላርሺፕ" }
    },
    {
      year: "2030",
      title: { en: "Global AI Impact", am: "ዓለም አቀፍ AI ተጽዕኖ" },
      desc: { en: "Leading AI/LLM systems & mentoring Ethiopia.", am: "AI/LLM መሪነት እና ኢትዮጵያን መደገፍ" }
    }
  ],

  projects: [
    {
      id: "quraapp",
      category: "ai",
      categoryLabel: "AI • Mobile",
      metric: "114 Surahs • 4 Langs",
      title: "QuraApp — AI-Assisted Quran Platform",
      summary: "Production-grade Quran app localized for Ethiopia featuring a Tarteel-inspired AI recitation alignment pipeline, tafsir, and prayer/Qibla tools.",
      stack: ["React Native 0.88", "Expo SDK 58", "TypeScript", "AI Alignment", "i18n"],
      repo: "https://github.com/Abduworabe/quraApp",
      metrics: [
        { value: "114 / 30", label: "Surahs / Juz" },
        { value: "4 Langs", label: "AM / OM / AR / EN" },
        { value: "10 Cities", label: "ET Prayer Times" }
      ],
      highlights: [
        "Built a modular AI-assisted recitation & memorization subsystem inspired by Tarteel AI with Arabic text normalization and word-level discrepancy detection.",
        "Engineered Ethiopian localization covering Amharic (አማርኛ), Afaan Oromoo, Arabic (RTL), and English with extensible architecture.",
        "Implemented astronomical prayer time & Kaaba azimuth Qibla calculations tuned for 10 major Ethiopian cities.",
        "Verified core logic using strict TypeScript 5.9 and Node test suite (`tsx test_suite.ts`)."
      ]
    },
    {
      id: "task-agent",
      category: "ai",
      categoryLabel: "AI Agents",
      metric: "ReAct • 6 Tools",
      title: "Autonomous Task Runner Agent",
      summary: "Multi-tool autonomous AI execution agent powered by LangGraph, LangChain, and Claude 3.5 Sonnet with persistent thread memory.",
      stack: ["Python 3.14", "LangGraph", "LangChain", "Claude 3.5 Sonnet", "DuckDuckGo"],
      repo: "https://github.com/Abduworabe",
      metrics: [
        { value: "6 Tools", label: "Integrated Suite" },
        { value: "ReAct", label: "State Machine Loop" },
        { value: "Stateful", label: "MemorySaver Threads" }
      ],
      highlights: [
        "Implements iterative Plan–Act–Observe ReAct cycles with structured error recovery in LangGraph.",
        "Sandboxed tool suite: file read/write/list, terminal command runner, live web search, and Python REPL execution.",
        "Rich CLI observability showing live tool invocations, structured outputs, and markdown synthesis.",
        "Unit-tested tool modules inside an isolated workspace boundary."
      ]
    },
    {
      id: "mega-media",
      category: "cloud",
      categoryLabel: "Cloud & Data",
      metric: "24/7 CDN • 4 Langs",
      title: "Ethiopian Salafi Mega Media CDN",
      summary: "Unified cloud media CDN & structured dataset architecture powering multi-scholar audio/PDF catalogs with resumable XET upload automation.",
      stack: ["Python", "JSON Catalogs", "CDN Architecture", "XET Uploader", "Metadata"],
      repo: "https://github.com/Abduworabe",
      metrics: [
        { value: "12+ Index", label: "Registered Scholars" },
        { value: "4 Langs", label: "am / ar / om / en" },
        { value: "24/7", label: "Unified Cloud CDN" }
      ],
      highlights: [
        "Designed scalable directory & JSON registry (`scholars_registry.json`, `media_config.json`) linking audio lessons, PDFs, and thumbnails.",
        "Built resumable Python upload pipeline (`upload_to_hf.py`) for large media ingestion and Telegram archive structuring.",
        "Created collaborative team workflow guide (`TEAM_GUIDE.md`) enabling distributed catalog contributions."
      ]
    },
    {
      id: "servant-of-allah",
      category: "mobile",
      categoryLabel: "Mobile • Offline",
      metric: "136 Audio • 171 PDFs",
      title: "Servant of Allah — Triple App Suite",
      summary: "Three standalone 100% offline React Native Android apps bundling 43+ hours of audio lessons, multi-mode PDF readers, and CI/CD APK releases.",
      stack: ["React Native", "Expo SDK 58", "expo-audio", "PDF Reader", "GitHub Actions"],
      repo: "https://github.com/Abduworabe/-Servant-of-Allah",
      metrics: [
        { value: "136", label: "Offline Lessons" },
        { value: "43+ hrs", label: "Bundled Audio" },
        { value: "171 pgs", label: "Offline Kitab PDFs" }
      ],
      highlights: [
        "Ships 3 independent Android apps (`minhaj-al-firqah-an-najiyah`, `khudh-aqeedatak`, `tuhfatul-atfal`) requiring zero internet after install.",
        "Automated release builds via GitHub Actions publishing versioned APKs directly to GitHub Releases.",
        "Includes Paper/Sepia/Night PDF modes, zoom, page jump, and background audio controls."
      ]
    },
    {
      id: "sudi",
      category: "mobile",
      categoryLabel: "Mobile • Offline",
      metric: "23 Audio • 35 PDFs",
      title: "Sudi — Two-Book Aqeedah App",
      summary: "100% offline Expo app pairing two foundational Arabic books with 10h 28m of audio, trilingual RTL UI, sleep timer, and progress tracking.",
      stack: ["React Native", "Expo SDK 58", "Trilingual RTL", "Audio Player", "CI/CD"],
      repo: "https://github.com/Abduworabe/sudi",
      metrics: [
        { value: "23", label: "Audio Lessons" },
        { value: "10h 28m", label: "Zero-Data Playback" },
        { value: "35 pgs", label: "Offline Kitab PDF" }
      ],
      highlights: [
        "Combines Al-Usul Al-Thalatha (17 lessons) and Al-Qawaid Al-Arba (6 lessons) in a unified offline experience.",
        "Features MiniPlayer, FullPlayerModal, variable playback speed, sleep timer, auto-play next, and favorites.",
        "Full Amharic, Arabic (RTL), and English interface with Light & Dark modes."
      ]
    },
    {
      id: "2m-wolk",
      category: "mobile",
      categoryLabel: "Mobile • Offline",
      metric: "21 Audio • 73 PDFs",
      title: "2m-wolk — Dual Offline APK Suite",
      summary: "Monorepo shipping two standalone offline Android learning apps with automated dual GitHub Actions APK builds and memory persistence.",
      stack: ["Expo SDK 58", "Monorepo", "GitHub Actions", "Offline PDF", "Android"],
      repo: "https://github.com/Abduworabe/2m-wolk",
      metrics: [
        { value: "2 APKs", label: "Standalone Builds" },
        { value: "21", label: "Audio Lessons" },
        { value: "73 pgs", label: "Bundled PDFs" }
      ],
      highlights: [
        "Automated workflow builds and releases both `arbaun-al-makkiyyah` and `al-wajibat` on every push to `main`.",
        "Zero external API dependency—built for learners in low-connectivity environments across Ethiopia.",
        "Per-book reading memory, zoom controls, external PDF sharing, and Dark/Light theming."
      ]
    },
    {
      id: "halaba-app",
      category: "mobile",
      categoryLabel: "Mobile • Offline",
      metric: "12 Audio • Halaba",
      title: "Al-Wajibat (Halaba Language)",
      summary: "Inclusive offline-first mobile app bringing structured lessons in the Halaba language (በሀላብኛ ቋንቋ) with 29 bundled pages and audio.",
      stack: ["React Native", "Expo SDK 58", "Halaba i18n", "expo-audio", "CI/CD"],
      repo: "https://github.com/Abduworabe/abuabdela123",
      metrics: [
        { value: "12", label: "Audio Lessons" },
        { value: "7h 42m", label: "Halaba Audio" },
        { value: "29 pgs", label: "PDF + Page Images" }
      ],
      highlights: [
        "Expands educational access to underserved Halaba speakers with fully bundled audio and pre-rendered Kitab pages.",
        "Includes Paper, Sepia, and Night reading modes, bookmarks, and playback speed controls.",
        "Automated ESLint verification and release APK publishing via GitHub Actions."
      ]
    },
    {
      id: "portfolio-2030",
      category: "web",
      categoryLabel: "3D & Web",
      metric: "60fps • EN / አማ",
      title: "2030 Spatial Developer Portfolio",
      summary: "Zero-dependency futuristic portfolio featuring a live 3D neural constellation canvas, bilingual EN/አማ UI, AI Twin terminal, and ⌘K palette.",
      stack: ["HTML5", "Modern CSS", "Canvas 3D", "Vanilla JS", "Bilingual i18n"],
      repo: "https://github.com/Abduworabe/finalPortifo",
      metrics: [
        { value: "0 Deps", label: "Instant Load" },
        { value: "EN / አማ", label: "Bilingual UI" },
        { value: "⌘K + AI", label: "Interactive UX" }
      ],
      highlights: [
        "Reimagines the legacy template portfolio with real verified background, projects, and futuristic glassmorphism.",
        "Interactive perspective-projected 3D neural sphere reacting smoothly to cursor movement and scroll depth.",
        "Includes Dark Nebula & Solar Ceramic light themes, local AI Twin chat, and one-push GitHub Pages deploy."
      ]
    }
  ],

  radar: [
    { label: "Full-Stack", value: 90 },
    { label: "Mobile/Expo", value: 92 },
    { label: "AI & Agents", value: 84 },
    { label: "CI/CD & Git", value: 86 },
    { label: "i18n / UX", value: 90 },
    { label: "Mentoring", value: 94 }
  ],

  skillGroups: [
    {
      title: "Full-Stack Web",
      level: "90%",
      pct: 90,
      tags: ["HTML5", "CSS3", "JavaScript", "React", "Node.js", "Express", "MySQL", "REST APIs"]
    },
    {
      title: "Mobile & Offline",
      level: "92%",
      pct: 92,
      tags: ["React Native", "Expo SDK 58", "TypeScript", "expo-audio", "AsyncStorage", "RTL / i18n"]
    },
    {
      title: "AI & LLM Systems",
      level: "84%",
      pct: 84,
      tags: ["Python", "LangGraph", "LangChain", "ReAct Agents", "Claude API", "NLP Alignment"]
    },
    {
      title: "Cloud & Delivery",
      level: "86%",
      pct: 86,
      tags: ["Git", "GitHub Actions", "Android APK CI", "CDN Catalogs", "Vite", "Pages / Vercel"]
    }
  ],

  aiPrompts: [
    "Who is Abdilkerim?",
    "Why English + AI/LLM?",
    "Top projects?",
    "Mentoring plan",
    "Tech stack",
    "Rule of 25?"
  ],

  aiAnswers: [
    {
      keys: ["who", "about", "bio", "abdilkerim", "background", "intro"],
      answer: "Abdilkerim Juhar is a graduating Software Engineering student in Ethiopia. He built his full-stack foundation through university coursework, Udemy, and Evangadi's 2024 Full-Stack program, completed Evangadi LaunchPad Batch #001, and has shipped 7+ real AI, cloud, and offline-first mobile systems."
    },
    {
      keys: ["english", "why", "llm", "ai", "scholarship", "abroad", "communication", "goal"],
      answer: "Two reasons: (1) After graduation, Abdilkerim plans to earn a scholarship abroad to study AI and Large Language Models (LLMs), where strong spoken and written English is essential. (2) In global software engineering, coding alone is not enough—clear communication multiplies technical skill and opens international opportunities."
    },
    {
      keys: ["project", "work", "built", "app", "portfolio", "qura", "agent", "sudi", "wolk"],
      answer: "Highlights: QuraApp (React Native/Expo Quran app w/ AI recitation alignment & 4 languages), Autonomous Task Runner Agent (Python, LangGraph, Claude 3.5 Sonnet, 6 tools), Ethiopian Salafi Mega Media CDN, plus 4 offline Android app suites bundling 192+ audio lessons and 308+ PDF pages with automated GitHub Actions APK builds."
    },
    {
      keys: ["mentor", "community", "give", "help", "tutor", "evangadi", "circle", "hours"],
      answer: "Following Evangadi's motto 'We Go Further Together', Abdilkerim commits 4–5 hours weekly to: (1) guiding beginners starting full-stack web development, (2) tutoring elementary students, and (3) supporting peers inside his English Communication CIRCLE."
    },
    {
      keys: ["stack", "skill", "tech", "code", "language", "framework"],
      answer: "Core stack: Full-Stack Web (HTML, CSS, JS, React, Node.js, Express, MySQL), Mobile (React Native, Expo SDK 58, TypeScript, offline audio/PDF, RTL i18n), AI & LLMs (Python, LangGraph, LangChain, ReAct agents), and CI/CD (Git, GitHub Actions, Android APK automation)."
    },
    {
      keys: ["rule", "25", "number", "8", "million", "finance", "launchpad", "day 1", "day 2", "day 3"],
      answer: "LaunchPad Rule of 25: Yearly Living Expenses × 25 = Self-Sufficiency Asset Target (at ~4% annual withdrawal). Example: ~26,700 ETB/month × 12 = 320,000 ETB/year × 25 = 8,000,000 ETB (8M ETB). Combined with Day 2's generalist stack (English + Tech + Sales) and Day 3's 1-resource + CIRCLE accountability model."
    },
    {
      keys: ["contact", "github", "hire", "email", "reach", "connect"],
      answer: "Explore code & reach out on GitHub: github.com/Abduworabe — currently based in Ethiopia (UTC+3), open to AI/LLM scholarships, remote engineering collaborations, and community mentoring."
    }
  ]
};
