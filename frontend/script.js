const API_BASE_URL = "http://127.0.0.1:8000";

const FALLBACK_RESUME = {
  name: "Priyadharshini S",
  first_name: "Priyadharshini",
  role: "full stack developer",
  location: "Karur, Tamil Nadu",
  about:
    "Motivated and enthusiastic fresher aspiring to become a Full Stack Developer. Possess knowledge of programming, web technologies, and database management. Eager to develop user-friendly web applications, learn new technologies, and contribute to organizational growth.",
  education: [
    {
      degree: "M.Sc. Computer Science",
      institution: "Shrimati Indira Gandhi College, Tiruchirappalli (Bharathidasan University)",
      meta: "Pursuing | 2025–2027"
    },
    {
      degree: "B.Sc. Computer Science",
      institution: "Valluvar College of Science and Management, Karur (Bharathidasan University)",
      meta: "80% | 2022–2025"
    }
  ],
  skills: [
    { label: "HTML", category: "Frontend" },
    { label: "CSS", category: "Frontend" },
    { label: "PYTHON", category: "Backend" },
    { label: "C", category: "Programming" },
    { label: "JAVA", category: "Programming" },
    { label: "SQL", category: "Database" },
    { label: "MYSQL", category: "Database" },
    { label: "POWER BI", category: "Analytics" }
  ],
  portfolio: [
    {
      id: "ai-resume-builder",
      title: "AI-Powered Resume Builder",
      category: "AI & Web App",
      theme: "project-banner--ai",
      summary:
        "Developed an AI-powered resume builder using Python, NLP, Machine Learning, and SQL to generate ATS-friendly resumes, provide real-time feedback on grammar and formatting, and improve resume quality through skill gap analysis and GitHub profile integration.",
      stack: ["Python", "NLP", "Machine Learning", "SQL", "GitHub Integration"]
    },
    {
      id: "student-management",
      title: "Student Management System",
      category: "Full Stack Project",
      theme: "project-banner--sms",
      summary:
        "Developed a Student Management System using HTML, CSS, and JavaScript for the frontend, Python for the backend, and MySQL for database management to add, update, view, and delete student records efficiently.",
      stack: ["HTML", "CSS", "JavaScript", "Python", "MySQL"]
    },
    {
      id: "ecommerce-internship",
      title: "E-Commerce Website (Internship)",
      category: "Future Infotech · May–Jun 2024",
      theme: "project-banner--ecom",
      summary:
        "Worked on designing a user-friendly interface for smooth product browsing. Implemented product listing features to display available products with relevant details and worked on shopping cart functionality to add, remove, and review items before checkout.",
      stack: ["UI Design", "Product Listing", "Shopping Cart", "Web Dev"]
    },
    {
      id: "certifications-symposium",
      title: "Certifications & Code Debug",
      category: "Achievements · 2024–2025",
      theme: "project-banner--cert",
      summary:
        "Completed Naan Mudhalvan – Google Cloud Computing (Oracle, 2024), participated in State Level Inter Collegiate Technical Symposium – Code Debug (2025), and completed all levels of Dakshina Bharat Hindi Prachar Sabha.",
      stack: ["Google Cloud", "Oracle 2024", "Code Debug 2025", "Teamwork"]
    }
  ],
  contacts: {
    email: "priyasasi252005@email.com",
    phone: "+91 8610153852",
    location: "Karur, Tamil Nadu",
    linkedin: "https://www.linkedin.com/in/priya-sasikumar-955259419",
    github: "https://github.com/priyasasi2005"
  }
};

let activePage = 0;
const ITEMS_PER_PAGE = 3;
let currentResume = FALLBACK_RESUME;

function renderHero(data) {
  document.getElementById("heroName").textContent = data.first_name || data.name;
  document.getElementById("heroRole").textContent = data.role;
  document.getElementById("copyrightText").innerHTML =
    `Copyright © 2026 <span>${data.name}</span>`;
}

function renderAbout(data) {
  document.getElementById("aboutText").textContent = data.about;
  const strip = document.getElementById("educationStrip");
  strip.innerHTML = (data.education || [])
    .map(
      (edu) => `
      <div class="info-box">
        <strong>${edu.degree}</strong>
        <span>${edu.institution}</span>
        <span>${edu.meta}</span>
      </div>
    `
    )
    .join("");
}

