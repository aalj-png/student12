const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Database file path
const dbPath = path.join(__dirname, 'students.db');

// Create and connect to database
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Database connection error:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Initialize database schema
function initializeDatabase() {
  db.serialize(() => {
    // Create students table if it doesn't exist
    db.run(`
      CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        firstName TEXT NOT NULL,
        lastName TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        phone TEXT,
        enrollmentDate TEXT DEFAULT CURRENT_DATE,
        major TEXT,
        gpa REAL DEFAULT 0.0,
        status TEXT DEFAULT 'active'
      )
    `, (err) => {
      if (err) {
        console.error('Error creating table:', err);
      } else {
        console.log('Students table ready');
      }
    });
  });
}

// Database operations
const dbOperations = {
  // Add a new student
  addStudent: (student) => {
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO students (firstName, lastName, email, phone, major, gpa, status) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [student.firstName, student.lastName, student.email, student.phone, student.major, student.gpa, student.status],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, ...student });
        }
      );
    });
  },

  // Get all students
  getAllStudents: () => {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM students ORDER BY id DESC', (err, rows) => {
        if (err) reject(err);
        else resolve(rows || []);
      });
    });
  },

  // Get student by ID
  getStudentById: (id) => {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM students WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  },

  // Update student
  updateStudent: (id, student) => {
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE students 
         SET firstName = ?, lastName = ?, email = ?, phone = ?, major = ?, gpa = ?, status = ? 
         WHERE id = ?`,
        [student.firstName, student.lastName, student.email, student.phone, student.major, student.gpa, student.status, id],
        function(err) {
          if (err) reject(err);
          else resolve({ id, ...student });
        }
      );
    });
  },

  // Delete student
  deleteStudent: (id) => {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM students WHERE id = ?', [id], function(err) {
        if (err) reject(err);
        else resolve({ success: true, deletedRows: this.changes });
      });
    });
  },

  // Search students
  searchStudents: (searchTerm) => {
    return new Promise((resolve, reject) => {
      const term = `%${searchTerm}%`;
      db.all(
        `SELECT * FROM students 
         WHERE firstName LIKE ? OR lastName LIKE ? OR email LIKE ? 
         ORDER BY id DESC`,
        [term, term, term],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows || []);
        }
      );
    });
  },

  // Get statistics
  getStatistics: () => {
    return new Promise((resolve, reject) => {
      db.get(
        `SELECT 
          COUNT(*) as totalStudents,
          COUNT(CASE WHEN status = 'active' THEN 1 END) as activeStudents,
          AVG(gpa) as averageGPA,
          MAX(gpa) as maxGPA
         FROM students`,
        (err, row) => {
          if (err) reject(err);
          else resolve(row);
        }
      );
    });
  }
};

module.exports = { db, dbOperations };
