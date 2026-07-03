/**
 * AI Internship Assistant - Express.js Backend Blueprint
 * 
 * NOTE: This is a placeholder backend specification code.
 * Your developer friend can use this file as the structural blueprint
 * to implement the active backend by running `npm init -y`, installing 
 * dependencies (`npm install express better-sqlite3 axios cors fs-extra`), 
 * and starting this server via `node server.js`.
 */

const express = require('express');
const cors = require('cors');
const fs = require('fs-extra');
const path = require('path');
const { exec } = require('child_process');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;

// Setup Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Setup Folders
const BUILD_DIR = path.join(__dirname, 'builds');
fs.ensureDirSync(BUILD_DIR);

// ==========================================
// 1. DATABASE SETUP (JSON file-based Application Tracker)
// ==========================================
const DB_FILE = path.join(__dirname, 'applications.json');

// Initialize database file if it doesn't exist
if (!fs.existsSync(DB_FILE)) {
  fs.writeJsonSync(DB_FILE, []);
}

const db = {
  getAll: () => {
    try {
      return fs.readJsonSync(DB_FILE);
    } catch (err) {
      console.error('Error reading database file:', err);
      return [];
    }
  },
  insert: (item) => {
    try {
      const data = fs.readJsonSync(DB_FILE);
      if (!data.some(d => d.id === item.id)) {
        data.unshift({
          ...item,
          applied_at: new Date().toLocaleString()
        });
        fs.writeJsonSync(DB_FILE, data);
        return true;
      }
      return false;
    } catch (err) {
      console.error('Error writing to database file:', err);
      return false;
    }
  },
  clear: () => {
    try {
      fs.writeJsonSync(DB_FILE, []);
      return true;
    } catch (err) {
      console.error('Error clearing database file:', err);
      return false;
    }
  }
};

// ==========================================
// 2. ENDPOINTS
// ==========================================

/**
 * GET /api/applied
 * Fetches all applied internships, ordered by recency.
 */
