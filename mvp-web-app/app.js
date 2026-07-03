// App state and interactive logic for the AI Internship Assistant MVP

// 1. Initial State
let appliedJobs = [];
let dbApplications = [];
let currentSliderVal = 5;
let activeJob = null;
let chatHistory = {}; // Store message history per job id
let currentLatexCode = window.ORIGINAL_LATEX_RESUME;

// Weights for ATS calculation
const weights = {
  keywords: 50,
  skills: 20,
  experience: 15,
  education: 10,
  formatting: 5
};

// Fixed list of 5 prioritized preferences
const PREFERENCES = [
  { id: 1, text: "Role: Software/Web Developer", check: (job) => job.role.toLowerCase().includes("develop") || job.role.toLowerCase().includes("engineer"), priority: "high" },
  { id: 2, text: "Work Mode: Remote", check: (job) => job.type === "Remote", priority: "high" },
  { id: 3, text: "Stipend: >= 10,000 INR", check: (job) => job.stipendVal >= 10000, priority: "medium" },
  { id: 4, text: "Core Tech: Javascript or Python", check: (job) => job.skills.includes("Javascript") || job.skills.includes("Python"), priority: "medium" },
  { id: 5, text: "Duration: 3 Months or less", check: (job) => parseInt(job.duration) <= 3, priority: "low" }
];

// Fetch applied jobs list from server database
async function fetchAppliedJobsFromServer() {
  try {
    const res = await fetch('/api/applied');
    const result = await res.json();
    if (result.success) {
      dbApplications = result.data;
      appliedJobs = dbApplications.map(app => app.id);
    }
  } catch (err) {
    console.error('Failed to fetch from backend API, using local storage fallback.', err);
    appliedJobs = JSON.parse(localStorage.getItem('applied_jobs')) || [];
    dbApplications = JSON.parse(localStorage.getItem('sqlite_db_applications')) || [];
  }
}

// Initialize UI
document.addEventListener('DOMContentLoaded', async () => {
  lucide.createIcons();
  
  // Render preferences sidebar list
  renderPreferenceTags();
  
  // Load database tracker logs
  await fetchAppliedJobsFromServer();
  
  // Render Dashboard
  filterAndRenderJobs();
  
  // Render SQLite applied tracker logs
  renderTrackerList();

  // Setup Event Listeners
  setupEventListeners();
});

// ==========================================
// 2. SIDEBAR PREFERENCES SLIDER
// ==========================================

function renderPreferenceTags() {
  const container = document.getElementById('preference-tags');
  container.innerHTML = '';

  PREFERENCES.forEach((pref, idx) => {
    const isExcluded = idx >= currentSliderVal;
    const item = document.createElement('div');
    item.className = `priority-item ${isExcluded ? 'disabled' : ''}`;
    item.innerHTML = `
      <span>${pref.text}</span>
      <span class="priority-level ${pref.priority}">${pref.priority}</span>
    `;
    container.appendChild(item);
  });

  document.getElementById('slider-count').innerText = `${currentSliderVal} / 5 Items`;
}

// Debounce timer for slider filtering
let sliderDebounceTimer = null;

function handleSliderChange(val) {
  currentSliderVal = parseInt(val);
  
  // 1. Immediately update visual tags (cross-out excluded ones)
  renderPreferenceTags();
  
  // 2. Debounce the filter update (1.5 seconds) to simulate calculations
  const statsEl = document.getElementById('dashboard-stats');
  statsEl.innerHTML = `<span style="color: var(--accent-indigo);"><i data-lucide="loader" class="spinner" style="display:inline-block; width:12px; height:12px; margin-right:4px;"></i> Applying preference filters...</span>`;
  lucide.createIcons();

  clearTimeout(sliderDebounceTimer);
  sliderDebounceTimer = setTimeout(() => {
    filterAndRenderJobs();
  }, 1200);
}

// ==========================================
// 3. ATS WEIGHTS AND FORMULA ENGINE
// ==========================================

