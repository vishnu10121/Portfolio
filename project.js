const GITHUB_USER = "vishnu10121";
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`;
const PROFILE_PHOTO = "assets/vishnu-profile.jpg";

const excludedRepositories = new Set([GITHUB_USER]);

const curatedProjects = [
    {
        name: "phishguard-email-analyzer",
        title: "PhishGuard Email Analyzer",
        description: "PhishGuard email and URL threat analysis app that inspects suspicious links, sender signals, and phishing indicators.",
        language: "CSS",
        category: "Web & Apps",
        tags: ["Security", "Threat Analysis", "Web App"],
        icon: "fa-solid fa-shield-halved",
        theme: "theme-web",
        homepage: "https://phishguard-email-analyzer.onrender.com/",
        html_url: "https://github.com/vishnu10121/phishguard-email-analyzer",
        updated_at: "2026-12-09T07:21:29Z"
    },
    {
        name: "scholarship-eligibility-prediction",
        title: "Scholarship Eligibility Prediction",
        description: "Streamlit dashboard, student CSV scoring, and decision-tree model metrics for predicting scholarship eligibility.",
        language: "Python",
        category: "AI & ML",
        tags: ["Streamlit", "Decision Tree", "CSV Scoring"],
        icon: "fa-solid fa-graduation-cap",
        theme: "theme-ai",
        image: "codecliml.webp",
        homepage: "",
        html_url: "https://github.com/vishnu10121/scholarship-eligibility-prediction",
        updated_at: "2026-12-04T09:49:58Z"
    },
    {
        name: "Scholarship_prediction",
        title: "Scholarship Prediction",
        description: "Machine learning modeling workflow and feature evaluation for student scholarship qualification.",
        language: "Python",
        category: "AI & ML",
        tags: ["Machine Learning", "Python", "Classification"],
        icon: "fa-solid fa-award",
        theme: "theme-ai",
        homepage: "",
        html_url: "https://github.com/vishnu10121/Scholarship_prediction",
        updated_at: "2026-12-02T09:00:00Z"
    },
    {
        name: "AI_MERCHANT",
        title: "AI Merchant",
        description: "AI-powered merchant assistant and modern e-commerce web storefront built with JavaScript.",
        language: "JavaScript",
        category: "AI & ML",
        tags: ["AI Assistant", "E-Commerce", "JavaScript"],
        icon: "fa-solid fa-store",
        theme: "theme-ai",
        homepage: "https://ai-merchant-ecru.vercel.app",
        html_url: "https://github.com/vishnu10121/AI_MERCHANT",
        updated_at: "2026-09-04T13:35:39Z"
    },
    {
        name: "docbuddy",
        title: "DocBuddy",
        description: "Document-focused AI assistant built with Python and Streamlit for reading, querying, and summarizing files.",
        language: "Python",
        category: "AI & ML",
        tags: ["Document AI", "Streamlit", "Python"],
        icon: "fa-solid fa-file-lines",
        theme: "theme-ai",
        homepage: "https://docbuddy-j4jf8aaytrrswmokte8osp.streamlit.app/",
        html_url: "https://github.com/vishnu10121/docbuddy",
        updated_at: "2026-09-03T12:45:20Z"
    },
    {
        name: "CodeReview",
        title: "CodeReview AI",
        description: "Checks your GitHub code, detects problems, uses machine learning to classify issues, and leverages AI to explain and suggest fixes.",
        language: "Python",
        category: "AI & ML",
        tags: ["Code Analysis", "ML Classifier", "AI Fixes"],
        icon: "fa-solid fa-code-branch",
        theme: "theme-ai",
        homepage: "https://codereview-backend-4rbg.onrender.com/index.html",
        html_url: "https://github.com/vishnu10121/CodeReview",
        updated_at: "2026-09-01T18:11:52Z"
    },
    {
        name: "AI_CAREER_COPILOT",
        title: "AI Career Copilot",
        description: "Practice mock interviews, sharpen answers with AI coaching, optimize your resume, and track growth with clear insights.",
        language: "HTML",
        category: "AI & ML",
        tags: ["Mock Interviews", "Resume AI", "Career Growth"],
        icon: "fa-solid fa-briefcase",
        theme: "theme-ai",
        image: "ChatGPT Image Aug 2, 2025, 11_06_40 AM copy.png",
        homepage: "https://ai-career-copilot-m5j2.onrender.com/",
        html_url: "https://github.com/vishnu10121/AI_CAREER_COPILOT",
        updated_at: "2026-09-01T18:25:56Z"
    },
    {
        name: "reach-the-target-calculator-",
        title: "Reach The Target Calculator",
        description: "A number puzzle where you reach a target using only the operations a level gives you. Every press counts — plan the sequence before you commit.",
        language: "CSS",
        category: "Games & Puzzles",
        tags: ["Logic Puzzle", "Strategy", "Web Game"],
        icon: "fa-solid fa-calculator",
        theme: "theme-game",
        image: "calculator.png",
        homepage: "https://reach-the-target-calculator.vercel.app/",
        html_url: "https://github.com/vishnu10121/reach-the-target-calculator-",
        updated_at: "2026-08-31T19:02:21Z"
    },
    {
        name: "interview-engine",
        title: "Interview Engine",
        description: "Practice real-world coding rounds, AI-powered mock interviews, and resume feedback with a Google account in one polished workspace.",
        language: "Python",
        category: "Web & Apps",
        tags: ["Coding Rounds", "AI Interviews", "Google Auth"],
        icon: "fa-solid fa-laptop-code",
        theme: "theme-web",
        homepage: "https://interview-engine-g4nq.vercel.app/login",
        html_url: "https://github.com/vishnu10121/interview-engine",
        updated_at: "2026-08-31T17:40:42Z"
    },
    {
        name: "acdyon",
        title: "Acdyon",
        description: "Frontend for an AI-powered System Design Interview Simulator with interactive UI for practicing architecture, scalability, and trade-offs.",
        language: "CSS",
        category: "Web & Apps",
        tags: ["System Design", "Architecture UI", "Simulator"],
        icon: "fa-solid fa-diagram-project",
        theme: "theme-web",
        homepage: "https://acdyon-kappa.vercel.app/#",
        html_url: "https://github.com/vishnu10121/acdyon",
        updated_at: "2026-08-28T18:04:09Z"
    },
    {
        name: "FINEXUS",
        title: "FINEXUS",
        description: "Move from a company name to a clearer investment view — live price movement, fundamentals, news, risks, and both sides of the thesis.",
        language: "TypeScript",
        category: "Web & Apps",
        tags: ["FinTech", "TypeScript", "Investment Research"],
        icon: "fa-solid fa-chart-line",
        theme: "theme-web",
        homepage: "https://ai-assignment-1-cecf.onrender.com",
        html_url: "https://github.com/vishnu10121/FINEXUS",
        updated_at: "2026-08-28T18:05:30Z"
    },
    {
        name: "QueueSense",
        title: "QueueSense",
        description: "Machine learning queue wait-time estimator that predicts wait duration and congestion severity from current queue details.",
        language: "Jupyter Notebook",
        category: "AI & ML",
        tags: ["Wait-Time ML", "Streamlit", "Congestion"],
        icon: "fa-solid fa-people-line",
        theme: "theme-ai",
        homepage: "https://queuesense-aj6gydwc88ynhb3acnkumq.streamlit.app/",
        html_url: "https://github.com/vishnu10121/QueueSense",
        updated_at: "2026-08-26T19:40:02Z"
    },
    {
        name: "fungame2",
        title: "FunGame 2",
        description: "Interactive browser mini-game engineered with clean HTML, CSS, and responsive gameplay mechanics.",
        language: "HTML",
        category: "Games & Puzzles",
        tags: ["Browser Game", "Interactive", "Vercel"],
        icon: "fa-solid fa-gamepad",
        theme: "theme-game",
        homepage: "https://fungame2-hazel.vercel.app",
        html_url: "https://github.com/vishnu10121/fungame2",
        updated_at: "2026-08-16T16:55:39Z"
    },
    {
        name: "fungame",
        title: "FunGame",
        description: "Lightweight JavaScript web game designed for quick browser play and interactive feedback.",
        language: "JavaScript",
        category: "Games & Puzzles",
        tags: ["JavaScript", "Arcade", "Web Game"],
        icon: "fa-solid fa-dice",
        theme: "theme-game",
        homepage: "",
        html_url: "https://github.com/vishnu10121/fungame",
        updated_at: "2026-08-16T12:00:00Z"
    },
    {
        name: "shadow-coach",
        title: "Shadow Coach",
        description: "Interactive web coaching companion built for guided practice and continuous skill improvement.",
        language: "HTML",
        category: "Web & Apps",
        tags: ["Coaching", "Frontend", "Practice"],
        icon: "fa-solid fa-user-astronaut",
        theme: "theme-web",
        homepage: "",
        html_url: "https://github.com/vishnu10121/shadow-coach",
        updated_at: "2026-05-17T10:00:00Z"
    },
    {
        name: "hirepredict",
        title: "HirePredict",
        description: "Python predictive analytics project modeling candidate hiring and placement readiness outcomes.",
        language: "Python",
        category: "AI & ML",
        tags: ["Predictive ML", "Python", "HR Analytics"],
        icon: "fa-solid fa-user-check",
        theme: "theme-ai",
        homepage: "",
        html_url: "https://github.com/vishnu10121/hirepredict",
        updated_at: "2026-05-06T10:00:00Z"
    },
    {
        name: "Interview_engine",
        title: "Interview Engine Prototype",
        description: "Python foundation for automated interview sessions, technical question handling, and evaluation logic.",
        language: "Python",
        category: "Web & Apps",
        tags: ["Python", "Interview Prep", "Backend"],
        icon: "fa-solid fa-terminal",
        theme: "theme-web",
        homepage: "",
        html_url: "https://github.com/vishnu10121/Interview_engine",
        updated_at: "2026-05-02T10:00:00Z"
    },
    {
        name: "vishnu_portfolio",
        title: "Vishnu Portfolio",
        description: "Developer portfolio website presenting projects, skills, certifications, and contact channels.",
        language: "HTML",
        category: "Web & Apps",
        tags: ["Portfolio", "Responsive UI", "HTML/CSS"],
        icon: "fa-solid fa-globe",
        theme: "theme-web",
        homepage: "https://vishnuportfolio40132.vercel.app/",
        html_url: "https://github.com/vishnu10121/vishnu_portfolio",
        updated_at: "2026-04-07T10:00:00Z"
    },
    {
        name: "Nature-wesbite",
        title: "Nature Website",
        description: "Nature-themed showcase website celebrating landscapes, conservation, and clean responsive visual design.",
        language: "HTML",
        category: "Web & Apps",
        tags: ["HTML/CSS", "Visual Design", "Landing Page"],
        icon: "fa-solid fa-leaf",
        theme: "theme-web",
        image: "naturephoto.jpg",
        homepage: "",
        html_url: "https://github.com/vishnu10121/Nature-wesbite",
        updated_at: "2026-04-07T08:00:00Z"
    },
    {
        name: "newgymrepo",
        title: "Gym Website",
        description: "Modern fitness and gym website featuring training programs, clean typography, and responsive layouts.",
        language: "HTML",
        category: "Web & Apps",
        tags: ["Fitness UI", "HTML/CSS", "Responsive"],
        icon: "fa-solid fa-dumbbell",
        theme: "theme-web",
        image: "gym photo.avif",
        homepage: "",
        html_url: "https://github.com/vishnu10121/newgymrepo",
        updated_at: "2026-03-31T10:00:00Z"
    },
    {
        name: "my_portfolio",
        title: "My Portfolio",
        description: "Early web portfolio design highlighting personal background, coursework, and frontend builds.",
        language: "HTML",
        category: "Web & Apps",
        tags: ["HTML", "CSS", "Personal Site"],
        icon: "fa-solid fa-id-card",
        theme: "theme-web",
        homepage: "",
        html_url: "https://github.com/vishnu10121/my_portfolio",
        updated_at: "2026-03-26T10:00:00Z"
    },
    {
        name: "urban-pollution-predictor-ML",
        title: "Urban Pollution Predictor ML",
        description: "Jupyter Notebook machine learning pipeline analyzing urban environmental indicators to forecast air quality.",
        language: "Jupyter Notebook",
        category: "AI & ML",
        tags: ["Environmental ML", "Notebook", "Regression"],
        icon: "fa-solid fa-smog",
        theme: "theme-ai",
        homepage: "",
        html_url: "https://github.com/vishnu10121/urban-pollution-predictor-ML",
        updated_at: "2026-03-21T10:00:00Z"
    },
    {
        name: "Cryptocurrency-Price-Prediction",
        title: "Cryptocurrency Price Prediction",
        description: "Time-series exploration and machine learning modeling for forecasting cryptocurrency market movements.",
        language: "Jupyter Notebook",
        category: "Data & Analytics",
        tags: ["Time Series", "ML Forecasting", "Crypto"],
        icon: "fa-solid fa-coins",
        theme: "theme-data",
        image: "crypto.png",
        homepage: "",
        html_url: "https://github.com/vishnu10121/Cryptocurrency-Price-Prediction",
        updated_at: "2025-12-14T10:00:00Z"
    },
    {
        name: "flightdata-Analysis",
        title: "Flight Data Analysis",
        description: "Analyzes real-world flight data using Python, Pandas, Matplotlib, and Seaborn to uncover travel trends, delays, and patterns.",
        language: "Python",
        category: "Data & Analytics",
        tags: ["Pandas", "Seaborn", "EDA"],
        icon: "fa-solid fa-plane-departure",
        theme: "theme-data",
        image: "flight_new_OG_tag.png",
        stargazers_count: 5,
        homepage: "",
        html_url: "https://github.com/vishnu10121/flightdata-Analysis",
        updated_at: "2025-05-01T10:00:00Z"
    },
    {
        name: "Bank-Loan-Dashboard-Project-",
        title: "Bank Loan Dashboard Project",
        description: "Excel-based analytics dashboard and documentation built for the Data Science Minor Project (INT217) at Lovely Professional University.",
        language: "Excel",
        category: "Data & Analytics",
        tags: ["Excel Dashboard", "INT217", "Loan Analytics"],
        icon: "fa-solid fa-building-columns",
        theme: "theme-data",
        image: "bank.jpg",
        homepage: "",
        html_url: "https://github.com/vishnu10121/Bank-Loan-Dashboard-Project-",
        updated_at: "2025-04-11T10:00:00Z"
    }
];

const curatedMap = new Map(curatedProjects.map((project) => [project.name, project]));

let activeCategory = "All";
let searchQuery = "";
let loadedProjects = curatedProjects;

function formatRepositoryName(name) {
    return name
        .replace(/[-_]+/g, " ")
        .trim()
        .replace(/\b\w/g, (character) => character.toUpperCase());
}

function formatDate(dateString) {
    if (!dateString) return "Recently";
    const parsed = new Date(dateString);
    if (Number.isNaN(parsed.getTime())) return "Recently";
    return new Intl.DateTimeFormat("en", {
        month: "short",
        day: "numeric",
        year: "numeric"
    }).format(parsed);
}

function inferCategory(repo) {
    const name = repo.name.toLowerCase();
    const lang = (repo.language || "").toLowerCase();

    if (name.includes("game") || name.includes("calculator") || name.includes("puzzle")) {
        return "Games & Puzzles";
    }
    if (name.includes("flight") || name.includes("loan") || name.includes("crypto") || name.includes("dashboard") || name.includes("analysis")) {
        return "Data & Analytics";
    }
    if (
        name.includes("ai") ||
        name.includes("ml") ||
        name.includes("predict") ||
        name.includes("codereview") ||
        name.includes("docbuddy") ||
        name.includes("queuesense") ||
        lang === "jupyter notebook"
    ) {
        return "AI & ML";
    }
    return "Web & Apps";
}

function inferTheme(category) {
    switch (category) {
        case "AI & ML":
            return "theme-ai";
        case "Data & Analytics":
            return "theme-data";
        case "Games & Puzzles":
            return "theme-game";
        default:
            return "theme-web";
    }
}

function inferIcon(category) {
    switch (category) {
        case "AI & ML":
            return "fa-solid fa-brain";
        case "Data & Analytics":
            return "fa-solid fa-chart-pie";
        case "Games & Puzzles":
            return "fa-solid fa-gamepad";
        default:
            return "fa-solid fa-code";
    }
}

function enrichRepository(repo) {
    const curated = curatedMap.get(repo.name) || {};
    const category = curated.category || inferCategory(repo);
    const language = repo.language || curated.language || "Project";

    return {
        name: repo.name,
        title: curated.title || formatRepositoryName(repo.name),
        description: repo.description || curated.description || `Open-source ${language} project by Vishnu Raj.`,
        language,
        category,
        tags: curated.tags || [category, language],
        icon: curated.icon || inferIcon(category),
        theme: curated.theme || inferTheme(category),
        image: curated.image || "",
        homepage: (repo.homepage && repo.homepage.trim()) || curated.homepage || "",
        html_url: repo.html_url || curated.html_url || `https://github.com/${GITHUB_USER}/${repo.name}`,
        stargazers_count: typeof repo.stargazers_count === "number" ? repo.stargazers_count : (curated.stargazers_count || 0),
        updated_at: repo.updated_at || curated.updated_at || ""
    };
}

