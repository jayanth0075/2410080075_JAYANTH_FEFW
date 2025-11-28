// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const refreshBtn = document.getElementById('refreshBtn');
const internshipsTable = document.getElementById('internshipsTable');
const internshipsBody = document.getElementById('internshipsBody');
const loadingSpinner = document.getElementById('loadingSpinner');
const emptyState = document.getElementById('emptyState');
const editModal = document.getElementById('editModal');
const deleteModal = document.getElementById('deleteModal');
const editForm = document.getElementById('editForm');
const successAlert = document.getElementById('successAlert');
const errorAlert = document.getElementById('errorAlert');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');

let allInternships = [];
let currentEditId = null;
let currentDeleteId = null;

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
  loadInternships();
  setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
  refreshBtn.addEventListener('click', loadInternships);
  searchInput.addEventListener('input', handleSearch);
  editForm.addEventListener('submit', handleEditSubmit);
}

// Load all internships
async function loadInternships() {
  try {
    loadingSpinner.style.display = 'block';
    internshipsTable.style.display = 'none';
    emptyState.style.display = 'none';

    const response = await fetch(`${API_BASE_URL}/internships`);
    const result = await response.json();

    if (result.success) {
      allInternships = result.data;
      displayInternships(allInternships);
    } else {
      showError('Failed to load internships');
    }
  } catch (error) {
    console.error('Error loading internships:', error);
    showError('Error loading internships. Please check your connection.');
  } finally {
    loadingSpinner.style.display = 'none';
  }
}

// Display internships in table
function displayInternships(internships) {
  if (internships.length === 0) {
    emptyState.style.display = 'block';
    internshipsTable.style.display = 'none';
    return;
  }

  internshipsBody.innerHTML = '';

  internships.forEach((internship) => {
    const row = createTableRow(internship);
    internshipsBody.appendChild(row);
  });

  internshipsTable.style.display = 'block';
  emptyState.style.display = 'none';
}

// Create table row
function createTableRow(internship) {
  const row = document.createElement('tr');

  const startDate = new Date(internship.startDate).toLocaleDateString();
  const endDate = new Date(internship.endDate).toLocaleDateString();

  row.innerHTML = `
    <td><strong>${internship.companyName}</strong></td>
    <td>${internship.internshipTitle}</td>
    <td>${internship.internName}</td>
    <td>${internship.email}</td>
    <td>${internship.department}</td>
    <td><small>${startDate} to ${endDate}</small></td>
    <td>
      <span class="status-badge status-${internship.status.toLowerCase()}">
        ${internship.status}
      </span>
    </td>
    <td>
      <div class="action-buttons">
        <button class="btn btn-secondary btn-sm" onclick="openEditModal('${internship._id}')">✏️ Edit</button>
        <button class="btn btn-danger btn-sm" onclick="openDeleteModal('${internship._id}')">🗑️ Delete</button>
      </div>
    </td>
  `;

  return row;
}

// Handle search
function handleSearch(e) {
  const searchTerm = e.target.value.toLowerCase();

  if (!searchTerm) {
    displayInternships(allInternships);
    return;
  }

  const filtered = allInternships.filter((internship) => {
    return (
      internship.companyName.toLowerCase().includes(searchTerm) ||
      internship.internshipTitle.toLowerCase().includes(searchTerm) ||
      internship.internName.toLowerCase().includes(searchTerm) ||
      internship.email.toLowerCase().includes(searchTerm)
    );
  });

  displayInternships(filtered);
}

// Open edit modal
async function openEditModal(id) {
  currentEditId = id;

  try {
    const response = await fetch(`${API_BASE_URL}/internships/${id}`);
    const result = await response.json();

    if (result.success) {
      const internship = result.data;

      // Populate form fields
      document.getElementById('editCompanyName').value = internship.companyName;
      document.getElementById('editInternshipTitle').value = internship.internshipTitle;
      document.getElementById('editInternName').value = internship.internName;
      document.getElementById('editEmail').value = internship.email;
      document.getElementById('editPhone').value = internship.phone;
      document.getElementById('editDepartment').value = internship.department;
      document.getElementById('editStartDate').value = internship.startDate.split('T')[0];
      document.getElementById('editEndDate').value = internship.endDate.split('T')[0];
      document.getElementById('editLocation').value = internship.location;
      document.getElementById('editStipend').value = internship.stipend;
      document.getElementById('editStatus').value = internship.status;
      document.getElementById('editDescription').value = internship.description || '';

      editModal.style.display = 'flex';
    } else {
      showError('Failed to load internship details');
    }
  } catch (error) {
    console.error('Error loading internship:', error);
    showError('Error loading internship details');
  }
}

// Close edit modal
function closeEditModal() {
  editModal.style.display = 'none';
  editForm.reset();
  currentEditId = null;
}

// Handle edit form submission
async function handleEditSubmit(e) {
  e.preventDefault();

  const formData = new FormData(editForm);
  const data = {
    companyName: document.getElementById('editCompanyName').value,
    internshipTitle: document.getElementById('editInternshipTitle').value,
    internName: document.getElementById('editInternName').value,
    email: document.getElementById('editEmail').value,
    phone: document.getElementById('editPhone').value,
    startDate: new Date(document.getElementById('editStartDate').value),
    endDate: new Date(document.getElementById('editEndDate').value),
    location: document.getElementById('editLocation').value,
    stipend: parseFloat(document.getElementById('editStipend').value),
    department: document.getElementById('editDepartment').value,
    status: document.getElementById('editStatus').value,
    description: document.getElementById('editDescription').value
  };

  try {
    const submitBtn = editForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Updating...';

    const response = await fetch(`${API_BASE_URL}/internships/${currentEditId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (response.ok) {
      showSuccess('Internship updated successfully!');
      closeEditModal();
      loadInternships();
    } else {
      showError(result.error || 'Error updating internship');
    }

    submitBtn.disabled = false;
    submitBtn.textContent = 'Update Internship';
  } catch (error) {
    console.error('Error updating internship:', error);
    showError('Error updating internship');

    const submitBtn = editForm.querySelector('button[type="submit"]');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Update Internship';
  }
}

// Open delete modal
function openDeleteModal(id) {
  currentDeleteId = id;
  deleteModal.style.display = 'flex';
}

// Close delete modal
function closeDeleteModal() {
  deleteModal.style.display = 'none';
  currentDeleteId = null;
}

// Confirm delete
async function confirmDelete() {
  if (!currentDeleteId) return;

  try {
    const response = await fetch(`${API_BASE_URL}/internships/${currentDeleteId}`, {
      method: 'DELETE'
    });

    const result = await response.json();

    if (response.ok) {
      showSuccess('Internship deleted successfully!');
      closeDeleteModal();
      loadInternships();
    } else {
      showError(result.message || 'Error deleting internship');
    }
  } catch (error) {
    console.error('Error deleting internship:', error);
    showError('Error deleting internship');
  }
}

// Show success alert
function showSuccess(message) {
  successMessage.textContent = message;
  successAlert.style.display = 'flex';

  setTimeout(() => {
    successAlert.style.display = 'none';
  }, 5000);
}

// Show error alert
function showError(message) {
  errorMessage.textContent = message;
  errorAlert.style.display = 'flex';

  setTimeout(() => {
    errorAlert.style.display = 'none';
  }, 5000);
}

// Close modals on background click
window.addEventListener('click', (e) => {
  if (e.target === editModal) {
    closeEditModal();
  }
  if (e.target === deleteModal) {
    closeDeleteModal();
  }
});