function calculateATSScore(job) {
  const kwScore = job.atsBreakdown.keywords.score;
  const skScore = job.atsBreakdown.skills.score;
  const exScore = job.atsBreakdown.experience.score;
  const edScore = job.atsBreakdown.education.score;
  const frScore = job.atsBreakdown.readability.score;

  // Normalized weights
  const totalWeight = weights.keywords + weights.skills + weights.experience + weights.education + weights.formatting;
  if (totalWeight === 0) return 0;

  const score = (
    (kwScore * weights.keywords) +
    (skScore * weights.skills) +
    (exScore * weights.experience) +
    (edScore * weights.education) +
    (frScore * weights.formatting)
  ) / totalWeight;

  return Math.round(score);
}

function handleWeightChange(id, val) {
  weights[id] = parseInt(val);
  
  const mapKey = {
    keywords: 'kw',
    skills: 'sk',
    experience: 'ex',
    education: 'ed',
    formatting: 'fr'
  };
  
  document.getElementById(`wt-${mapKey[id]}-val`).innerText = val;
  
  // Recalculate dashboard cards scores and update modal if active
  filterAndRenderJobs();
  if (activeJob) {
    updateModal(activeJob);
  }
}

// ==========================================
// 4. RENDERING JOBS
// ==========================================

function filterAndRenderJobs() {
  const grid = document.getElementById('jobs-grid');
  grid.innerHTML = '';

  // Get active preferences based on slider value
  const activePrefs = PREFERENCES.slice(0, currentSliderVal);

  // Filter jobs: must match at least 50% of the active preferences
  const filteredJobs = window.MOCK_INTERNSHIPS.filter(job => {
    let matchCount = 0;
    activePrefs.forEach(pref => {
      if (pref.check(job)) matchCount++;
    });
    
    // Safety check: if no active preferences (slider = 0), allow all
    if (activePrefs.length === 0) return true;
    
    const matchRatio = matchCount / activePrefs.length;
    return matchRatio >= 0.5; // at least 50% match
  });

  // Render cards
  filteredJobs.forEach(job => {
    const score = calculateATSScore(job);
    const isApplied = appliedJobs.includes(job.id);
    
    // Choose color theme based on score
    let scoreColor = 'var(--danger)';
    if (score >= 80) scoreColor = 'var(--success)';
    else if (score >= 60) scoreColor = 'var(--warning)';

    // Conic gradient stroke-dashoffset matching the percentage
    const dashOffset = 100 - score;

    const card = document.createElement('div');
    card.className = `job-card ${isApplied ? 'applied' : ''}`;
    card.onclick = () => openATSModal(job);
    
    card.innerHTML = `
      <div class="job-card-header">
        <div>
          <div class="job-role">${job.role}</div>
          <div class="job-company">${job.company}</div>
        </div>
        
        <div class="ats-gauge" title="ATS Score: ${score}%">
          <svg viewBox="0 0 36 36">
            <circle class="bg-ring" cx="18" cy="18" r="15.915"></circle>
            <circle class="score-ring" cx="18" cy="18" r="15.915" 
                    stroke="${scoreColor}" 
                    stroke-dasharray="100" 
                    stroke-dashoffset="${dashOffset}"></circle>
          </svg>
          <span class="ats-gauge-val" style="color: ${scoreColor};">${score}%</span>
        </div>
      </div>

      <div class="job-meta">
        <div class="job-meta-item">
          <i data-lucide="map-pin" style="width:13px; height:13px;"></i>
          <span>${job.location} (${job.type})</span>
        </div>
        <div class="job-meta-item">
          <i data-lucide="dollar-sign" style="width:13px; height:13px;"></i>
          <span>${job.stipend}</span>
        </div>
        <div class="job-meta-item">
          <i data-lucide="calendar" style="width:13px; height:13px;"></i>
          <span>Duration: ${job.duration}</span>
        </div>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto;">
        <div class="job-skills">
          ${job.skills.slice(0, 3).map(s => `<span class="skill-tag">${s}</span>`).join('')}
          ${job.skills.length > 3 ? `<span class="skill-tag">+${job.skills.length - 3}</span>` : ''}
        </div>
        ${isApplied ? `<span class="applied-badge"><i data-lucide="check" style="width:10px; height:10px; display:inline-block; margin-right:2px; vertical-align:middle;"></i>Applied</span>` : ''}
      </div>
    `;
    grid.appendChild(card);
  });

  // Update statistics text
  const totalCount = window.MOCK_INTERNSHIPS.length;
  const filteredCount = filteredJobs.length;
  document.getElementById('dashboard-stats').innerText = 
    `Displaying ${filteredCount} of ${totalCount} internships matching your active preference threshold.`;

  lucide.createIcons();
}