function buildCoverElement(project) {
    const cover = document.createElement("div");
    cover.className = `project-cover ${project.theme}`;

    if (project.image) {
        cover.classList.add("has-image");
        const img = document.createElement("img");
        img.src = project.image;
        img.alt = project.title;
        img.loading = "lazy";
        cover.appendChild(img);
    } else {
        const stage = document.createElement("div");
        stage.className = "cover-icon-stage";

        const ring = document.createElement("div");
        ring.className = "cover-icon-ring";

        const icon = document.createElement("i");
        icon.className = project.icon;
        icon.setAttribute("aria-hidden", "true");

        ring.appendChild(icon);
        stage.appendChild(ring);
        cover.appendChild(stage);
    }

    const topBar = document.createElement("div");
    topBar.className = "cover-top-bar";

    const categoryBadge = document.createElement("span");
    categoryBadge.className = "cover-badge";
    categoryBadge.textContent = project.category;
    topBar.appendChild(categoryBadge);

    if (project.homepage) {
        const liveBadge = document.createElement("span");
        liveBadge.className = "cover-badge is-live";

        const dot = document.createElement("span");
        dot.className = "live-dot";
        liveBadge.append(dot, document.createTextNode("Live"));
        topBar.appendChild(liveBadge);
    } else if (project.stargazers_count > 0) {
        const starBadge = document.createElement("span");
        starBadge.className = "cover-badge is-star";

        const starIcon = document.createElement("i");
        starIcon.className = "fa-solid fa-star";
        starIcon.setAttribute("aria-hidden", "true");
        starBadge.append(starIcon, document.createTextNode(`${project.stargazers_count}`));
        topBar.appendChild(starBadge);
    }

    cover.appendChild(topBar);
    return cover;
}

