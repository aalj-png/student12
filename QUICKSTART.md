## 🚀 Quick Start Guide

### Step 1: Install Dependencies
Open a terminal in the project directory and run:
```bash
npm install
```

This will install:
- `express` - Web framework
- `sqlite3` - Database
- `cors` - Cross-origin resource sharing
- `body-parser` - Request body parsing

### Step 2: Start the Server
```bash
npm start
```

You should see:
```
Connected to SQLite database
Students table ready
Server is running on http://localhost:3000
```

### Step 3: Open in Browser
Navigate to: `http://localhost:3000`

### Directory Structure

```
student-management-app/
├── public/
│   ├── index.html      ← Main web page
│   ├── style.css       ← Styling
│   └── script.js       ← Frontend logic
├── server.js           ← Express API server
├── database.js         ← SQLite database
├── package.json        ← Dependencies
└── README.md           ← Full documentation
```

## Key Features

✅ Add students with First Name, Last Name, Email, Phone, Major, GPA, Status
✅ View all students in a searchable table
✅ Edit student information
✅ Delete students with confirmation
✅ Real-time statistics (Total, Active, Avg GPA)
✅ Search by name or email
✅ Responsive design (mobile-friendly)

## File Descriptions

### Frontend Files (public/)

**index.html**
- Main page structure
- Student form for adding/editing
- Table to display students
- Search bar
- Statistics display
- Modals for edit/delete confirmation

**style.css**
- Modern gradient design
- Responsive grid layout
- Mobile-friendly breakpoints
- Smooth animations and transitions
- Status badge styling

**script.js**
- Load and display students
- Form submission handling
- CRUD operations (Create, Read, Update, Delete)
- Search functionality
- Real-time notifications
- Modal management

### Backend Files

**server.js**
- Express.js configuration
- 7 API endpoints for student management
- Error handling middleware
- CORS and body parsing middleware

**database.js**
- SQLite database connection
- Database initialization
- 6 database operations:
  - addStudent
  - getAllStudents
  - getStudentById
  - updateStudent
  - deleteStudent
  - searchStudents
  - getStatistics

## API Endpoints Reference

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/students | Get all students |
| GET | /api/students/:id | Get specific student |
| POST | /api/students | Add new student |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student |
| GET | /api/students/search/:term | Search students |
| GET | /api/statistics | Get statistics |

## Common Tasks

### Add a Student
1. Fill the form on the left
2. Click "Add Student" button
3. Success message appears

### Edit a Student
1. Click "Edit" button in the student's row
2. Form populates with data
3. Make changes
4. Click "Update Student"

### Delete a Student
1. Click "Delete" button
2. Confirm in the popup
3. Student is removed

### Search Students
1. Type in the search bar
2. Results filter automatically
3. Clear search to show all

## Database

SQLite database (`students.db`) is automatically created with:
- Unique email validation
- Auto-incrementing student IDs
- Default enrollment date (current date)
- Default status (active)
- Default GPA (0.0)

## Keyboard Shortcuts

- **ESC** - Close modals

## Browser Compatibility

- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers

## Troubleshooting

**Port 3000 already in use?**
- Change port in server.js line 10
- Or restart your computer

**Database errors?**
- Delete `students.db` file
- Restart server (it will recreate the database)

**Not seeing changes?**
- Hard refresh browser (Ctrl+Shift+R)
- Clear browser cache

## Next Steps

Try these enhancements:
1. Add login authentication
2. Export students to CSV
3. Add student photo uploads
4. Create grade tracking
5. Add attendance system
6. Generate PDF reports
7. Email notifications
8. Pagination for large datasets
9. Student course enrollment
10. Parent contact management

Enjoy! 🎓