// ==========================================
// 5. DETAIL ATS ANALYZER MODAL DRAWER
// ==========================================

function openATSModal(job) {
  activeJob = job;
  updateModal(job);
  
  document.getElementById('ats-modal').classList.add('open');
  document.getElementById('modal-backdrop').classList.add('open');
}

function updateModal(job) {
  const score = calculateATSScore(job);
  const isApplied = appliedJobs.includes(job.id);

  // Setup basics
  document.getElementById('modal-job-title').innerText = job.role;
  document.getElementById('modal-company').innerText = job.company;
  document.getElementById('modal-score-value').innerText = `${score}%`;

  const ring = document.getElementById('modal-score-ring');
  let scoreColor = 'var(--danger)';
  let assessment = 'Lacking alignment. Passing ATS screening is unlikely without optimization.';
  
  if (score >= 80) {
    scoreColor = 'var(--success)';
    assessment = 'Excellent match! High probability of passing the ATS automatic screening stage.';
  } else if (score >= 60) {
    scoreColor = 'var(--warning)';
    assessment = 'Moderate match. Good chance of passing, but tailoring specific keywords is recommended.';
  }
  
  ring.setAttribute('stroke', scoreColor);
  ring.setAttribute('stroke-dashoffset', 100 - score);
  document.getElementById('modal-score-assessment').innerText = assessment;

  // Flag Applied button state
  const flagBtn = document.getElementById('btn-flag-applied');
  if (isApplied) {
    flagBtn.innerHTML = `<i data-lucide="check"></i> Applied`;
    flagBtn.className = "btn btn-secondary";
    flagBtn.disabled = true;
  } else {
    flagBtn.innerHTML = `<i data-lucide="check-square"></i> Flag Applied`;
    flagBtn.className = "btn btn-secondary";
    flagBtn.disabled = false;
  }

  // Keywords Section
  document.getElementById('acc-kw-score').innerText = `${job.atsBreakdown.keywords.score}%`;
  const kwContainer = document.getElementById('modal-keywords-chips');
  kwContainer.innerHTML = '';
  job.atsBreakdown.keywords.matched.forEach(kw => {
    kwContainer.innerHTML += `<span class="chip match"><i data-lucide="check" style="width:10px; height:10px;"></i>${kw}</span>`;
  });
  job.atsBreakdown.keywords.missing.forEach(kw => {
    kwContainer.innerHTML += `<span class="chip missing"><i data-lucide="x" style="width:10px; height:10px;"></i>${kw}</span>`;
  });

  // Skills Section
  document.getElementById('acc-sk-score').innerText = `${job.atsBreakdown.skills.score}%`;
  const skContainer = document.getElementById('modal-skills-chips');
  skContainer.innerHTML = '';
  job.skills.forEach(skill => {
    const isMatched = job.atsBreakdown.skills.matched.includes(skill);
    skContainer.innerHTML += `<span class="chip ${isMatched ? 'match' : 'missing'}">${skill}</span>`;
  });

  // Experience & Education
  document.getElementById('acc-ex-score').innerText = `${job.atsBreakdown.experience.score}%`;
  document.getElementById('modal-experience-text').innerText = job.atsBreakdown.experience.matchText;
  
  document.getElementById('acc-ed-score').innerText = `${job.atsBreakdown.education.score}%`;
  document.getElementById('modal-education-text').innerText = job.atsBreakdown.education.status;

  // Render Deficit Bar Chart
  const deficitBars = document.getElementById('deficit-bars');
  deficitBars.innerHTML = '';
  
  const categories = [
    { label: 'Keyword Density', score: job.atsBreakdown.keywords.score, wt: weights.keywords },
    { label: 'Skills Correlation', score: job.atsBreakdown.skills.score, wt: weights.skills },
    { label: 'Experience Mapping', score: job.atsBreakdown.experience.score, wt: weights.experience },
    { label: 'Education Prerequisites', score: job.atsBreakdown.education.score, wt: weights.education },
    { label: 'Formatting & Layout', score: job.atsBreakdown.readability.score, wt: weights.formatting }
  ];

  const totalWeight = weights.keywords + weights.skills + weights.experience + weights.education + weights.formatting;

  categories.forEach(cat => {
    // Deficit represents the proportional score lost based on its weight
    const rawDeficit = 100 - cat.score;
    const weightedDeficit = Math.round((rawDeficit * cat.wt) / totalWeight);

    deficitBars.innerHTML += `
      <div class="deficit-bar-row">
        <div class="deficit-bar-label">
          <span>${cat.label} (Weight: ${cat.wt}%)</span>
          <span style="font-weight:600; color: var(--danger);">${weightedDeficit}% Loss</span>
        </div>
        <div class="deficit-bar-track">
          <div class="deficit-bar-fill" style="width: ${rawDeficit}%"></div>
        </div>
      </div>
    `;
  });

  lucide.createIcons();
}

