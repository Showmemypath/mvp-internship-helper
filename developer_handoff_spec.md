# Developer Hand-off Specification & Technical Requirements
## AI-Powered Internship Assistant & LaTeX Resume Resynthesizer

This document serves as the developer hand-off specification and requirements guide for the **AI-Powered Internship Assistant** project. It outlines the current state of the codebase, target architecture, functional requirements, API contracts, and a step-by-step implementation checklist for an incoming developer.

---

## 1. Project Overview & Architecture
The AI-Powered Internship Assistant is a local-first web application designed to optimize the internship application pipeline. It solves two primary friction points: **finding suitable jobs** based on multi-criteria priority preferences and **tailoring LaTeX resumes on-the-fly** to pass ATS (Applicant Tracking System) screening using local LLMs.

### System Architecture Diagram
```mermaid
graph TD
    subgraph Frontend [Client Browser]
        A[Dashboard & Preference Slider]
        B[ATS Score Config & Metrics Panel]
        C[RAG Chat IDE & Textarea Editor]
        D[PDF Live Render Previewer]
    end

    subgraph Backend [Local Express Server - Port 5000]
        E[API Router]
        F[(SQLite DB - applications.db)]
        G[LaTeX Compilation Engine]
        H[Temp Outbox builds/]
    end

    subgraph External [Local Machine & APIs]
        I[Ollama LLM Instance - Port 11434]
        J[Local pdflatex Compiler]
    end

    A -->|1. Fetch/Flag Applied| E
    B -->|2. Compute ATS Weights| A
    C -->|3. Send prompt & section text| E
    E -->|Write & Fetch logs| F
    E -->|Call Mistral model| I
    E -->|Execute pdflatex command| J
    J -->|Output PDF| H
    H -->|4. Stream preview PDF| D
```

---

## 2. Current Project State
The repository contains a working high-fidelity mockup web client and a backend server skeleton:
* **Frontend (`/mvp-web-app`):** Fully designed HTML/CSS UI showing the recommended cards, sliders, interactive charts, drawer panels, and resume workspace. Currently, data interactions are simulated on the client side using `localStorage` and `setTimeout`.
* **Backend (`/mvp-web-app/server.js`):** Express.js server blueprint containing SQLite tables initialization, local Ollama API prompt-routing, pdflatex execution pipelines, and a PDF file auto-cleaning queue.

> [!IMPORTANT]
> **The Developer's Core Mission:** Connect the client-side code (`app.js`) to the backend API endpoints (`server.js`), replace client mock simulations with real network HTTP requests, verify the local pdflatex shell commands, and integrate a real job listings fetcher/scraper.

---

## 3. Core Functional Requirements

### 3.1 Prioritized Preference Filtering ("Likability Slider")
* **Mechanism:** The user configures $N$ priority-ordered natural language preferences (e.g., 1. Role: Web Dev, 2. Remote, 3. Stipend >= 10k, 4. Tech: JS, 5. Duration <= 3 Months).
* **Slider Operation:** Range is integer $1$ to $N$. Dragging the slider down must exclude items **from the bottom of the list first** (lowest priority). Critical top-level items must never be dropped in favor of lower items.
* **Auto-Apply Debounce:** Apply filters automatically $1.5 - 2.0$ seconds after the slider stops moving.

### 3.2 Weighted ATS Score Engine
* **Formula:** Calculate matching score dynamically based on user-adjustable percentages:
  $$\text{ATS Score} = \frac{(w_1 \cdot K) + (w_2 \cdot S) + (w_3 \cdot E) + (w_4 \cdot C) + (w_5 \cdot F)}{\sum w_i}$$
* **Interactive UI:** Dynamic progress gauge ring (Green $\ge 80\%$, Yellow $60-79\%$, Red $< 60\%$) and deficit bar charts showing points lost in each category.

### 3.3 Side-by-Side LaTeX Workspace
* **Layout:** Left panel features a conversational chat agent; right panel features a LaTeX source text editor and a Live Compiled PDF viewer.
* **Incremental Diff Patching:** To optimize speed and token usage, the system prompts the LLM to output only the modified section of the resume (e.g. `\section*{Summary}`). The backend server extracts this snippet and patches it back into the master `.tex` file prior to compiling.
* **Storage Auto-Clean:** Maintain a maximum of 10 compiled PDF files inside the `builds/` output folder using a First-In-First-Out (FIFO) queue.