function createProjectCard(project, index) {
    const card = document.createElement("article");
    card.className = "project-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View ${project.title} project details`);
    card.style.animationDelay = `${Math.min(index, 12) * 55}ms`;

    const cover = buildCoverElement(project);

    const body = document.createElement("div");
    body.className = "project-card-body";

    const author = document.createElement("div");
    author.className = "project-author";

    const avatar = document.createElement("img");
    avatar.className = "author-avatar";
    avatar.src = PROFILE_PHOTO;
    avatar.alt = "Vishnu Raj";
    avatar.loading = "lazy";

    const authorText = document.createElement("span");
    authorText.innerHTML = `Vishnu Raj <em>@${GITHUB_USER}</em>`;
    author.append(avatar, authorText);

    const heading = document.createElement("h2");
    heading.textContent = project.title;

    const summary = document.createElement("p");
    summary.textContent = project.description;

    const tagsContainer = document.createElement("div");
    tagsContainer.className = "project-tags";

    const languageBadge = document.createElement("span");
    languageBadge.className = "project-language";
    languageBadge.textContent = project.language;
    tagsContainer.appendChild(languageBadge);

    project.tags.slice(0, 2).forEach((tagText) => {
        if (tagText.toLowerCase() === project.language.toLowerCase()) return;
        const tag = document.createElement("span");
        tag.className = "project-tag";
        tag.textContent = tagText;
        tagsContainer.appendChild(tag);
    });

    const footer = document.createElement("div");
    footer.className = "project-card-footer";

    const linksWrap = document.createElement("div");
    linksWrap.className = "project-card-links";

    const repoLink = document.createElement("a");
    repoLink.className = "card-action-link";
    repoLink.href = project.html_url;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.innerHTML = '<i class="fa-brands fa-github" aria-hidden="true"></i> Code';
    repoLink.addEventListener("click", (event) => event.stopPropagation());
    linksWrap.appendChild(repoLink);

    if (project.homepage) {
        const demoLink = document.createElement("a");
        demoLink.className = "card-action-link demo-link";
        demoLink.href = project.homepage;
        demoLink.target = "_blank";
        demoLink.rel = "noopener noreferrer";
        demoLink.innerHTML = '<i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Demo';
        demoLink.addEventListener("click", (event) => event.stopPropagation());
        linksWrap.appendChild(demoLink);
    }

    const detailsHint = document.createElement("span");
    detailsHint.className = "card-details-hint";
    detailsHint.textContent = "Details →";

    footer.append(linksWrap, detailsHint);
    body.append(author, heading, summary, tagsContainer, footer);
    card.append(cover, body);

    const handleOpen = () => openModal(project);
    card.addEventListener("click", handleOpen);
    card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handleOpen();
        }
    });

    card.addEventListener("pointermove", (event) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const bounds = card.getBoundingClientRect();
        const relativeX = (event.clientX - bounds.left) / bounds.width - 0.5;
        const relativeY = (event.clientY - bounds.top) / bounds.height - 0.5;
        card.style.setProperty("--tilt-x", `${relativeY * -5}deg`);
        card.style.setProperty("--tilt-y", `${relativeX * 5}deg`);
    });

    card.addEventListener("pointerleave", () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
    });

    return card;
}

