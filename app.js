const GITHUB_USERNAME = "pushprajpatidar3-ux";

// 1. Dynamic Footer Year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// 2. Theme Toggle with Persistence
const toggleBtn = document.getElementById("theme-toggle");
function updateThemeLabel() {
  if (!toggleBtn) return;
  const isLight = document.body.classList.contains("light");
  toggleBtn.textContent = isLight ? "Dark Mode" : "Light Mode";
}

if (localStorage.getItem("pushpraj_theme") === "light") {
  document.body.classList.add("light");
}
updateThemeLabel();

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const mode = document.body.classList.contains("light") ? "light" : "dark";
    localStorage.setItem("pushpraj_theme", mode);
    updateThemeLabel();
  });
}

// 3. Mobile Hamburger Menu
const menuBtn = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// 4. Interactive Skills Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const skillCards = document.querySelectorAll(".skill-card");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
    skillCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// 5. Active Navigation Highlight on Scroll
const navItems = document.querySelectorAll('#nav-links a[href^="#"]');
const sections = Array.from(navItems)
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          navItems.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
        }
      }
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((sec) => observer.observe(sec));
}

// 6. Live GitHub Repositories (Safe DOM Construction)
async function loadGitHubRepos() {
  const container = document.getElementById("github-repos");
  if (!container) return;

  const showFallback = (msg) => {
    container.replaceChildren();
    const box = document.createElement("div");
    box.className = "card muted-note";
    box.textContent = msg + " ";
    const link = document.createElement("a");
    link.className = "text-link";
    link.href = `https://github.com/${GITHUB_USERNAME}`;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Visit GitHub Profile";
    box.appendChild(link);
    container.appendChild(box);
  };

  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const repos = await res.json();
    if (!Array.isArray(repos) || repos.length === 0) {
      showFallback("No public repositories published yet.");
      return;
    }

    container.replaceChildren();
    for (const repo of repos) {
      const card = document.createElement("article");
      card.className = "card repo-card";

      const top = document.createElement("div");
      const title = document.createElement("a");
      title.className = "repo-title";
      title.href = repo.html_url;
      title.target = "_blank";
      title.rel = "noopener";
      title.textContent = repo.name;

      const desc = document.createElement("p");
      desc.className = "repo-desc";
      desc.textContent = repo.description || "Repository hosted on GitHub.";
      top.append(title, desc);

      const footer = document.createElement("div");
      footer.className = "repo-footer";
      const lang = document.createElement("span");
      lang.textContent = repo.language || "Code";
      const stars = document.createElement("span");
      stars.textContent = `★ ${repo.stargazers_count ?? 0}`;
      footer.append(lang, stars);

      card.append(top, footer);
      container.appendChild(card);
    }
  } catch {
    showFallback("Live GitHub repos could not be loaded right now.");
  }
}
loadGitHubRepos();

// 7. 1-Click Copy Email / Phone
const copyStatus = document.getElementById("copy-status");
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      if (copyStatus) copyStatus.textContent = `Copied: ${value}`;
    } catch {
      if (copyStatus) copyStatus.textContent = `Copy manually: ${value}`;
    }
  });
});
