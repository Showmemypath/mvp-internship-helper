# AI-Powered Internship Assistant & LaTeX Resume Tailoring System
## Developer Presentation & Architecture Spec

This document structures the core concepts, system flows, feature mechanics, and visual layouts for the AI-Powered Internship Assistant. 

---

## 1. System Overview & Problem Statement
Applying for internships at volume is incredibly time-consuming and mentally exhausting. The key pain points are:
* **The "Black Box" ATS:** Resumes must be tailored per job description to pass automatic screenings, which requires manual customization.
* **Volume Searching Fatigue:** Scrolling through portals (e.g., Internshala) and filtering out bad-fit internships manually wastes hours.
* **Cluttered File Systems:** Tailoring resumes creates dozens of single-use PDF downloads that clutter the system.

**The Solution:** A local-first web application that scrapes job portals, filters listings against prioritized preferences, evaluates ATS alignment with custom weights, and provides a split-view IDE to tailor and compile LaTeX resumes on-the-fly using a local or API-based LLM.

```mermaid
graph TD
    A[Scrape/Fetch Jobs] --> B[Filter by Prioritized Preferences]
    B --> C[Evaluate ATS Scores with Custom Weights]
    C --> D[Render Dashboard & Internship Cards]
    D -->|User Selects Card| E[Interactive ATS Analysis View]
    E -->|User Requests Tailoring| F[RAG-Based Resume Tailoring Chat]
    F -->|Local LLM or API| G[Generate LaTeX Patches]
    G --> H[Compile PDF & Auto-Download to Managed Folder]
    H --> I[Add Application to SQLite Tracker]
```

---

## 2. Core Feature Specifications

### 2.1 Priority-Ordered Preference Filtering (The Likability Slider)
Traditional portals use binary filters (e.g., Remote OR On-site). This system uses **natural language preferences** structured into a prioritized list:

1. **Preference Parsing:** The LLM parses natural language (e.g., *"I want a Python developer job in Noida, paying at least 15k, but remote is preferred"*) into a structured JSON file:
   ```json
   [
     {"id": 1, "item": "Role: Python Developer", "importance": "high"},
     {"id": 2, "item": "Location: Remote", "importance": "high"},
     {"id": 3, "item": "Stipend: >= 15,000 INR", "importance": "medium"},
     {"id": 4, "item": "Location: Noida (if not remote)", "importance": "medium"},
     {"id": 5, "item": "Bonus: Free Lunch", "importance": "low"}
   ]
   ```
2. **Prioritized Slider Mechanism:** 
   * The slider range corresponds directly to the number of preferences ($N$). 
   * When the slider is at max ($N$), **all** items must match to get a 100% score.
   * As the user drags the slider down, items are dropped starting **from the bottom** (lowest priority first). This ensures that critical constraints (like "Remote" or "Python") are never excluded in favor of minor preferences (like "Free Lunch").
3. **Auto-Apply Debounce:** To prevent visual stuttering, filters automatically apply 2–3 seconds after the slider stops moving.

---

### 2.2 Customizable ATS Scoring Engine
ATS scores are calculated using a weighted average of five parameters, configurable by the user:

$$\text{ATS Score} = (w_1 \times K) + (w_2 \times S) + (w_3 \times E) + (w_4 \times C) + (w_5 \times F)$$

Where:
* **$K$ (Keywords Match - 50% default):** Frequency and relevance of job description terms.
* **$S$ (Skills Match - 25% default):** Comparison of requested skills vs. user skills (visualized as Green chips for match, Gray chips for missing).
* **$E$ (Experience Match - 15% default):** Matches roles/responsibilities section semantically (e.g., "5 out of 9 matches").
* **$C$ (Education/Certifications - 5% default):** Degree or certificate alignment checks.
* **$F$ (Formatting/Readability - 5% default):** Formatting check score returned by LLM.

#### Visual Breakdown:
When a user clicks a card, a visual drawer/modal opens:
* **A multi-colored circular progress ring:** Represents the categories contributing to the overall score.
* **Keyword Dropdowns:** Hides lists of matched/unmatched words under expandable arrows to minimize reading clutter.
* **Deficit Bar Chart:** A clean bar chart displaying the percentage of score *lost* in each category (helping the user target exactly what to add to pass).

---

### 2.3 Local LaTeX Resynthesizer (Claude-style Split Panel)
Instead of using complex PDF builders, the resume source code is kept in LaTeX to preserve highly professional typography.

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant AppServer
    participant LLM
    participant Compiler as Local pdflatex

    User->>Frontend: Request AI Tailoring
    Frontend->>AppServer: Send original resume.tex & Job Description
    AppServer->>LLM: Send tailored prompt (RAG Context)
    LLM-->>AppServer: Return Tailored LaTeX sections
    AppServer->>Compiler: Merge and compile PDF
    Compiler-->>AppServer: PDF generated
    AppServer-->>Frontend: Stream PDF preview to viewer
    
    User->>Frontend: Chat: "Only include my Master's degree"
    Frontend->>LLM: Instruction + current Education section LaTeX
    LLM-->>AppServer: Returns edited LaTeX segment only
    AppServer->>AppServer: Patch segment into source file
    AppServer->>Compiler: Re-compile
    Compiler-->>Frontend: Update PDF view
```

#### Key Technical Optimizations:
* **Incremental Diff Patching:** Instead of sending the entire 500-line LaTeX code back and forth (expensive and slow), the LLM is prompted to only edit specific sections (e.g., `\section{Education}`) and return the modified snippet. The application server patches the main `.tex` file with the returned snippet.
* **PDF Auto-Clean Queue:** The tailored resumes are saved to a dedicated output folder. The folder runs a FIFO queue: it retains only the 10 most recent resumes and automatically deletes older ones to prevent storage clutter.

---

### 2.4 Application Tracker & Duplicate Guard
* **Unique Key Generation:** Every job listing is hashed using its portal URL or primary metadata keys:
  $$\text{Key} = \text{MD5}(\text{URL} + \text{Company} + \text{Role})$$
* **SQLite Database:** Stores applied keys.
* **Exclusion List:** When dashboard listings are fetched, they are cross-referenced with the database. Applied listings are either filtered out or grayed out on the dashboard.
* **Trigger:** Clicking "Download Tailored PDF" or manually pressing the "Flag as Applied" checkbox commits the job key to the SQLite database.

---

## 3. UI Concept & Mockups

### 3.1 Dashboard UI Mockup
This view contains the scraping controls, the dynamic preference slider, and the list of internship cards with radial ATS match visualizers.

![Dashboard UI Concept](file:///C:/Users/fbase/.gemini/antigravity-ide/brain/4864fd6d-ebe7-4b43-9a20-e03e2a095169/dashboard_ui_concept_1783088705583.png)

---

### 3.2 Resume Tailoring IDE Mockup
A side-by-side workspace featuring the RAG-assisted chat interface on the left and the live compilation PDF viewer on the right.

![Resume Editor Concept](file:///C:/Users/fbase/.gemini/antigravity-ide/brain/4864fd6d-ebe7-4b43-9a20-e03e2a095169/resume_editor_concept_1783088717683.png)
