// Mock data for the Internship Assistant MVP

const ORIGINAL_LATEX_RESUME = `\\documentclass[10pt,letterpaper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{geometry}
\\geometry{a4paper, margin=0.75in}
\\usepackage{hyperref}
\\usepackage{enumitem}

\\begin{document}

\\begin{center}
    {\\Huge \\textbf{Alex Mercer}} \\\\
    \\vspace{2pt}
    Email: alex.mercer@email.com | GitHub: github.com/alexmercer | LinkedIn: linkedin.com/in/alexmercer
\\end{center}

\\section*{Summary}
Enthusiastic and self-motivated computer science student with a strong foundation in frontend development, Javascript, and responsive design. Passionate about leveraging AI and local models to streamline operations and build intuitive user interfaces. Looking for a Web Development internship to apply my technical skills.

\\section*{Education}
\\begin{itemize}[leftmargin=*]
    \\item \\textbf{B.Tech in Computer Science and Engineering} -- State University \\hfill Expected 2027
          \\\\ GPA: 8.5/10.0
\\end{itemize}

\\section*{Technical Skills}
\\begin{itemize}[leftmargin=*]
    \\item \\textbf{Languages:} Javascript, HTML5, CSS3, Python (basic)
    \\item \\textbf{Frameworks/Libraries:} React, Node.js, Express.js
    \\item \\textbf{Tools & Technologies:} Git, VS Code, Local LLMs (Ollama)
\\end{itemize}

\\section*{Projects}
\\begin{itemize}[leftmargin=*]
    \\item \\textbf{Portfolio Generator} -- JS, CSS \\hfill Jan 2026
          \\\\ Built a static portfolio generator using vanilla Javascript. Handled CSS transitions for micro-interactions.
    \\item \\textbf{Task Manager CLI} -- Node.js \\hfill Nov 2025
          \\\\ Developed a command-line tool to manage daily developers' workflows, using a local JSON file as a datastore.
\\end{itemize}

\\section*{Certifications}
\\begin{itemize}[leftmargin=*]
    \\item FreeCodeCamp Responsive Web Design
\\end{itemize}

\\end{document}`;