function closeATSModal() {
  document.getElementById('ats-modal').classList.remove('open');
  document.getElementById('modal-backdrop').classList.remove('open');
  activeJob = null;
}

function toggleAccordion(id) {
  const panel = document.getElementById(id);
  if (panel.style.display === 'none' || !panel.style.display) {
    panel.style.display = 'block';
  } else {
    panel.style.display = 'none';
  }
}

// ==========================================
// 6. SQLITE LOCAL DATABASE MOCK TRACKER
// ==========================================

async function flagJobAsApplied(job) {
  if (!appliedJobs.includes(job.id)) {
    // 1. Optimistic UI update: add to memory and local cache
    appliedJobs.push(job.id);
    dbApplications.unshift({
      id: job.id,
      role: job.role,
      company: job.company,
      stipend: job.stipend,
      appliedAt: new Date().toLocaleString()
    });

    localStorage.setItem('applied_jobs', JSON.stringify(appliedJobs));
    localStorage.setItem('sqlite_db_applications', JSON.stringify(dbApplications));

    filterAndRenderJobs();
    renderTrackerList();
    updateModal(job);
    triggerConfetti();

    // 2. Persist to Express backend
    try {
      await fetch('/api/applied', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: job.id,
          role: job.role,
          company: job.company,
          url: job.url || '',
          stipend: job.stipend
        })
      });
      // Re-fetch database status to synchronize timing values
      await fetchAppliedJobsFromServer();
      renderTrackerList();
    } catch (err) {
      console.error('Failed to log application to database', err);
    }
  }
}

function renderTrackerList() {
  const list = document.getElementById('tracker-list');
  const dbTracker = dbApplications;

  if (!dbTracker || dbTracker.length === 0) {
    list.innerHTML = `
      <div style="font-size: 11px; color: var(--text-muted); text-align: center; margin-top: 30px;">
        No applications logged in SQL database.
      </div>
    `;
    return;
  }

  list.innerHTML = '';
  dbTracker.forEach(app => {
    const displayTime = app.applied_at || app.appliedAt || 'Just now';
    list.innerHTML += `
      <div class="tracker-item">
        <div class="tracker-item-head">
          <span style="color:var(--accent-indigo); font-weight:600;">${app.role}</span>
          <span class="applied-badge" style="font-size: 8px;">Applied</span>
        </div>
        <div class="tracker-item-company">${app.company} | ${app.stipend}</div>
        <div class="tracker-item-time">Logged: ${displayTime}</div>
      </div>
    `;
  });
}