function renderProjects(projects, warning = "") {
    const grid = document.getElementById("projectsGrid");
    const countElement = document.getElementById("projectCount");
    const liveCountElement = document.getElementById("liveCount");

    loadedProjects = projects;

    const sorted = [...projects].sort((a, b) => {
        if (!a.updated_at && !b.updated_at) return 0;
        if (!a.updated_at) return 1;
        if (!b.updated_at) return -1;
        return new Date(b.updated_at) - new Date(a.updated_at);
    });

    const liveTotal = sorted.filter((item) => Boolean(item.homepage)).length;
    countElement.textContent = `${sorted.length} Projects`;
    liveCountElement.textContent = liveTotal > 0 ? `${liveTotal} Live Demos` : "";

    const query = searchQuery.trim().toLowerCase();
    const visible = sorted.filter((project) => {
        const matchesCategory = activeCategory === "All" || project.category === activeCategory;
        if (!matchesCategory) return false;
        if (!query) return true;

        const haystack = [
            project.title,
            project.name,
            project.description,
            project.language,
            project.category,
            ...project.tags
        ].join(" ").toLowerCase();

        return haystack.includes(query);
    });

    grid.replaceChildren();

    if (warning) {
        const warningMessage = document.createElement("p");
        warningMessage.className = "project-status project-warning";
        warningMessage.textContent = "Showing bundled @vishnu10121 projects (live GitHub sync offline)";
        warningMessage.title = warning;
        grid.appendChild(warningMessage);
    }

    if (visible.length === 0) {
        const empty = document.createElement("p");
        empty.className = "project-status";
        empty.textContent = query
            ? `No projects matching "${searchQuery.trim()}".`
            : `No ${activeCategory} projects found.`;
        grid.appendChild(empty);
        return;
    }

    visible.forEach((project, index) => {
        grid.appendChild(createProjectCard(project, index));
    });
}