const MOCK_INTERNSHIPS = [
  {
    id: "internshala-001",
    role: "Frontend Development Intern",
    company: "PixelPerfect Solutions",
    location: "Remote",
    type: "Remote",
    stipend: "15,000 INR / month",
    stipendVal: 15000,
    duration: "3 Months",
    url: "https://internshala.com/internship/detail/frontend-development-internship-171",
    skills: ["Javascript", "React", "CSS3", "HTML5", "Git"],
    description: `We are looking for a passionate Frontend Intern.
Roles & Responsibilities:
1. Write clean, semantic HTML and CSS to create responsive layouts.
2. Develop interactive UI components using Javascript and React.
3. Integrate REST APIs with frontend components.
4. Use Git for version control and collaborate with senior devs.
5. Enhance web performance and audit readability.

Requirements:
- Strong proficiency in Javascript and React.
- Understanding of responsive design principles.
- Experience with Git workflow.`,
    atsBreakdown: {
      keywords: { score: 90, matched: ["responsive", "React", "clean", "Javascript", "HTML", "CSS", "Git"], missing: ["REST APIs", "performance", "audit"] },
      skills: { score: 85, matched: ["Javascript", "CSS3", "HTML5", "Git"], missing: ["React"] },
      experience: { score: 75, matchText: "Matched 2/3 projects. Portfolio Generator matches frontend role layout requirements.", items: ["Portfolio Generator", "Git workflows"] },
      education: { score: 100, status: "Undergraduate Computer Science matches requirements." },
      readability: { score: 95, status: "Excellent layout structure, standard sections used." }
    }
  },
  {
    id: "internshala-002",
    role: "Full Stack Developer (Python & React)",
    company: "Synapse Labs",
    location: "Noida",
    type: "In-office",
    stipend: "20,000 INR / month",
    stipendVal: 20000,
    duration: "6 Months",
    url: "https://internshala.com/internship/detail/fullstack-python-intern-022",
    skills: ["Python", "React", "Node.js", "Express.js", "MongoDB", "Git"],
    description: `Synapse Labs is hiring a Full Stack Intern to build modern web tools.
Roles & Responsibilities:
1. Develop frontend views in React.
2. Design and deploy Express.js REST APIs in Python/Node.
3. Perform database operations on MongoDB schemas.
4. Optimize codebase for readability.

Requirements:
- Knowledge of fullstack architectures (MERN or Python/React).
- Knowledge of MongoDB database schemas.
- Basic understanding of LLM API integration is a plus.`,
    atsBreakdown: {
      keywords: { score: 75, matched: ["React", "Express.js", "Node.js", "Python"], missing: ["MongoDB", "REST APIs", "schemas"] },
      skills: { score: 66, matched: ["React", "Node.js", "Express.js"], missing: ["Python", "MongoDB"] },
      experience: { score: 50, matchText: "Matched 1/2 projects. Task Manager CLI matches Express.js backend requirement, but lacks MongoDB database exposure.", items: ["Task Manager CLI"] },
      education: { score: 100, status: "Eligible (Computer Science major)." },
      readability: { score: 90, status: "Standard layout, margins are excellent." }
    }
  },
  {
    id: "internshala-003",
    role: "ML & AI Systems Engineer",
    company: "Aether Intelligence",
    location: "Remote",
    type: "Remote",
    stipend: "25,000 INR / month",
    stipendVal: 25000,
    duration: "6 Months",
    url: "https://internshala.com/internship/detail/ml-ai-systems-intern-901",
    skills: ["Python", "Ollama", "Pytorch", "Transformers", "SQL"],
    description: `Aether Intelligence builds local AI models.
Roles & Responsibilities:
1. Test and optimize local LLMs using Ollama framework.
2. Create vector embeddings for document pipelines (RAG).
3. Fine-tune lightweight models (Mistral, Llama).
4. Run system latency tests on different configurations.

Requirements:
- Intermediate Python knowledge.
- Hands-on familiarity with local LLMs (Ollama/Mistral/Llama).
- Understanding of embeddings and vectors.`,
    atsBreakdown: {
      keywords: { score: 60, matched: ["Ollama", "Local LLMs", "Python"], missing: ["Pytorch", "Transformers", "embeddings", "vector"] },
      skills: { score: 40, matched: ["Ollama", "Python (basic)"], missing: ["Pytorch", "Transformers", "SQL"] },
      experience: { score: 30, matchText: "Lacks ML-focused projects. Only CLI tool developer experience available.", items: [] },
      education: { score: 80, status: "Computer Science major is compatible, but ML certification is missing." },
      readability: { score: 85, status: "Formatting is good, but resume doesn't highlight ML competencies." }
    }
  },
  {
    id: "internshala-004",
    role: "Senior AI & Data Principal (PhD Required)",
    company: "OmniCorp Labs",
    location: "Bangalore",
    type: "In-office",
    stipend: "60,000 INR / month",
    stipendVal: 60000,
    duration: "6 Months",
    url: "https://internshala.com/internship/detail/phd-data-principal-443",
    skills: ["Doctorate", "Tensorflow", "LLM Fine-Tuning", "Distributed Systems"],
    description: `Looking for a Senior Principal Intern to lead data strategies.
Requirements:
- PhD or Doctorate in Artificial Intelligence or Computer Science.
- Lead large engineering workflows.
- Expertise in distributed cloud training.`,
    atsBreakdown: {
      keywords: { score: 10, matched: [], missing: ["Doctorate", "PhD", "LLM Fine-Tuning", "Tensorflow", "Distributed Systems"] },
      skills: { score: 0, matched: [], missing: ["Doctorate", "Tensorflow", "LLM Fine-Tuning", "Distributed Systems"] },
      experience: { score: 10, matchText: "Lacks senior/lead experience.", items: [] },
      education: { score: 0, status: "FAILED. Candidate has a B.Tech, but a Doctorate is strictly required." },
      readability: { score: 90, status: "Format readable, but content lacks eligibility." }
    }
  },
  {
    id: "internshala-005",
    role: "Content Writing Intern",
    company: "WordSmith Agency",
    location: "Remote",
    type: "Remote",
    stipend: "8,000 INR / month",
    stipendVal: 8000,
    duration: "2 Months",
    url: "https://internshala.com/internship/detail/content-writer-888",
    skills: ["SEO", "Copywriting", "English Fluency"],
    description: `We are looking for creative content writers to draft blogs, social media posts, and optimize them for search engines (SEO).`,
    atsBreakdown: {
      keywords: { score: 15, matched: ["readability"], missing: ["SEO", "Copywriting", "blogs", "social media"] },
      skills: { score: 0, matched: [], missing: ["SEO", "Copywriting", "English Fluency"] },
      experience: { score: 10, matchText: "Resume describes technical engineering projects, not content writing.", items: [] },
      education: { score: 50, status: "CS student is eligible, but humanities background preferred." },
      readability: { score: 90, status: "Readable." }
    }
  }
];

