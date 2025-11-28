// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// DOM Elements
const internshipForm = document.getElementById('internshipForm');
const successAlert = document.getElementById('successAlert');
const errorAlert = document.getElementById('errorAlert');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');

// Form submission
internshipForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Validate form
  if (!validateForm()) {
    return;
  }

  // Get form data
  const formData = new FormData(internshipForm);
  const data = {
    companyName: formData.get('companyName'),
    internshipTitle: formData.get('internshipTitle'),
    internName: formData.get('internName'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    startDate: new Date(formData.get('startDate')),
    endDate: new Date(formData.get('endDate')),
    stipend: parseFloat(formData.get('stipend')),
    location: formData.get('location'),
    department: formData.get('department'),
    status: formData.get('status'),
    description: formData.get('description')
  };

  try {
    // Show loading state
    const submitBtn = internshipForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';

    // Make API request
    const response = await fetch(`${API_BASE_URL}/internships`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    // Restore button
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;

    if (response.ok) {
      // Show success message
      showSuccess('✓ Internship added successfully! Redirecting in 2 seconds...');
      internshipForm.reset();

      // Redirect to manage page after 2 seconds
      setTimeout(() => {
        window.location.href = '/manage';
      }, 2000);
    } else {
      showError(result.error || 'Error adding internship');
    }
  } catch (error) {
    console.error('Error:', error);
    showError('Network error. Please check your connection and try again.');
    
    // Restore button
    const submitBtn = internshipForm.querySelector('button[type="submit"]');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Submit Internship';
  }
});

// Form validation
function validateForm() {
  let isValid = true;
  const fields = internshipForm.querySelectorAll('[required]');

  fields.forEach((field) => {
    const errorSpan = field.parentElement.querySelector('.error-message');
    let error = '';

    if (!field.value.trim()) {
      error = 'This field is required';
      isValid = false;
    } else if (field.type === 'email' && !isValidEmail(field.value)) {
      error = 'Please enter a valid email';
      isValid = false;
    } else if (field.name === 'phone' && !isValidPhone(field.value)) {
      error = 'Please enter a valid 10-digit phone number';
      isValid = false;
    } else if (field.name === 'endDate' && field.parentElement.parentElement.querySelector('[name="startDate"]')) {
      const startDate = new Date(internshipForm.querySelector('[name="startDate"]').value);
      const endDate = new Date(field.value);
      if (endDate <= startDate) {
        error = 'End date must be after start date';
        isValid = false;
      }
    }

    if (error) {
      errorSpan.textContent = error;
      errorSpan.classList.add('show');
      field.style.borderColor = '#ef4444';
    } else {
      errorSpan.classList.remove('show');
      field.style.borderColor = '';
    }
  });

  return isValid;
}

// Email validation
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Phone validation
function isValidPhone(phone) {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone);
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

// Real-time validation on field change
internshipForm.addEventListener('change', (e) => {
  const field = e.target;
  if (field.hasAttribute('required')) {
    const errorSpan = field.parentElement.querySelector('.error-message');
    let error = '';

    if (!field.value.trim()) {
      error = 'This field is required';
    } else if (field.type === 'email' && !isValidEmail(field.value)) {
      error = 'Please enter a valid email';
    } else if (field.name === 'phone' && !isValidPhone(field.value)) {
      error = 'Please enter a valid 10-digit phone number';
    } else if (field.name === 'endDate') {
      const startDate = new Date(internshipForm.querySelector('[name="startDate"]').value);
      const endDate = new Date(field.value);
      if (endDate <= startDate) {
        error = 'End date must be after start date';
      }
    }

    if (error) {
      errorSpan.textContent = error;
      errorSpan.classList.add('show');
      field.style.borderColor = '#ef4444';
    } else {
      errorSpan.classList.remove('show');
      field.style.borderColor = '';
    }
  }
});