async function clearAppliedDatabase() {
  appliedJobs = [];
  dbApplications = [];
  localStorage.removeItem('applied_jobs');
  localStorage.removeItem('sqlite_db_applications');
  
  filterAndRenderJobs();
  renderTrackerList();

  try {
    await fetch('/api/applied', { method: 'DELETE' });
    await fetchAppliedJobsFromServer();
    renderTrackerList();
  } catch (err) {
    console.error('Failed to clear database on server', err);
  }
}

// ==========================================
// 7. CLAUDE-STYLE RESUME TAILORING WORKSPACE
// ==========================================

function openWorkspace() {
  closeATSModal();
  document.getElementById('tailor-workspace').classList.add('open');
  
  // Set baseline LaTeX and baseline preview
  currentLatexCode = window.ORIGINAL_LATEX_RESUME;
  document.getElementById('latex-editor').value = currentLatexCode;
  
  // Clear old downloads attributes
  const downloadBtn = document.getElementById('btn-download-pdf');
  downloadBtn.removeAttribute('data-download-url');
  downloadBtn.removeAttribute('data-file-name');

  // Compile LaTeX right away to show initial preview
  runTailoringAndCompile();

  // Initialize Chat history
  const chatContainer = document.getElementById('chat-messages');
  chatContainer.innerHTML = '';
  
  // Setup default conversation starting points based on the activeJob
  const introMsg = `
    Hello Alex! I have analyzed the **${activeJob.role}** role at **${activeJob.company}**. 
    <br/><br/>
    The ATS match score is currently **${calculateATSScore(activeJob)}%**. To increase this score:
    <ul>
      <li>Rewrite your **Summary** to outline React components & API endpoints.</li>
      <li>Modify your **Technical Skills** to highlight Git workflows & React libraries.</li>
    </ul>
    Tell me what you would like to edit first, or say: <em>"Tailor my resume for this role."</em>
  `;
  appendChatMessage('ai', introMsg);
}

function closeWorkspace() {
  document.getElementById('tailor-workspace').classList.remove('open');
}

function appendChatMessage(sender, text) {
  const container = document.getElementById('chat-messages');
  const msg = document.createElement('div');
  msg.className = `message ${sender}`;
  msg.innerHTML = text;
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
}

function handleSendMessage() {
  const input = document.getElementById('chat-text');
  const userText = input.value.trim();
  if (!userText) return;

  // Append user message
  appendChatMessage('user', userText);
  input.value = '';

  // Trigger real tailoring API compilation
  runTailoringAndCompile(userText);
}