---

## 4. Backend API Contracts & Implementations

The Express backend serves on port `5000` (default) and executes shell tools on the local host.

### 4.1 Get Applied Listings
* **Endpoint:** `GET /api/applied`
* **Response:**
  ```json
  {
    "success": true,
    "data": [
      {
        "id": "internshala-001",
        "role": "Frontend Development Intern",
        "company": "PixelPerfect Solutions",
        "url": "https://internshala.com/...",
        "stipend": "15,000 INR / month",
        "applied_at": "2026-07-03 22:15:30"
      }
    ]
  }
  ```

### 4.2 Save New Application
* **Endpoint:** `POST /api/applied`
* **Body:**
  ```json
  {
    "id": "internshala-001",
    "role": "Frontend Development Intern",
    "company": "PixelPerfect Solutions",
    "url": "https://...",
    "stipend": "15,000 INR / month"
  }
  ```

### 4.3 Tailor Resume Section (Ollama Integration)
* **Endpoint:** `POST /api/tailor-resume`
* **Workflow:**
  1. Receives original resume LaTeX, the job description, user modification prompt, and target section.
  2. Submits structured prompt to local Ollama server running on `http://localhost:11434/api/generate` utilizing the `mistral` or `llama3` model.
  3. Receives tailored section. Matches section tags and merges back into the master LaTeX template.
  4. Returns the patched code.

### 4.4 Compile PDF
* **Endpoint:** `POST /api/compile-pdf`
* **Body:** `{ "latexCode": "\\documentclass...", "jobId": "internshala-001" }`
* **Shell Command executed by Backend:**
  `pdflatex -output-directory="builds" "builds/<temp_id>.tex"`
* **Cleanup:** Removes auxiliary files (`.aux`, `.log`, `.out`, `.tex`) and executes directory auto-cleaning logic.

---

## 5. Developer Implementation Checklist / Backlog

### Phase 1: Environment Setup
- [ ] Install **Node.js** (v18+ recommended) and run `npm init -y` inside `/mvp-web-app`.
- [ ] Install backend dependencies: `npm install express better-sqlite3 axios cors fs-extra`.
- [ ] Install local LLM engine **Ollama** and fetch model: `ollama pull mistral`.
- [ ] Install a LaTeX distribution on the local machine (**TeX Live** or **MiKTeX**) and ensure `pdflatex` is added to the system PATH.

### Phase 2: Frontend-Backend Integration
- [ ] In [app.js](file:///c:/Users/fbase/All_Antigravity_projects/resume-2-mvp/mvp-web-app/app.js), replace local storage databases with direct calls to `GET /api/applied` and `POST /api/applied`.
- [ ] Replace `triggerMockCompile` function in [app.js](file:///c:/Users/fbase/All_Antigravity_projects/resume-2-mvp/mvp-web-app/app.js#L493) with actual HTTP fetch POST requests to `/api/tailor-resume` and `/api/compile-pdf`.
- [ ] Connect the PDF Preview element (`#pdf-document-content` or iframe) to serve the PDF binary stream / static file URL served by `/builds/` endpoint.

### Phase 3: Verification & Robustness
- [ ] Handle server error fallbacks in the frontend (e.g. show warning banner if Ollama is not running locally).
- [ ] Validate SQLite table locking and prevent double-inserting duplicate job hashes (`MD5(URL + Company + Role)$`).
- [ ] Setup a script or cron parser to retrieve real internships feed (or scrape listings dynamically) and parse them to feed the `MOCK_INTERNSHIPS` data engine.

---

## 6. How to Run the Completed App

Once requirements are met, the project should start with the following commands:

```bash
# 1. Start the backend server (from /mvp-web-app)
node server.js

# 2. Serve the static frontend (from workspace root)
npx http-server mvp-web-app -p 3000
```
Then, access the app at `http://localhost:3000` with the local server running backend requests on `http://localhost:5000`.
