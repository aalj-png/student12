// Authentication check
function checkAuthentication() {
    const authToken = localStorage.getItem('authToken');
    const userName = localStorage.getItem('userName');
    
    if (!authToken) {
        // Redirect to auth page if not logged in
        window.location.href = '/auth';
        return;
    }
    
    // Display user name
    if (userName) {
        document.getElementById('displayName').textContent = userName;
    }
}

// Logout function
function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userName');
    localStorage.removeItem('rememberMe');
    window.location.href = '/auth';
}

// Global variable to store student ID for deletion
let studentToDelete = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    checkAuthentication();
    loadStudents();
    loadStatistics();

    // Event listeners
    document.getElementById('studentForm').addEventListener('submit', handleAddStudent);
    document.getElementById('refreshBtn').addEventListener('click', () => {
        loadStudents();
        loadStatistics();
    });
    document.getElementById('searchInput').addEventListener('keyup', handleSearch);

    // Refresh stats every 10 seconds
    setInterval(loadStatistics, 10000);
});

// Load all students and display them in the table
async function loadStudents() {
    try {
        const response = await fetch('/api/students');
        const result = await response.json();

        if (result.success) {
            displayStudents(result.data);
            document.getElementById('emptyState').style.display = result.data.length === 0 ? 'block' : 'none';
        } else {
            showError('Failed to load students');
        }
    } catch (error) {
        console.error('Error loading students:', error);
        showError('Error loading students');
    }
}

// Display students in the table
function displayStudents(students) {
    const tbody = document.getElementById('studentsTableBody');
    
    if (students.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" class="loading">No students found</td></tr>';
        return;
    }

    tbody.innerHTML = students.map(student => `
        <tr>
            <td>${student.id}</td>
            <td>${student.firstName}</td>
            <td>${student.lastName}</td>
            <td>${student.email}</td>
            <td>${student.phone || '-'}</td>
            <td>${student.major || '-'}</td>
            <td>${student.gpa ? student.gpa.toFixed(2) : '-'}</td>
            <td>
                <span class="status-badge status-${student.status}">
                    ${student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                </span>
            </td>
            <td>
                <div class="actions">
                    <button class="btn btn-edit" onclick="editStudent(${student.id})">Edit</button>
                    <button class="btn btn-delete" onclick="deleteStudent(${student.id})">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Load and display statistics
async function loadStatistics() {
    try {
        const response = await fetch('/api/statistics');
        const result = await response.json();

        if (result.success) {
            const stats = result.data;
            document.getElementById('totalStudents').textContent = stats.totalStudents || 0;
            document.getElementById('activeStudents').textContent = stats.activeStudents || 0;
            document.getElementById('avgGPA').textContent = stats.averageGPA ? parseFloat(stats.averageGPA).toFixed(2) : '0.00';
        }
    } catch (error) {
        console.error('Error loading statistics:', error);
    }
}

// Handle adding a new student
async function handleAddStudent(e) {
    e.preventDefault();

    const studentId = document.getElementById('studentId').value;
    const student = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        major: document.getElementById('major').value,
        gpa: parseFloat(document.getElementById('gpa').value) || 0,
        status: document.getElementById('status').value
    };

    try {
        let response;
        let url = '/api/students';
        let method = 'POST';

        if (studentId) {
            // Update existing student
            url += `/${studentId}`;
            method = 'PUT';
        }

        response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(student)
        });

        const result = await response.json();

        if (result.success) {
            showSuccess(studentId ? 'Student updated successfully!' : 'Student added successfully!');
            document.getElementById('studentForm').reset();
            document.getElementById('studentId').value = '';
            document.querySelector('button[type="submit"]').textContent = 'Add Student';
            loadStudents();
            loadStatistics();
        } else {
            showError(result.error || 'Failed to save student');
        }
    } catch (error) {
        console.error('Error saving student:', error);
        showError('Error saving student');
    }
}

// Edit student
async function editStudent(id) {
    try {
        const response = await fetch(`/api/students/${id}`);
        const result = await response.json();

        if (result.success) {
            const student = result.data;
            
            // Populate form with student data
            document.getElementById('studentId').value = student.id;
            document.getElementById('firstName').value = student.firstName;
            document.getElementById('lastName').value = student.lastName;
            document.getElementById('email').value = student.email;
            document.getElementById('phone').value = student.phone || '';
            document.getElementById('major').value = student.major || '';
            document.getElementById('gpa').value = student.gpa || '';
            document.getElementById('status').value = student.status || 'active';
            document.querySelector('button[type="submit"]').textContent = 'Update Student';

            // Scroll to form
            document.querySelector('.sidebar').scrollIntoView({ behavior: 'smooth' });
        } else {
            showError('Failed to load student details');
        }
    } catch (error) {
        console.error('Error fetching student:', error);
        showError('Error loading student details');
    }
}

// Delete student (show confirmation)
function deleteStudent(id) {
    studentToDelete = id;
    document.getElementById('deleteModal').style.display = 'flex';
}

// Confirm delete
async function confirmDelete() {
    if (!studentToDelete) return;

    try {
        const response = await fetch(`/api/students/${studentToDelete}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (result.success) {
            showSuccess('Student deleted successfully!');
            closeDeleteModal();
            loadStudents();
            loadStatistics();
        } else {
            showError('Failed to delete student');
        }
    } catch (error) {
        console.error('Error deleting student:', error);
        showError('Error deleting student');
    }
}

// Close delete modal
function closeDeleteModal() {
    document.getElementById('deleteModal').style.display = 'none';
    studentToDelete = null;
}

// Close edit modal
function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
}

// Handle search
async function handleSearch(e) {
    const searchTerm = e.target.value.trim();

    if (!searchTerm) {
        loadStudents();
        return;
    }

    try {
        const response = await fetch(`/api/students/search/${encodeURIComponent(searchTerm)}`);
        const result = await response.json();

        if (result.success) {
            displayStudents(result.data);
            document.getElementById('emptyState').style.display = result.data.length === 0 ? 'block' : 'none';
        } else {
            showError('Search failed');
        }
    } catch (error) {
        console.error('Error searching students:', error);
        showError('Error searching students');
    }
}

// Show success message
function showSuccess(message) {
    const notification = createNotification(message, 'success');
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 4000);
}

// Show error message
function showError(message) {
    const notification = createNotification(message, 'error');
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 4000);
}

// Create notification element
function createNotification(message, type) {
    const div = document.createElement('div');
    div.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        max-width: 400px;
    `;
    div.textContent = message;

    // Add animation
    const style = document.createElement('style');
    if (!document.querySelector('style[data-notification]')) {
        style.setAttribute('data-notification', 'true');
        style.innerHTML = `
            @keyframes slideIn {
                from {
                    opacity: 0;
                    transform: translateX(100px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
        `;
        document.head.appendChild(style);
    }

    return div;
}

// Key Press Events
document.addEventListener('DOMContentLoaded', () => {
    // Close modals on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.getElementById('deleteModal').style.display = 'none';
            document.getElementById('editModal').style.display = 'none';
        }
    });

    // Click outside modal to close
    window.addEventListener('click', (event) => {
        const deleteModal = document.getElementById('deleteModal');
        const editModal = document.getElementById('editModal');

        if (event.target === deleteModal) {
            deleteModal.style.display = 'none';
        }
        if (event.target === editModal) {
            editModal.style.display = 'none';
        }
    });
});
