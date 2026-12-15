const GITHUB_USERNAME = "vishnu10121";
const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

const fallbackRepos = [
  {
    name: "phishguard-email-analyzer",
    description: "PhishGuard email and URL threat analysis app",
    language: "CSS",
    html_url: "https://github.com/vishnu10121/phishguard-email-analyzer",
    homepage: "https://phishguard-email-analyzer.onrender.com/",
    updated_at: "2026-12-09T07:21:29Z"
  },
  {
    name: "scholarship-eligibility-prediction",
    description: "Streamlit dashboard, student CSV scoring, and decision-tree model metrics.",
    language: "Python",
    html_url: "https://github.com/vishnu10121/scholarship-eligibility-prediction",
    homepage: "",
    updated_at: "2026-12-04T09:49:58Z"
  },
  {
    name: "AI_MERCHANT",
    description: "AI-powered merchant and e-commerce experience.",
    language: "JavaScript",
    html_url: "https://github.com/vishnu10121/AI_MERCHANT",
    homepage: "https://ai-merchant-ecru.vercel.app",
    updated_at: "2026-09-04T13:35:39Z"
  },
  {
    name: "docbuddy",
    description: "A document-focused AI assistant built with Python.",
    language: "Python",
    html_url: "https://github.com/vishnu10121/docbuddy",
    homepage: "https://docbuddy-j4jf8aaytrrswmokte8osp.streamlit.app/",
    updated_at: "2026-09-03T12:45:20Z"
  },
  {
    name: "CodeReview",
    description: "Checks GitHub code, finds problems, and explains fixes with AI.",
    language: "Python",
    html_url: "https://github.com/vishnu10121/CodeReview",
    homepage: "https://codereview-backend-4rbg.onrender.com/index.html",
    updated_at: "2026-09-01T18:11:52Z"
  },
  {
    name: "AI_CAREER_COPILOT",
    description: "AI coaching for mock interviews, resumes, and career growth.",
    language: "HTML",
    html_url: "https://github.com/vishnu10121/AI_CAREER_COPILOT",
    homepage: "https://ai-career-copilot-m5j2.onrender.com/",
    updated_at: "2026-09-01T18:25:56Z"
  },
  {
    name: "reach-the-target-calculator-",
    description: "A number puzzle where every move must reach a target.",
    language: "CSS",
    html_url: "https://github.com/vishnu10121/reach-the-target-calculator-",
    homepage: "https://reach-the-target-calculator.vercel.app/",
    updated_at: "2026-08-31T19:02:21Z"
  },
  {
    name: "interview-engine",
    description: "AI-powered mock interviews and resume feedback workspace.",
    language: "Python",
    html_url: "https://github.com/vishnu10121/interview-engine",
    homepage: "https://interview-engine-g4nq.vercel.app/login",
    updated_at: "2026-08-31T17:40:42Z"
  },
  {
    name: "acdyon",
    description: "Interactive system design interview simulator.",
    language: "CSS",
    html_url: "https://github.com/vishnu10121/acdyon",
    homepage: "https://acdyon-kappa.vercel.app/#",
    updated_at: "2026-08-28T18:04:09Z"
  },
  {
    name: "FINEXUS",
    description: "Investment view with live price, fundamentals, news, and risk.",
    language: "TypeScript",
    html_url: "https://github.com/vishnu10121/FINEXUS",
    homepage: "https://ai-assignment-1-cecf.onrender.com",
    updated_at: "2026-08-28T18:05:30Z"
  },
  {
    name: "QueueSense",
    description: "Machine learning queue wait-time prediction system.",
    language: "Jupyter Notebook",
    html_url: "https://github.com/vishnu10121/QueueSense",
    homepage: "https://queuesense-aj6gydwc88ynhb3acnkumq.streamlit.app/",
    updated_at: "2026-08-25T19:40:02Z"
  },
  {
    name: "fungame2",
    description: "A lightweight browser game built with HTML.",
    language: "HTML",
    html_url: "https://github.com/vishnu10121/fungame2",
    homepage: "https://fungame2-hazel.vercel.app",
    updated_at: "2026-08-16T16:55:39Z"
  }
];

const grid = document.querySelector("#project-grid");
const feedError = document.querySelector("#feed-error");
const filters = [...document.querySelectorAll(".filter")];
let activeFilter = "all";
let repositories = [];

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(dateString));
}

function cleanName(name) {
  return name.replace(/[-_]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function repositoryCard(repo) {
  const language = repo.language || "Other";
  const description = repo.description || "A project from Vishnu Raj's GitHub repository.";
  const updated = repo.updated_at ? formatDate(repo.updated_at) : "Recently updated";
  const link = repo.homepage || repo.html_url;

  return `
    <a class="project-card" href="${link}" target="_blank" rel="noreferrer" data-language="${language}">
      <div class="project-card-top">
        <h3>${cleanName(repo.name)}</h3>
        <span class="repo-arrow" aria-hidden="true">↗</span>
      </div>
      <p class="project-description">${description}</p>
      <div class="project-footer">
        <span class="language"><i class="language-dot"></i>${language}</span>
        <span>Updated ${updated}</span>
      </div>
    </a>
  `;
}

function renderProjects() {
  const visibleRepos = repositories.filter((repo) =>
    activeFilter === "all" || repo.language === activeFilter
  );

  grid.innerHTML = visibleRepos.length
    ? visibleRepos.map(repositoryCard).join("")
    : '<div class="loading-card">No projects match this filter.</div>';
}

function useFallback() {
  repositories = fallbackRepos;
  feedError.hidden = false;
  renderProjects();
}

async function loadRepositories() {
  try {
    const response = await fetch(API_URL, {
      headers: { Accept: "application/vnd.github+json" }
    });

    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);

    const data = await response.json();
    const projects = data
      .filter((repo) => !repo.fork && repo.name !== GITHUB_USERNAME && repo.size > 0)
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

    if (!projects.length) throw new Error("No public projects found");

    repositories = projects.slice(0, 12);
    document.querySelector("#repo-count").textContent = data.length;
    document.querySelector("#profile-repos").textContent = data.length;
    renderProjects();
  } catch (error) {
    console.warn("Unable to load live GitHub repositories:", error);
    useFallback();
  }
}

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");
    activeFilter = filter.dataset.filter;
    renderProjects();
  });
});

loadRepositories();