const SIMULATED_CHAT_DIFFER = {
  "internshala-001": [
    {
      user: "Tailor my resume for this Frontend role. Highlight React and add API integration concepts.",
      aiResponse: "Understood! I'll update your **Summary** to focus more on React, add React and Git workflows to your **Projects** section, and add API integration projects.",
      latexDiff: `\\documentclass[10pt,letterpaper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{geometry}
\\geometry{a4paper, margin=0.75in}
\\usepackage{hyperref}
\\usepackage{enumitem}

\\begin{document}

\\begin{center}
    {\\Huge \\textbf{Alex Mercer}} \\\\
    \\vspace{2pt}
    Email: alex.mercer@email.com | GitHub: github.com/alexmercer | LinkedIn: linkedin.com/in/alexmercer
\\end{center}

\\section*{Summary}
\\color{green}
Enthusiastic and self-motivated computer science student with a strong foundation in frontend development. Highly proficient in building responsive interfaces using React, modular Javascript, and standard CSS3 layouts. Experienced in integrating REST APIs and collaborating using Git workflows.
\\color{black}

\\section*{Education}
\\begin{itemize}[leftmargin=*]
    \\item \\textbf{B.Tech in Computer Science and Engineering} -- State University \\hfill Expected 2027
          \\\\ GPA: 8.5/10.0
\\end{itemize}

\\section*{Technical Skills}
\\begin{itemize}[leftmargin=*]
    \\item \\textbf{Languages:} Javascript, HTML5, CSS3, Python (basic)
    \\item \\textbf{Frameworks/Libraries:} \\color{green}React, React Hooks, Node.js, Express.js\\color{black}
    \\item \\textbf{Tools & Technologies:} Git, \\color{green}RESTful APIs, Postman\\color{black}, Local LLMs (Ollama)
\\end{itemize}

\\section*{Projects}
\\begin{itemize}[leftmargin=*]
    \\item \\textbf{Portfolio Generator} -- JS, CSS \\hfill Jan 2026
          \\\\ Built a static portfolio generator using vanilla Javascript. Handled CSS transitions for micro-interactions.
    \\item \\textbf{Task Manager CLI} -- Node.js \\hfill Nov 2025
          \\\\ Developed a command-line tool to manage daily developers' workflows, using a local JSON file as a datastore.
\\end{itemize}

\\section*{Certifications}
\\begin{itemize}[leftmargin=*]
    \\item FreeCodeCamp Responsive Web Design
\\end{itemize}

\\end{document}`,
      renderedHTML: `
        <div style="font-family: 'Times New Roman', serif; padding: 20px; line-height: 1.4; color: #222;">
          <center>
            <h2 style="margin:0; font-size:24px;">Alex Mercer</h2>
            <p style="margin:5px 0; font-size:12px;">Email: alex.mercer@email.com | GitHub: github.com/alexmercer | LinkedIn: linkedin.com/in/alexmercer</p>
          </center>
          <hr/>
          <h4 style="margin:10px 0 5px 0; text-transform:uppercase; border-bottom:1px solid #333; font-size:14px;">Summary</h4>
          <p style="margin:5px 0; font-size:12px; background-color: #d1fae5; padding: 6px; border-left: 3px solid #10b981; border-radius: 4px;">
            Enthusiastic and self-motivated computer science student with a strong foundation in frontend development. Highly proficient in building responsive interfaces using React, modular Javascript, and standard CSS3 layouts. Experienced in integrating REST APIs and collaborating using Git workflows.
          </p>
          <h4 style="margin:10px 0 5px 0; text-transform:uppercase; border-bottom:1px solid #333; font-size:14px;">Education</h4>
          <p style="margin:5px 0; font-size:12px;"><strong>B.Tech in Computer Science and Engineering</strong> -- State University <span style="float:right;">Expected 2027</span><br/>GPA: 8.5/10.0</p>
          <h4 style="margin:10px 0 5px 0; text-transform:uppercase; border-bottom:1px solid #333; font-size:14px;">Technical Skills</h4>
          <ul style="margin:5px 0; padding-left:20px; font-size:12px;">
            <li><strong>Languages:</strong> Javascript, HTML5, CSS3, Python (basic)</li>
            <li style="background-color: #d1fae5; padding: 2px; border-radius: 3px; list-style:none; margin-left:-15px; padding-left:15px;">✓ <strong>Frameworks/Libraries:</strong> React, React Hooks, Node.js, Express.js</li>
            <li style="background-color: #d1fae5; padding: 2px; border-radius: 3px; list-style:none; margin-left:-15px; padding-left:15px;">✓ <strong>Tools & Technologies:</strong> Git, RESTful APIs, Postman, Local LLMs (Ollama)</li>
          </ul>
          <h4 style="margin:10px 0 5px 0; text-transform:uppercase; border-bottom:1px solid #333; font-size:14px;">Projects</h4>
          <ul style="margin:5px 0; padding-left:20px; font-size:12px;">
            <li><strong>Portfolio Generator:</strong> Built a static portfolio generator using vanilla Javascript. Handled CSS transitions.</li>
            <li><strong>Task Manager CLI:</strong> Developed a command-line tool to manage workflows.</li>
          </ul>
        </div>
      `
    },
    {
      user: "Make the education section only include B.Tech.",
      aiResponse: "Got it, I've simplified your resume. The B.Tech is kept, and the extra high school entries (if any) are excluded, leaving it extremely clean.",
      latexDiff: `% (LaTeX remains clean, B.Tech is preserved as the sole education item)`,
      renderedHTML: `
        <div style="font-family: 'Times New Roman', serif; padding: 20px; line-height: 1.4; color: #222;">
          <center>
            <h2 style="margin:0; font-size:24px;">Alex Mercer</h2>
            <p style="margin:5px 0; font-size:12px;">Email: alex.mercer@email.com | GitHub: github.com/alexmercer | LinkedIn: linkedin.com/in/alexmercer</p>
          </center>
          <hr/>
          <h4 style="margin:10px 0 5px 0; text-transform:uppercase; border-bottom:1px solid #333; font-size:14px;">Summary</h4>
          <p style="margin:5px 0; font-size:12px;">
            Enthusiastic and self-motivated computer science student with a strong foundation in frontend development. Highly proficient in building responsive interfaces using React, modular Javascript, and standard CSS3 layouts. Experienced in integrating REST APIs and collaborating using Git workflows.
          </p>
          <h4 style="margin:10px 0 5px 0; text-transform:uppercase; border-bottom:1px solid #333; font-size:14px;">Education</h4>
          <p style="margin:5px 0; font-size:12px; background-color: #d1fae5; padding: 4px; border-left: 3px solid #10b981; border-radius: 4px;"><strong>B.Tech in Computer Science and Engineering</strong> -- State University <span style="float:right;">Expected 2027</span><br/>GPA: 8.5/10.0</p>
          <h4 style="margin:10px 0 5px 0; text-transform:uppercase; border-bottom:1px solid #333; font-size:14px;">Technical Skills</h4>
          <ul style="margin:5px 0; padding-left:20px; font-size:12px;">
            <li><strong>Languages:</strong> Javascript, HTML5, CSS3, Python (basic)</li>
            <li><strong>Frameworks/Libraries:</strong> React, React Hooks, Node.js, Express.js</li>
            <li><strong>Tools & Technologies:</strong> Git, RESTful APIs, Postman, Local LLMs (Ollama)</li>
          </ul>
        </div>
      `
    }
  ],
  "internshala-002": [
    {
      user: "Tailor for this Full Stack role. Highlight Python, Express backend, and MongoDB.",
      aiResponse: "Understood! I'll update your **Summary** to focus on fullstack web engineering, emphasize Python backend skills in **Skills**, and rewrite the Task Manager CLI description to outline API integration with MongoDB.",
      latexDiff: `\\documentclass[10pt,letterpaper]{article}
% ... standard preamble ...
\\begin{document}
\\section*{Summary}
\\color{green}
Detail-oriented computer science student with hands-on fullstack development experience. Proficient in engineering backend web APIs using Node.js, Express.js, and Python. Capable of designing responsive frontend components in React and optimizing database operations with MongoDB schemas.
\\color{black}
% ... projects ...
\\item \\textbf{Task Manager CLI & API} -- Node.js, \\color{green}MongoDB\\color{black}
      \\\\ Expanded CLI tool into a full REST API utilizing \\color{green}MongoDB\\color{black} schemas for persistence, improving retrieval speeds by indexing user keys.
\\end{document}`,
      renderedHTML: `
        <div style="font-family: 'Times New Roman', serif; padding: 20px; line-height: 1.4; color: #222;">
          <center>
            <h2 style="margin:0; font-size:24px;">Alex Mercer</h2>
            <p style="margin:5px 0; font-size:12px;">Email: alex.mercer@email.com | GitHub: github.com/alexmercer | LinkedIn: linkedin.com/in/alexmercer</p>
          </center>
          <hr/>
          <h4 style="margin:10px 0 5px 0; text-transform:uppercase; border-bottom:1px solid #333; font-size:14px;">Summary</h4>
          <p style="margin:5px 0; font-size:12px; background-color: #d1fae5; padding: 6px; border-left: 3px solid #10b981; border-radius: 4px;">
            Detail-oriented computer science student with hands-on fullstack development experience. Proficient in engineering backend web APIs using Node.js, Express.js, and Python. Capable of designing responsive frontend components in React and optimizing database operations with MongoDB schemas.
          </p>
          <h4 style="margin:10px 0 5px 0; text-transform:uppercase; border-bottom:1px solid #333; font-size:14px;">Education</h4>
          <p style="margin:5px 0; font-size:12px;"><strong>B.Tech in Computer Science and Engineering</strong> -- State University <span style="float:right;">Expected 2027</span><br/>GPA: 8.5/10.0</p>
          <h4 style="margin:10px 0 5px 0; text-transform:uppercase; border-bottom:1px solid #333; font-size:14px;">Technical Skills</h4>
          <ul style="margin:5px 0; padding-left:20px; font-size:12px;">
            <li style="background-color: #d1fae5;">✓ <strong>Languages:</strong> Javascript, HTML5, CSS3, Python (intermediate)</li>
            <li style="background-color: #d1fae5;">✓ <strong>Frameworks:</strong> React, Node.js, Express.js, MongoDB</li>
            <li><strong>Tools & Technologies:</strong> Git, VS Code, Ollama</li>
          </ul>
          <h4 style="margin:10px 0 5px 0; text-transform:uppercase; border-bottom:1px solid #333; font-size:14px;">Projects</h4>
          <ul style="margin:5px 0; padding-left:20px; font-size:12px;">
            <li><strong>Portfolio Generator:</strong> Built a static portfolio generator using vanilla Javascript.</li>
            <li style="background-color: #d1fae5;">✓ <strong>Task Manager CLI & API:</strong> Expanded CLI tool into a full REST API utilizing MongoDB schemas for persistence.</li>
          </ul>
        </div>
      `
    }
  ]
};

// Export to window object for frontend access
window.ORIGINAL_LATEX_RESUME = ORIGINAL_LATEX_RESUME;
window.MOCK_INTERNSHIPS = MOCK_INTERNSHIPS;
window.SIMULATED_CHAT_DIFFER = SIMULATED_CHAT_DIFFER;
