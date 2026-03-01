const express = require('express');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');
const { dbOperations } = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Simple In-Memory User Store (In production, use a database)
const users = [
  { id: 1, email: 'admin@example.com', password: 'admin123', name: 'Admin User' },
  { id: 2, email: 'user@example.com', password: 'user123', name: 'Test User' }
];

// Authentication Middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ success: false, error: 'No token provided' });
  }

  // Simple token verification (In production, use JWT)
  const user = users.find(u => u.id === parseInt(token));
  if (!user) {
    return res.status(403).json({ success: false, error: 'Invalid token' });
  }

  req.user = user;
  next();
}

// Routes

// Authentication Routes
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Email and password required' });
  }

  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ success: false, error: 'Invalid email or password' });
  }

  // Simple token (In production, use JWT)
  const token = user.id.toString();

  res.json({
    success: true,
    token: token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name
    }
  });
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, error: 'All fields required' });
  }

  // Check if user already exists
  if (users.some(u => u.email === email)) {
    return res.status(409).json({ success: false, error: 'Email already registered' });
  }

  // Add new user
  const newUser = {
    id: users.length + 1,
    email: email,
    password: password,
    name: name
  };

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: 'Account created successfully',
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name
    }
  });
});

app.post('/api/auth/logout', (req, res) => {
  res.json({ success: true, message: 'Logged out successfully' });
});

// Serve the auth page
app.get('/auth', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'auth.html'));
});

// Serve the main page (requires authentication)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API Routes

// Get all students
app.get('/api/students', async (req, res) => {
  try {
    const students = await dbOperations.getAllStudents();
    res.json({ success: true, data: students });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get student by ID
app.get('/api/students/:id', async (req, res) => {
  try {
    const student = await dbOperations.getStudentById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, error: 'Student not found' });
    }
    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Add new student
app.post('/api/students', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, major, gpa, status } = req.body;

    // Validation
    if (!firstName || !lastName || !email) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }

    const student = await dbOperations.addStudent({
      firstName,
      lastName,
      email,
      phone: phone || '',
      major: major || '',
      gpa: gpa || 0.0,
      status: status || 'active'
    });

    res.status(201).json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update student
app.put('/api/students/:id', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, major, gpa, status } = req.body;

    if (!firstName || !lastName || !email) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }

    const student = await dbOperations.updateStudent(req.params.id, {
      firstName,
      lastName,
      email,
      phone: phone || '',
      major: major || '',
      gpa: gpa || 0.0,
      status: status || 'active'
    });

    res.json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete student
app.delete('/api/students/:id', async (req, res) => {
  try {
    const result = await dbOperations.deleteStudent(req.params.id);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Search students
app.get('/api/students/search/:term', async (req, res) => {
  try {
    const students = await dbOperations.searchStudents(req.params.term);
    res.json({ success: true, data: students });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get statistics
app.get('/api/statistics', async (req, res) => {
  try {
    const stats = await dbOperations.getStatistics();
    res.json({ success: true, data: stats });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'Internal Server Error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
