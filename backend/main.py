from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import PlainTextResponse

app = FastAPI(
    title="Priyadharshini S Resume API",
    version="1.0.0",
    description="Backend API serving resume sections and downloadable CV text for Priyadharshini S."
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

RESUME_DATA = {
    "name": "Priyadharshini S",
    "first_name": "Priyadharshini",
    "role": "full stack developer",
    "location": "Karur, Tamil Nadu",
    "about": (
        "Motivated and enthusiastic fresher aspiring to become a Full Stack Developer. "
        "Possess knowledge of programming, web technologies, and database management. "
        "Eager to develop user-friendly web applications, learn new technologies, and "
        "contribute to organizational growth."
    ),
    "education": [
        {
            "degree": "M.Sc. Computer Science",
            "institution": "Shrimati Indira Gandhi College, Tiruchirappalli (Bharathidasan University)",
            "meta": "Pursuing | 2025–2027"
        },
        {
            "degree": "B.Sc. Computer Science",
            "institution": "Valluvar College of Science and Management, Karur (Bharathidasan University)",
            "meta": "80% | 2022–2025"
        },
        {
            "degree": "HSC (12th) - Government Higher Secondary School",
            "institution": "Higher Secondary Education",
            "meta": "74% | 2021–2022"
        },
        {
            "degree": "SSLC (10th) - Holy Madonna's Matriculation Higher Secondary School",
            "institution": "Secondary Education",
            "meta": "85% | 2019–2020"
        }
    ],
    "skills": [
        {"label": "HTML", "category": "Frontend"},
        {"label": "CSS", "category": "Frontend"},
        {"label": "PYTHON", "category": "Backend"},
        {"label": "C", "category": "Programming"},
        {"label": "JAVA", "category": "Programming"},
        {"label": "SQL", "category": "Database"},
        {"label": "MYSQL", "category": "Database"},
        {"label": "POWER BI", "category": "Analytics"}
    ],
    "portfolio": [
        {
            "id": "ai-resume-builder",
            "title": "AI-Powered Resume Builder",
            "category": "AI & Web App",
            "theme": "project-banner--ai",
            "summary": (
                "Developed an AI-powered resume builder using Python, NLP, Machine Learning, and SQL "
                "to generate ATS-friendly resumes, provide real-time feedback on grammar and formatting, "
                "and improve resume quality through skill gap analysis and GitHub profile integration."
            ),
            "stack": ["Python", "NLP", "Machine Learning", "SQL", "GitHub Integration"]
        },
        {
            "id": "student-management",
            "title": "Student Management System",
            "category": "Full Stack Project",
            "theme": "project-banner--sms",
            "summary": (
                "Developed a Student Management System using HTML, CSS, and JavaScript for the frontend, "
                "Python for the backend, and MySQL for database management to add, update, view, and "
                "delete student records efficiently."
            ),
            "stack": ["HTML", "CSS", "JavaScript", "Python", "MySQL"]
        },
        {
            "id": "ecommerce-internship",
            "title": "E-Commerce Website (Internship)",
            "category": "Future Infotech · May–Jun 2024",
            "theme": "project-banner--ecom",
            "summary": (
                "Worked on designing a user-friendly interface for smooth product browsing. Implemented "
                "product listing features to display available products with relevant details and worked on "
                "shopping cart functionality to allow users to add, remove, and review selected products "
                "before checkout."
            ),
            "stack": ["UI Design", "Product Listing", "Shopping Cart", "Web Dev"]
        },
        {
            "id": "certifications-symposium",
            "title": "Certifications & Code Debug",
            "category": "Achievements · 2024–2025",
            "theme": "project-banner--cert",
            "summary": (
                "Completed Naan Mudhalvan – Google Cloud Computing (Oracle, 2024), participated in "
                "State Level Inter Collegiate Technical Symposium – Code Debug (2025), and completed all "
                "levels of Dakshina Bharat Hindi Prachar Sabha."
            ),
            "stack": ["Google Cloud", "Oracle 2024", "Code Debug 2025", "Teamwork"]
        }
    ],
    "contacts": {
        "email": "priyasasi252005@email.com",
        "phone": "+91 8610153852",
        "location": "Karur, Tamil Nadu",
        "linkedin": "https://www.linkedin.com/in/priya-sasikumar-955259419",
        "github": "https://github.com/priyasasi2005"
    }
}


@app.get("/")
def root():
    return {"status": "ok", "service": "Priyadharshini S Resume API"}


@app.get("/api/resume")
def get_resume():
    return RESUME_DATA


@app.get("/api/cv/download", response_class=PlainTextResponse)
def download_cv():
    cv_text = f"""PRIYADHARSHINI S
FULL STACK DEVELOPER
Phone: {RESUME_DATA['contacts']['phone']} | Email: {RESUME_DATA['contacts']['email']}
Location: {RESUME_DATA['contacts']['location']}
LinkedIn: {RESUME_DATA['contacts']['linkedin']}
GitHub: {RESUME_DATA['contacts']['github']}

CAREER OBJECTIVE
{RESUME_DATA['about']}

EDUCATION
- M.Sc. Computer Science | Shrimati Indira Gandhi College, Tiruchirappalli (Bharathidasan University) | Pursuing | 2025–2027
- B.Sc. Computer Science | Valluvar College of Science and Management, Karur (Bharathidasan University) | 80% | 2022–2025
- HSC (12th) | Government Higher Secondary School | 74% | 2021–2022
- SSLC (10th) | Holy Madonna's Matriculation Higher Secondary School | 85% | 2019–2020

TECHNICAL SKILLS & TOOLS
- Frontend Development: HTML, CSS
- Programming Languages: Python, C, Java
- Database: SQL, MySQL
- Tools: MS Excel, MS Word, PowerPoint, Google Workspace, Power BI

PROJECTS
1. AI-Powered Resume Builder with Real-Time Feedback
   Built with Python, NLP, Machine Learning, and SQL for ATS-friendly resumes, real-time grammar/formatting feedback, skill gap analysis, and GitHub profile integration.
2. Student Management System
   Built with HTML, CSS, JavaScript, Python, and MySQL to add, update, view, and delete student records.

INTERNSHIP
- Future Infotech, Karur (May 2024 – June 2024) — E-Commerce Website
  Designed product browsing UI, product listing features, and shopping cart add/remove/review flow.

CERTIFICATIONS & ACHIEVEMENTS
- Naan Mudhalvan – Google Cloud Computing, Oracle (2024)
- State Level Inter Collegiate Technical Symposium – Code Debug (2025)
- Dakshina Bharat Hindi Prachar Sabha – Completed all levels
"""
    return PlainTextResponse(
        content=cv_text,
        media_type="text/plain; charset=utf-8",
        headers={"Content-Disposition": 'attachment; filename="Priyadharshini_S_Resume.txt"'}
    )