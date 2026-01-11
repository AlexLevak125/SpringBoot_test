const API_URL = '/api/students';

// Load all students and display in table
async function loadStudents() {
    try {
        const response = await fetch(API_URL);
        const students = await response.json();

        const tbody = document.getElementById('students-tbody');
        tbody.innerHTML = '';

        students.forEach(student => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${student.id}</td>
                <td>${escapeHtml(student.firstName)}</td>
                <td>${escapeHtml(student.lastName)}</td>
                <td>${escapeHtml(student.email)}</td>
                <td class="action-buttons">
                    <a href="edit.html?id=${student.id}" class="btn btn-primary btn-small">Edit</a>
                    <button onclick="deleteStudent(${student.id})" class="btn btn-danger btn-small">Delete</button>
                </td>
            `;
            tbody.appendChild(row);
        });
    } catch (error) {
        showMessage('Error loading students: ' + error.message, 'error');
    }
}

// Load a single student for editing
async function loadStudentForEdit(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        if (!response.ok) {
            throw new Error('Student not found');
        }
        const student = await response.json();

        document.getElementById('student-id').value = student.id;
        document.getElementById('first-name').value = student.firstName;
        document.getElementById('last-name').value = student.lastName;
        document.getElementById('email').value = student.email;
    } catch (error) {
        showMessage('Error loading student: ' + error.message, 'error');
    }
}

// Handle form submission (create or update)
async function handleFormSubmit(event) {
    event.preventDefault();

    if (!validateEmail()) {
        return;
    }

    const studentId = document.getElementById('student-id').value;
    const student = {
        firstName: document.getElementById('first-name').value,
        lastName: document.getElementById('last-name').value,
        email: document.getElementById('email').value
    };

    try {
        let response;
        if (studentId) {
            // Update existing student
            response = await fetch(`${API_URL}/${studentId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(student)
            });
        } else {
            // Create new student
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(student)
            });
        }

        if (!response.ok) {
            throw new Error('Failed to save student');
        }

        // Redirect to index page
        window.location.href = 'index.html';
    } catch (error) {
        showMessage('Error saving student: ' + error.message, 'error');
    }
}

// Delete a student
async function deleteStudent(id) {
    if (!confirm('Are you sure you want to delete this student?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to delete student');
        }

        showMessage('Student deleted successfully', 'success');
        loadStudents();
    } catch (error) {
        showMessage('Error deleting student: ' + error.message, 'error');
    }
}

// Validate email format
function validateEmail() {
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('email-error');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailInput.value)) {
        emailInput.classList.add('invalid');
        emailError.textContent = 'Please enter a valid email address';
        return false;
    } else {
        emailInput.classList.remove('invalid');
        emailError.textContent = '';
        return true;
    }
}

// Show message to user
function showMessage(text, type) {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = text;
    messageDiv.className = 'message ' + type;

    setTimeout(() => {
        messageDiv.className = 'message';
    }, 5000);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