async function loadGitHubProjects() {
    try {
        const response = await fetch(GITHUB_API_URL, {
            headers: { Accept: "application/vnd.github+json" }
        });

        if (!response.ok) {
            throw new Error(`GitHub returned ${response.status}`);
        }

        const repositories = await response.json();
        if (!Array.isArray(repositories)) {
            throw new Error("Unexpected GitHub API response");
        }

        const filtered = repositories
            .filter((repo) => !repo.fork && !repo.archived && !excludedRepositories.has(repo.name))
            .map(enrichRepository);

        if (filtered.length === 0) {
            throw new Error("No public repositories returned");
        }

        renderProjects(filtered);
    } catch (error) {
        renderProjects(curatedProjects, error.message);
    }
}

function openModal(project) {
    const modal = document.getElementById("projectModal");
    const modalVisual = document.getElementById("modalVisual");
    const modalTags = document.getElementById("modalTags");
    const demoLink = document.getElementById("modalDemoLink");
    const repoLink = document.getElementById("modalLink");

    modalVisual.replaceChildren(buildCoverElement(project));

    document.getElementById("modalKicker").textContent = project.homepage ? "Live Deployed Project" : "GitHub Repository";
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalDesc").textContent = project.description;
    document.getElementById("modalTech").textContent = project.language;
    document.getElementById("modalCategory").textContent = project.category;
    document.getElementById("modalUpdated").textContent = formatDate(project.updated_at);

    modalTags.replaceChildren();
    project.tags.forEach((tagText) => {
        const tag = document.createElement("span");
        tag.className = "project-tag";
        tag.textContent = tagText;
        modalTags.appendChild(tag);
    });

    if (project.homepage) {
        demoLink.href = project.homepage;
        demoLink.hidden = false;
    } else {
        demoLink.removeAttribute("href");
        demoLink.hidden = true;
    }

    repoLink.href = project.html_url;

    modal.style.display = "flex";
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    const modal = document.getElementById("projectModal");
    modal.style.display = "none";
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

window.addEventListener("click", (event) => {
    if (event.target === document.getElementById("projectModal")) {
        closeModal();
    }
});

window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeModal();
    }
});

document.getElementById("projectFilters").addEventListener("click", (event) => {
    const filterButton = event.target.closest(".filter-btn");
    if (!filterButton) return;

    document.querySelectorAll(".filter-btn").forEach((button) => {
        button.classList.toggle("active", button === filterButton);
    });

    activeCategory = filterButton.dataset.category;
    renderProjects(loadedProjects);
});

document.getElementById("projectSearch").addEventListener("input", (event) => {
    searchQuery = event.target.value;
    renderProjects(loadedProjects);
});

loadGitHubProjects();