app.get('/api/applied', (req, res) => {
  try {
    const rows = db.getAll();
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * POST /api/applied
 * Logs a new applied internship key into the database.
 */
app.post('/api/applied', (req, res) => {
  const { id, role, company, url, stipend } = req.body;
  if (!id || !role || !company) {
    return res.status(400).json({ success: false, message: 'Missing required parameters.' });
  }

  try {
    db.insert({ id, role, company, url: url || '', stipend: stipend || '' });
    res.json({ success: true, message: 'Application logged successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * DELETE /api/applied
 * Clears all applied internship entries.
 */
app.delete('/api/applied', (req, res) => {
  try {
    db.clear();
    res.json({ success: true, message: 'All applications cleared successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * POST /api/tailor-resume
 * Integrates with local Ollama instance (Mistral/Llama3) to update a specific segment of the LaTeX code.
 */
app.post('/api/tailor-resume', async (req, res) => {
  const { originalLatex, jobDescription, userRequest, targetSection } = req.body;

  if (!originalLatex || !jobDescription) {
    return res.status(400).json({ success: false, message: 'Missing LaTeX code or job description.' });
  }

  try {
    // 1. Build prompt for Ollama
    // We request the model to return ONLY the modified segment of LaTeX code to minimize token cost and processing time.
    const prompt = `
You are an expert ATS resume editor. Your task is to edit the following section of a LaTeX resume:
Section Name: "${targetSection || 'Summary'}"

Current LaTeX Resume:
"""
${originalLatex}
"""

Target Job Description:
"""
${jobDescription}
"""

User Request: "${userRequest || 'Tailor this section to highlight key skill matching'}"

Instructions:
1. Re-write ONLY the relevant sections to optimize for keyword matching, technical skills, and experience described in the Job Description.
2. Maintain valid LaTeX syntax. DO NOT break LaTeX tags.
3. Return ONLY the modified LaTeX code block inside \\section*{${targetSection}} ... \\end{itemize} or paragraphs. Do not return preamble, wrapper texts, or conversational intro.
`;

    // 2. Call Ollama API running locally on default port 11434
    // Assumes model "mistral" or "llama3" is loaded.
    const ollamaResponse = await axios.post('http://localhost:11434/api/generate', {
      model: 'mistral',
      prompt: prompt,
      stream: false
    });

    const tailoredText = ollamaResponse.data.response;

    // 3. Patch the generated segment back into original latex (done by server helper)
    const patchedLatex = patchLatexSection(originalLatex, targetSection || 'Summary', tailoredText);

    res.json({ success: true, patchedLatex });
  } catch (error) {
    console.error('Ollama communication error:', error.message);
    res.status(500).json({ 
      success: false, 
      message: 'Ollama LLM connection failed. Make sure Ollama is running locally (localhost:11434) and you have pulled mistral.',
      error: error.message
    });
  }
});

/**
 * POST /api/compile-pdf
 * Takes LaTeX code, writes to a file, compiles it to PDF using local pdflatex,
 * returns the downloadable path, and runs the directory auto-cleaning task.
 */
app.post('/api/compile-pdf', async (req, res) => {
  const { latexCode, jobId } = req.body;
  if (!latexCode) {
    return res.status(400).json({ success: false, message: 'No LaTeX code provided.' });
  }

  const fileId = `${jobId || 'tailored'}_${Date.now()}`;
  const texFilePath = path.join(BUILD_DIR, `${fileId}.tex`);
  const pdfFilePath = path.join(BUILD_DIR, `${fileId}.pdf`);

  try {
    // 1. Write the LaTeX source to a file
    await fs.writeFile(texFilePath, latexCode, 'utf8');

    // 2. Execute pdflatex command (requires system-level pdflatex installation)
    exec(`pdflatex -output-directory="${BUILD_DIR}" "${texFilePath}"`, async (error, stdout, stderr) => {
      if (error) {
        console.error('pdflatex execution error:', stderr);
        return res.status(500).json({ success: false, message: 'pdflatex compilation failed.', error: stderr });
      }

      // Cleanup auxiliary files generated by pdflatex (.aux, .log, .out)
      const cleanExtensions = ['.aux', '.log', '.out', '.tex'];
      for (const ext of cleanExtensions) {
        const auxPath = path.join(BUILD_DIR, `${fileId}${ext}`);
        if (await fs.pathExists(auxPath)) {
          await fs.remove(auxPath);
        }
      }

      // 3. Run FIFO auto-cleaner to keep only the recent 10 PDFs
      await runAutoCleanQueue(BUILD_DIR, 10);

      // Return static URL pathway for downloading
      res.json({ 
        success: true, 
        downloadUrl: `/builds/${fileId}.pdf`,
        fileName: `Alex_Mercer_Tailored_Resume_${fileId}.pdf`
      });
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Serve compiled static PDFs
app.use('/builds', express.static(BUILD_DIR));

// ==========================================
// Helper Functions
// ==========================================

function patchLatexSection(fullText, sectionName, contentChunk) {
  // Finds the target section e.g. \section*{Summary} and replaces it
  // This is a naive regex replacement. Real backend will parse sections more strictly.
  const regex = new RegExp(`\\\\section\\*\\{${sectionName}\\}([\\s\\S]*?)(?=\\\\section|\\\\end\\{document\\})`, 'i');
  return fullText.replace(regex, `\\section*{${sectionName}}\n${contentChunk}\n\n`);
}

async function runAutoCleanQueue(dirPath, maxCount) {
  try {
    const files = await fs.readdir(dirPath);
    const pdfFiles = files
      .filter(f => f.endsWith('.pdf'))
      .map(f => {
        const filePath = path.join(dirPath, f);
        const stat = fs.statSync(filePath);
        return { name: f, path: filePath, mtime: stat.mtimeMs };
      })
      .sort((a, b) => a.mtime - b.mtime); // Oldest first

    if (pdfFiles.length > maxCount) {
      const filesToDelete = pdfFiles.slice(0, pdfFiles.length - maxCount);
      for (const file of filesToDelete) {
        await fs.remove(file.path);
        console.log(`Auto-cleaned old PDF: ${file.name}`);
      }
    }
  } catch (err) {
    console.error('Auto-clean queue failed:', err);
  }
}

// Start Server
app.listen(PORT, () => {
  console.log(`AI Internship Backend Spec active on http://localhost:${PORT}`);
});
