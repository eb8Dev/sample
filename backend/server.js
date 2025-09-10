// backend/server.js

const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(cors());

const PORT = 5000;

// Set EJS as the templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to parse form data and JSON
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// TEMP "database" (in-memory)
let students = [];

// Templated page with form
app.get('/', (req, res) => {
  res.render('index', { title: 'Express Backend Home' });
});

// RESTful API Endpoints

// Create student
app.post('/api/students', (req, res) => {
  const student = req.body;
  console.log('POST /api/students:', student);
  students.push(student);
  res.json({ message: 'Student added', student });
});

// Read students
app.get('/api/students', (req, res) => {
  res.json({ students });
});

// Update student
app.put('/api/students/:index', (req, res) => {
  const i = parseInt(req.params.index);
  if (i >= 0 && i < students.length) {
    students[i] = req.body;
    console.log(`PUT /api/students/${i}:`, req.body);
    res.json({ message: 'Student updated', student: students[i] });
  } else {
    res.status(400).json({ error: 'Invalid student index' });
  }
});

// Delete student
app.delete('/api/students/:index', (req, res) => {
  const i = parseInt(req.params.index);
  if (i >= 0 && i < students.length) {
    const removed = students.splice(i, 1);
    console.log(`DELETE /api/students/${i}`);
    res.json({ message: 'Student deleted', student: removed });
  } else {
    res.status(400).json({ error: 'Invalid student index' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