async function runTailoringAndCompile(userRequest = null, targetSection = 'Summary') {
  const loader = document.getElementById('compiler-loader');
  const logEl = document.getElementById('compiler-log');
  
  loader.classList.add('active');
  logEl.innerHTML = `[OLLAMA] Calling local endpoint at http://localhost:11434...`;

  let latexToCompile = currentLatexCode;

  // 1. If there's an editing request, query Ollama tailoring API
  if (userRequest) {
    try {
      const response = await fetch('/api/tailor-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          originalLatex: currentLatexCode,
          jobDescription: activeJob.description,
          userRequest: userRequest,
          targetSection: targetSection
        })
      });
      const data = await response.json();
      if (data.success && data.patchedLatex) {
        latexToCompile = data.patchedLatex;
        currentLatexCode = latexToCompile;
        document.getElementById('latex-editor').value = currentLatexCode;
        logEl.innerHTML += `<br/>[OLLAMA] Patched LaTeX section updated.`;
      } else {
        throw new Error(data.message || 'Ollama returned success: false');
      }
    } catch (err) {
      console.warn('Ollama tailoring failed, falling back to simulated tailoring', err);
      logEl.innerHTML += `<br/><span style="color:var(--warning);">[OLLAMA Warn] Local LLM connection failed. Using client-side simulation...</span>`;
      
      const simReplies = window.SIMULATED_CHAT_DIFFER[activeJob.id] || [];
      let matchedSim = simReplies[0];
      if (userRequest.toLowerCase().includes("education") || userRequest.toLowerCase().includes("b.tech")) {
        matchedSim = simReplies.find(r => r.user.toLowerCase().includes("education")) || simReplies[0];
      }
      
      if (matchedSim) {
        latexToCompile = matchedSim.latexDiff;
        currentLatexCode = latexToCompile;
        document.getElementById('latex-editor').value = currentLatexCode;
        appendChatMessage('ai', matchedSim.aiResponse + "<br/><br/><em>[Simulation Fallback] Changes are highlighted in green in the PDF preview!</em>");
      } else {
        appendChatMessage('ai', "I have completed tailoring your resume template (Simulation Fallback).");
      }
    }
  }

  // 2. Call PDF compilation API
  logEl.innerHTML += `<br/>[pdflatex] Running PDF compilation on backend...`;
  try {
    const compileRes = await fetch('/api/compile-pdf', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        latexCode: latexToCompile,
        jobId: activeJob ? activeJob.id : 'resume'
      })
    });
    const compileData = await compileRes.json();
    if (compileData.success && compileData.downloadUrl) {
      logEl.innerHTML += `<br/>[pdflatex] Compilation successful.`;
      
      // Update download button values
      const downloadBtn = document.getElementById('btn-download-pdf');
      downloadBtn.setAttribute('data-download-url', compileData.downloadUrl);
      downloadBtn.setAttribute('data-file-name', compileData.fileName);
      
      // Render preview using PDF download URL
      const previewContainer = document.getElementById('pdf-document-content');
      previewContainer.innerHTML = `<iframe src="${compileData.downloadUrl}" style="width: 100%; height: 100%; border: none;"></iframe>`;
      
      if (userRequest && !logEl.innerHTML.includes('Simulation')) {
        appendChatMessage('ai', `Successfully tailored resume for **${activeJob.role}** and compiled PDF!`);
      }
    } else {
      throw new Error(compileData.message || 'Compilation failed');
    }
  } catch (err) {
    console.warn('PDF Compilation failed, falling back to simulated HTML preview', err);
    logEl.innerHTML += `<br/><span style="color:var(--danger);">[pdflatex Error] pdflatex not found on host. Falling back to local HTML preview...</span>`;
    
    setTimeout(() => {
      const previewContainer = document.getElementById('pdf-document-content');
      const simReplies = window.SIMULATED_CHAT_DIFFER[activeJob ? activeJob.id : ''] || [];
      const matchedSim = userRequest ? (simReplies.find(r => userRequest.toLowerCase().includes("education") || userRequest.toLowerCase().includes("b.tech")) || simReplies[0]) : null;
      
      if (matchedSim) {
        previewContainer.innerHTML = matchedSim.renderedHTML;
      } else {
        previewContainer.innerHTML = `
          <div style="font-family: 'Times New Roman', serif; padding: 20px; line-height: 1.4; color: #222;">
            <center>
              <h2 style="margin:0; font-size: 24px;">Alex Mercer</h2>
              <p style="margin:5px 0; font-size:12px;">Email: alex.mercer@email.com | GitHub: github.com/alexmercer | LinkedIn: linkedin.com/in/alexmercer</p>
            </center>
            <hr/>
            <h4 style="margin:10px 0 5px 0; text-transform:uppercase; border-bottom:1px solid #333; font-size: 14px;">Summary</h4>
            <p style="margin:5px 0; font-size:12px;">
              Enthusiastic and self-motivated computer science student with a strong foundation in frontend development, Javascript, and responsive design. Passionate about leveraging AI and local models to streamline operations.
            </p>
            <h4 style="margin:10px 0 5px 0; text-transform:uppercase; border-bottom:1px solid #333; font-size: 14px;">Education</h4>
            <p style="margin:5px 0; font-size:12px;"><strong>B.Tech in Computer Science and Engineering</strong> -- State University <span style="float:right;">Expected 2027</span><br/>GPA: 8.5/10.0</p>
          </div>
        `;
      }
      loader.classList.remove('active');
    }, 1000);
    return;
  }

  setTimeout(() => {
    loader.classList.remove('active');
  }, 1000);
}

