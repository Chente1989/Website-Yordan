// Global variables
let appointments = JSON.parse(localStorage.getItem('tattooAppointments')) || [];

// EmailJS configuration
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'; // Replace with your EmailJS service ID
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'; // Replace with your EmailJS template ID
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'; // Replace with your EmailJS public key

// DOM Elements
const appointmentForm = document.getElementById('appointment-form');
const appointmentsList = document.getElementById('appointments-list');
const imageUpload = document.getElementById('image-upload');
const uploadArea = document.getElementById('upload-area');
const uploadError = document.getElementById('upload-error');
const imagePreview = document.getElementById('image-preview');
const previewImage = document.getElementById('preview-image');
const removeImageBtn = document.getElementById('remove-image');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize all functionality
function initializeApp() {
    // Initialize EmailJS
    emailjs.init(EMAILJS_PUBLIC_KEY);
    
    // Set minimum date to today
    setMinimumDate();
    
    // Load existing appointments
    displayAppointments();
    
    // Add event listeners
    addEventListeners();
}

// Set minimum date for date picker to today
function setMinimumDate() {
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
}

// Add all event listeners
function addEventListeners() {
    // Appointment form submission
    appointmentForm.addEventListener('submit', handleAppointmentSubmit);
    
    // Image upload functionality
    imageUpload.addEventListener('change', handleImageUpload);
    removeImageBtn.addEventListener('click', removeImage);
    
    // Drag and drop functionality
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleDrop);
    uploadArea.addEventListener('click', () => imageUpload.click());
}

// Handle appointment form submission
function handleAppointmentSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(appointmentForm);
    const appointment = {
        id: Date.now(),
        name: formData.get('name'),
        email: formData.get('email'),
        date: formData.get('date'),
        time: formData.get('time'),
        description: formData.get('description') || '',
        createdAt: new Date().toISOString()
    };
    
    // Add appointment to array
    appointments.push(appointment);
    
    // Save to localStorage
    localStorage.setItem('tattooAppointments', JSON.stringify(appointments));
    
    // Send email confirmation
    sendEmailConfirmation(appointment);
    
    // Update display
    displayAppointments();
    
    // Reset form
    appointmentForm.reset();
    removeImage(); // Clear any uploaded image
    
    // Show success message
    showSuccessMessage('Appointment booked successfully! Check your email for confirmation.');
}

// Send email confirmation using EmailJS
function sendEmailConfirmation(appointment) {
    const templateParams = {
        to_name: appointment.name,
        to_email: appointment.email,
        appointment_date: new Date(appointment.date).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }),
        appointment_time: appointment.time.replace(':00', '') + 
            (parseInt(appointment.time) >= 12 ? ' PM' : ' AM'),
        description: appointment.description || 'No description provided',
        shop_name: 'Yoyi Soul and Tattoo',
        shop_email: 'yoyi@tattooshop.com' // Replace with your actual email
    };

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
        .then(function(response) {
            console.log('Email sent successfully!', response.status, response.text);
        }, function(error) {
            console.error('Failed to send email:', error);
            // Still show success message since appointment was saved locally
        });
}

// Display all appointments
function displayAppointments() {
    if (appointments.length === 0) {
        appointmentsList.innerHTML = '<p class="no-appointments">No appointments booked yet.</p>';
        return;
    }
    
    const appointmentsHTML = appointments
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .map(appointment => createAppointmentHTML(appointment))
        .join('');
    
    appointmentsList.innerHTML = appointmentsHTML;
}

// Create HTML for a single appointment
function createAppointmentHTML(appointment) {
    const formattedDate = new Date(appointment.date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const timeDisplay = appointment.time.replace(':00', '') + 
        (parseInt(appointment.time) >= 12 ? ' PM' : ' AM');
    
    return `
        <div class="appointment-item">
            <div class="appointment-header">
                <span class="appointment-name">${appointment.name}</span>
                <span class="appointment-date">${formattedDate}</span>
            </div>
            <div class="appointment-details">
                <strong>Time:</strong> ${timeDisplay}<br>
                <strong>Email:</strong> ${appointment.email}
                ${appointment.description ? `<div class="appointment-description"><strong>Description:</strong> ${appointment.description}</div>` : ''}
            </div>
        </div>
    `;
}

// Handle image upload
function handleImageUpload(e) {
    const file = e.target.files[0];
    
    if (!file) {
        showUploadError('Please select a file.');
        return;
    }
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
        showUploadError('Please select a valid image file.');
        return;
    }
    
    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
        showUploadError('File size must be less than 10MB.');
        return;
    }
    
    // Create preview
    const reader = new FileReader();
    reader.onload = function(e) {
        previewImage.src = e.target.result;
        showImagePreview();
        hideUploadError();
    };
    
    reader.onerror = function() {
        showUploadError('Error reading file. Please try again.');
    };
    
    reader.readAsDataURL(file);
}

// Handle drag over
function handleDragOver(e) {
    e.preventDefault();
    uploadArea.classList.add('dragover');
}

// Handle drag leave
function handleDragLeave(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
}

// Handle drop
function handleDrop(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        imageUpload.files = files;
        handleImageUpload({ target: { files: files } });
    }
}

// Show image preview
function showImagePreview() {
    imagePreview.classList.remove('hidden');
    uploadArea.style.display = 'none';
}

// Hide image preview
function hideImagePreview() {
    imagePreview.classList.add('hidden');
    uploadArea.style.display = 'block';
}

// Remove image
function removeImage() {
    imageUpload.value = '';
    previewImage.src = '';
    hideImagePreview();
    hideUploadError();
}

// Show upload error
function showUploadError(message) {
    uploadError.querySelector('p').textContent = message;
    uploadError.classList.remove('hidden');
}

// Hide upload error
function hideUploadError() {
    uploadError.classList.add('hidden');
}

// Show success message
function showSuccessMessage(message) {
    // Create success notification
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.innerHTML = `
        <div style="
            position: fixed;
            top: 20px;
            right: 20px;
            background: #20c997;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(32, 201, 151, 0.3);
            z-index: 1000;
            font-weight: 500;
            animation: slideIn 0.3s ease;
        ">
            ${message}
        </div>
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Add some interactive enhancements
document.addEventListener('DOMContentLoaded', function() {
    // Add loading animation to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.type === 'submit') {
                this.style.pointerEvents = 'none';
                this.innerHTML = 'Booking...';
                
                setTimeout(() => {
                    this.style.pointerEvents = 'auto';
                    this.innerHTML = 'Book Appointment';
                }, 2000);
            }
        });
    });
    
    // Add subtle animations to cards
    const cards = document.querySelectorAll('.scheduler-card, .upload-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

