# Deployment Guide - Vercel

## Prerequisites
- Git installed on your machine
- GitHub account (for pushing code)
- Vercel account (free at https://vercel.com)

## Step 1: Initialize Git Repository (if not already done)

```bash
cd c:\Users\HP\Desktop\student-management-app
git init
git add .
git commit -m "Initial commit with authentication and modern design"
```

## Step 2: Push to GitHub

1. Create a new repository on GitHub (https://github.com/new)
2. Give it a name (e.g., `student-management-app`)
3. Copy the repository URL

```bash
git remote add origin https://github.com/YOUR_USERNAME/student-management-app.git
git branch -M main
git push -u origin main
```

## Step 3: Deploy on Vercel

### Option A: Using Vercel CLI (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Follow the prompts:
   - Confirm the project name
   - Select "Node.js" as the framework
   - Accept default settings

### Option B: Using Vercel Dashboard

1. Go to https://vercel.com/dashboard
2. Click "Add New..." → "Project"
3. Select your GitHub repository
4. Click "Import"
5. Vercel will auto-detect settings
6. Click "Deploy"

## Step 4: Environment Variables (if needed)

1. Go to your Vercel project settings
2. Navigate to "Environment Variables"
3. Add any required environment variables
4. Re-deploy to apply changes

## Default Login Credentials

Use these credentials to test the application after deployment:

**Admin Account:**
- Email: `admin@example.com`
- Password: `admin123`

**Test Account:**
- Email: `user@example.com`
- Password: `user123`

## Create New Account

You can create a new account during registration by clicking the "Register" tab on the authentication page.

## Project Features

✅ **Modern Authentication System**
- Login and registration pages
- Professional UI/UX design
- Token-based authentication
- Remember me functionality

✅ **Professional Dashboard**
- Student management with full CRUD operations
- Real-time statistics (Total, Active, Average GPA)
- Search functionality
- Status badges (Active, Inactive, Graduated)
- Responsive design for all devices

✅ **Design Highlights**
- Modern gradient backgrounds
- Smooth animations and transitions
- Professional color scheme
- Mobile-responsive layout
- Accessibility-focused

## File Structure

```
student-management-app/
├── server.js                 # Express server with auth routes
├── database.js               # SQLite database operations
├── package.json              # Dependencies
├── vercel.json               # Vercel configuration
├── public/
│   ├── index.html           # Main dashboard (requires login)
│   ├── auth.html            # Authentication page
│   ├── script.js            # Dashboard JavaScript
│   ├── auth.js              # Authentication JavaScript
│   └── style.css            # Modern professional styles
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Add new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student
- `GET /api/students/search/:term` - Search students
- `GET /api/statistics` - Get statistics

## Troubleshooting

### Application won't load
1. Check that Node.js 16+ is installed
2. Clear browser cache and cookies
3. Try logging out and logging back in

### Authentication issues
1. Verify localStorage is enabled in your browser
2. Check browser console for errors
3. Try registering a new account

### Database issues
1. The SQLite database is created automatically
2. Check file permissions on the server
3. Restart the application if needed

## Support

For issues or questions:
1. Check the console for error messages
2. Review the server logs in Vercel dashboard
3. Ensure all dependencies are installed: `npm install`

---

**Deployment Status:** Ready for Production ✅
**Last Updated:** March 1, 2026
