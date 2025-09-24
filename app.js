// Monolithic Node.js app serving API and frontend
const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const DATA_FILE = path.join(__dirname, 'data.json');

// Load or initialize data
function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ problemStatements: [], registrations: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(DATA_FILE));
}
function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// API: Get all problem statements
app.get('/api/problem-statements', (req, res) => {
  const data = loadData();
  // Calculate selectedCount and isAvailable
  const statements = data.problemStatements.map(ps => {
    const registeredTeams = data.registrations.filter(r => r.problemStatementId === ps.id);
    return {
      ...ps,
      selectedCount: registeredTeams.length,
      isAvailable: registeredTeams.length < ps.maxSelections,
      registeredTeams
    };
  });
  res.json(statements);
});

// API: Register a team
app.post('/api/register', (req, res) => {
  const { teamNumber, teamName, teamLeader, problemStatementId } = req.body;
  const data = loadData();
  // Check if team already registered
  if (data.registrations.some(r => r.teamNumber === teamNumber)) {
    return res.status(409).json({ error: 'Team number already registered.' });
  }
  // Check if problem statement is full
  const registeredTeams = data.registrations.filter(r => r.problemStatementId === problemStatementId);
  const ps = data.problemStatements.find(p => p.id === problemStatementId);
  if (!ps || registeredTeams.length >= ps.maxSelections) {
    return res.status(409).json({ error: 'Problem statement full or not found.' });
  }
  // Register with actual problem statement and timestamp
  const reg = {
    teamNumber,
    teamName,
    teamLeader,
    problemStatementId,
    problemStatement: ps, // store the full object
    registrationDateTime: new Date().toISOString() // store date and time
  };
  data.registrations.push(reg);
  saveData(data);
  res.json({ message: 'Registration successful!', reg });
});

// API: Remove a registration
app.delete('/api/registration/:teamNumber', (req, res) => {
  const { teamNumber } = req.params;
  const data = loadData();
  data.registrations = data.registrations.filter(r => r.teamNumber !== teamNumber);
  saveData(data);
  res.json({ message: 'Registration deleted.' });
});

// Serve frontend

// Serve homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'home.html'));
});

// Serve problem statement page
app.get('/problem', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'problem.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Monolithic app running on port ${PORT}`);
});