function renderSkills(skills = []) {
  const grid = document.getElementById("skillsGrid");
  grid.innerHTML = skills
    .map(
      (skill) => `
      <div class="skill-badge" title="${skill.label} (${skill.category})">
        <span class="skill-name">${skill.label}</span>
        <span class="skill-cat">${skill.category}</span>
      </div>
    `
    )
    .join("");
}

function renderPortfolio(projects = []) {
  const grid = document.getElementById("portfolioGrid");
  const dotsContainer = document.getElementById("carouselDots");
  const totalPages = Math.max(1, Math.ceil(projects.length / ITEMS_PER_PAGE));

  if (activePage >= totalPages) {
    activePage = 0;
  }

  const start = activePage * ITEMS_PER_PAGE;
  const visibleProjects = projects.slice(start, start + ITEMS_PER_PAGE);

  grid.innerHTML = visibleProjects
    .map(
      (proj) => `
      <article class="project-card" data-project-id="${proj.id}" tabindex="0" role="button" aria-label="View details for ${proj.title}">
        <div class="project-banner ${proj.theme || "project-banner--ai"}">
          <span class="project-tag">${proj.category}</span>
          <h3 class="project-banner-title">${proj.title}</h3>
        </div>
        <div class="project-body">
          <p class="project-desc">${proj.summary}</p>
          <span class="project-link">View details →</span>
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll(".project-card").forEach((card) => {
    const openDetails = () => {
      const selected = projects.find((p) => p.id === card.dataset.projectId);
      if (selected) openProjectModal(selected);
    };
    card.addEventListener("click", openDetails);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDetails();
      }
    });
  });

  dotsContainer.innerHTML = Array.from({ length: totalPages }, (_, idx) => {
    const isActive = idx === activePage ? "active" : "";
    return `<button type="button" class="dot-btn ${isActive}" data-page="${idx}" aria-label="Show portfolio page ${idx + 1}"></button>`;
  }).join("");

  dotsContainer.querySelectorAll(".dot-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activePage = Number(btn.dataset.page);
      renderPortfolio(projects);
    });
  });
}

function renderContacts(contacts = {}) {
  const grid = document.getElementById("contactsGrid");
  grid.innerHTML = `
    <div class="contact-col">
      <div class="contact-heading">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
        <span>E-mail</span>
      </div>
      <a class="contact-link" href="mailto:${contacts.email}">${contacts.email}</a>
    </div>

    <div class="contact-col">
      <div class="contact-heading">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        <span>Telephone number</span>
      </div>
      <a class="contact-link" href="tel:${(contacts.phone || "").replace(/\s+/g, "")}">${contacts.phone}</a>
      <span class="contact-value">${contacts.location || ""}</span>
    </div>

    <div class="contact-col">
      <div class="contact-heading">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
        <span>Social media</span>
      </div>
      <div class="social-row">
        <a class="social-circle" href="${contacts.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
        <a class="social-circle" href="${contacts.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">gh</a>
      </div>
    </div>
  `;
}

function openProjectModal(project) {
  const modal = document.getElementById("projectModal");
  document.getElementById("modalBadge").textContent = project.category;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalDescription").textContent = project.summary;
  document.getElementById("modalTags").innerHTML = (project.stack || [])
    .map((item) => `<span>${item}</span>`)
    .join("");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

async function hydrateFromBackend() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/resume`);
    if (!response.ok) throw new Error("Failed to fetch resume from API");
    const data = await response.json();
    currentResume = data;
  } catch (err) {
    console.warn("Using local fallback resume data:", err.message);
    currentResume = FALLBACK_RESUME;
  }

  renderHero(currentResume);
  renderAbout(currentResume);
  renderSkills(currentResume.skills);
  renderPortfolio(currentResume.portfolio);
  renderContacts(currentResume.contacts);
}

function setupInteractions() {
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("downloadCvBtn").addEventListener("click", () => {
    window.open(`${API_BASE_URL}/api/cv/download`, "_blank", "noopener");
  });

  document.getElementById("modalClose").addEventListener("click", closeProjectModal);
  document.getElementById("projectModal").addEventListener("click", (e) => {
    if (e.target.id === "projectModal") closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupInteractions();
  hydrateFromBackend();
});