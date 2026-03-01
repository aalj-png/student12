# Student Management System

A full-stack web application for managing student records with a modern, responsive interface. Built with Node.js, Express.js, SQLite, HTML5, CSS3, and JavaScript.

## Features

✨ **Core Features:**
- ✅ Add new students with comprehensive details
- ✅ View all students in a responsive table
- ✅ Edit existing student records
- ✅ Delete student records with confirmation
- ✅ Search students by name or email
- ✅ Real-time statistics dashboard
- ✅ Status management (Active, Inactive, Graduated)
- ✅ GPA tracking and management
- ✅ Persistent data storage with SQLite

## Project Structure

```
student-management-app/
├── public/
│   ├── index.html          # Main HTML page
│   ├── style.css           # Responsive styling
│   └── script.js           # Frontend JavaScript logic
├── server.js               # Express server and API routes
├── database.js             # Database configuration and operations
├── package.json            # Project dependencies
└── README.md               # This file
```

## Technologies Used

- **Backend:** Node.js, Express.js
- **Database:** SQLite3
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Additional:** CORS, Body-Parser

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm (comes with Node.js)

## Installation

1. **Clone or download the project:**
   ```bash
   cd student-management-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

   The application will run on `http://localhost:3000`

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Use the form on the left to add new students:
   - Fill in required fields (First Name, Last Name, Email)
   - Optionally add Phone, Major, GPA, and Status
   - Click "Add Student"

3. View all students in the main table
4. **Edit** - Click the Edit button to modify a student's information
5. **Delete** - Click the Delete button and confirm the deletion
6. **Search** - Use the search bar to find students by name or email
7. **Statistics** - View real-time statistics in the header (Total, Active, Avg GPA)

## API Endpoints

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get a specific student
- `POST /api/students` - Add a new student
- `PUT /api/students/:id` - Update a student
- `DELETE /api/students/:id` - Delete a student

### Search & Statistics
- `GET /api/students/search/:term` - Search students
- `GET /api/statistics` - Get statistics

## Database Schema

### Students Table
```sql
CREATE TABLE students (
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
```

## Form Validation

- **First Name** - Required
- **Last Name** - Required
- **Email** - Required, must be unique
- **Phone** - Optional
- **Major** - Optional (dropdown with predefined options)
- **GPA** - Optional (0-4.0 scale)
- **Status** - Active/Inactive/Graduated

## Major Options

- Computer Science
- Engineering
- Business
- Arts
- Sciences
- Medicine

## Status Options

- **Active** - Currently enrolled
- **Inactive** - Temporarily inactive
- **Graduated** - Completed program

## Features in Detail

### Statistics Dashboard
- **Total Students** - Count of all students
- **Active Students** - Count of active students
- **Average GPA** - Mean GPA across all students

### Responsive Design
- Mobile-friendly layout
- Adaptable table for small screens
- Sidebar form (adjusts on mobile)

### User Experience
- Real-time form feedback
- Success/error notifications
- Loading indicators
- Empty state message
- Keyboard shortcuts (ESC to close modals)
- Click outside modal to close

## Error Handling

The application handles various error scenarios:
- Duplicate email validation
- Missing required fields
- Database connection errors
- Network errors
- Invalid input data

## Development

To make changes to the code:

1. **Backend changes:** Edit `server.js` or `database.js`, then restart the server
2. **Frontend changes:** Edit files in the `public/` folder (no restart needed)

### Example: Adding a new field to students

1. Modify the database schema in `database.js`
2. Update the HTML form in `public/index.html`
3. Add the field to the JavaScript handlers in `public/script.js`
4. Update the API routes in `server.js`

## Troubleshooting

**Port already in use:**
```bash
# Change port in server.js or use environment variable
PORT=3001 npm start
```

**Database locked error:**
- Restart the server
- Ensure only one instance is running

**CORS errors:**
- Check that the frontend is making requests to the correct backend URL

## Future Enhancements

- User authentication and authorization
- Student grades tracking
- Class enrollment management
- Attendance tracking
- PDF report generation
- Data export to CSV/Excel
- Email notifications
- Advanced filtering and sorting
- Student photo uploads
- Parent/Guardian contact management

## License

This project is open source and available under the ISC License.

## Support

For issues or questions:
1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure the database file has write permissions
4. Check that port 3000 is not in use

## Author

Created as a full-stack learning project demonstrating:
- RESTful API design
- Database integration
- Frontend-backend communication
- Responsive web design
- JavaScript async operations

---

**Version:** 1.0.0  
**Created:** February 2026  
**Last Updated:** February 2026