function handleDownloadPDF() {
  if (!activeJob) return;
  
  const downloadBtn = document.getElementById('btn-download-pdf');
  const realUrl = downloadBtn.getAttribute('data-download-url');
  const realFileName = downloadBtn.getAttribute('data-file-name');

  if (realUrl) {
    // Perform browser download trigger
    const link = document.createElement('a');
    link.href = realUrl;
    link.download = realFileName || 'resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Log as applied
    flagJobAsApplied(activeJob);
  } else {
    // Fallback simulation mode
    const randomHash = Math.floor(Math.random() * 900000) + 100000;
    const fileName = `Alex_Mercer_Resume_Tailored_${randomHash}.pdf`;
    
    alert(`📥 FILE DOWNLOADED SUCCESSFULLY (Simulation Fallback)!\n\nSaved to: C:\\Users\\fbase\\Downloads\\${fileName}\n\n[Auto-Cleaner Queue Task]: Outbox builds directory has 3 files (max 10 limit). No files deleted.`);
    flagJobAsApplied(activeJob);
  }
}

// ==========================================
// 8. UTILITY AND DECORATION FUNCTIONS
// ==========================================

function setupEventListeners() {
  // Preference Slider
  const slider = document.getElementById('pref-slider');
  slider.addEventListener('input', (e) => handleSliderChange(e.target.value));

  // ATS weights inputs
  document.getElementById('wt-keywords').addEventListener('input', (e) => handleWeightChange('keywords', e.target.value));
  document.getElementById('wt-skills').addEventListener('input', (e) => handleWeightChange('skills', e.target.value));
  document.getElementById('wt-experience').addEventListener('input', (e) => handleWeightChange('experience', e.target.value));
  document.getElementById('wt-education').addEventListener('input', (e) => handleWeightChange('education', e.target.value));
  document.getElementById('wt-formatting').addEventListener('input', (e) => handleWeightChange('formatting', e.target.value));

  // Close modal
  document.getElementById('btn-close-modal').addEventListener('click', closeATSModal);
  document.getElementById('modal-backdrop').addEventListener('click', closeATSModal);

  // Applied Flag button in modal
  document.getElementById('btn-flag-applied').addEventListener('click', () => {
    if (activeJob) flagJobAsApplied(activeJob);
  });

  // Open & Close Workspace
  document.getElementById('btn-open-workspace').addEventListener('click', openWorkspace);
  document.getElementById('btn-close-workspace').addEventListener('click', closeWorkspace);

  // Reset database tracker
  document.getElementById('btn-reset-applied').addEventListener('click', clearAppliedDatabase);

  // Chat send buttons
  document.getElementById('btn-send-chat').addEventListener('click', handleSendMessage);
  document.getElementById('chat-text').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSendMessage();
  });

  // Download PDF
  document.getElementById('btn-download-pdf').addEventListener('click', handleDownloadPDF);
}

// Confetti animation canvas simulator
function triggerConfetti() {
  const container = document.body;
  const colors = ['#6366f1', '#10b981', '#fbbf24', '#f87171'];
  
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    p.style.position = 'fixed';
    p.style.width = '6px';
    p.style.height = '6px';
    p.style.borderRadius = '50%';
    p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.top = '100vh';
    p.style.zIndex = '999';
    p.style.transition = 'transform 2s cubic-bezier(0.1, 0.8, 0.3, 1), opacity 2s ease';
    
    container.appendChild(p);
    
    // Trigger animation
    setTimeout(() => {
      const angle = (Math.random() - 0.5) * 40; // deg
      const dist = Math.random() * 200 + 400; // px
      p.style.transform = `translate(${angle}px, -${dist}px)`;
      p.style.opacity = '0';
    }, 20);

    // Delete node
    setTimeout(() => p.remove(), 2100);
  }
}

// Global accordions controller
window.toggleAccordion = toggleAccordion;
