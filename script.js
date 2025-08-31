// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get the app container
    const appContainer = document.getElementById('app');
    
    // Create the main login container
    const loginContainer = document.createElement('div');
    loginContainer.className = 'login-container';
    
    // Create the heading
    const heading = document.createElement('h1');
    heading.className = 'login-heading';
    heading.textContent = 'Login';
    
    // Create the form
    const form = document.createElement('form');
    form.id = 'loginForm';
    
    // Create email form group
    const emailGroup = createFormGroup('email', 'Email', 'email', 'Enter your email');
    
    // Create password form group
    const passwordGroup = createFormGroup('password', 'Password', 'password', 'Enter your password');
    
    // Create login button
    const loginButton = document.createElement('button');
    loginButton.type = 'submit';
    loginButton.className = 'login-button';
    loginButton.textContent = 'Login';
    
    // Append all elements to the form
    form.appendChild(emailGroup);
    form.appendChild(passwordGroup);
    form.appendChild(loginButton);
    
    // Append heading and form to the container
    loginContainer.appendChild(heading);
    loginContainer.appendChild(form);
    
    // Append the container to the app
    appContainer.appendChild(loginContainer);
    
    // Add form submission event listener
    form.addEventListener('submit', handleFormSubmission);
    
    // Add real-time validation
    addRealTimeValidation();
});

// Function to create a form group with label, input, and error message
function createFormGroup(id, labelText, inputType, placeholder) {
    const formGroup = document.createElement('div');
    formGroup.className = 'form-group';
    
    // Create label
    const label = document.createElement('label');
    label.className = 'form-label';
    label.htmlFor = id;
    label.textContent = labelText;
    
    // Create input
    const input = document.createElement('input');
    input.type = inputType;
    input.id = id;
    input.className = 'form-input';
    input.placeholder = placeholder;
    input.required = true;
    
    // Create error message
    const errorMessage = document.createElement('div');
    errorMessage.className = 'error-message';
    errorMessage.id = `${id}Error`;
    
    // Append elements to form group
    formGroup.appendChild(label);
    formGroup.appendChild(input);
    formGroup.appendChild(errorMessage);
    
    return formGroup;
}

// Function to handle form submission
function handleFormSubmission(event) {
    event.preventDefault();
    
    // Get form elements
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const loginButton = document.querySelector('.login-button');
    
    // Get values
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    
    // Validate form
    if (!validateForm(email, password)) {
        return;
    }
    
    // Show loading state
    loginButton.classList.add('loading');
    loginButton.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        // Remove loading state
        loginButton.classList.remove('loading');
        loginButton.disabled = false;
        
        // Show success message
        showSuccessMessage(email, password);
        
        // Reset form
        resetForm();
    }, 1500);
}

// Function to validate the form
function validateForm(email, password) {
    let isValid = true;
    
    // Reset all error states
    clearAllErrors();
    
    // Validate email
    if (!email) {
        showError('email', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    } else {
        showSuccess('email');
    }
    
    // Validate password
    if (!password) {
        showError('password', 'Password is required');
        isValid = false;
    } else if (password.length < 6) {
        showError('password', 'Password must be at least 6 characters long');
        isValid = false;
    } else {
        showSuccess('password');
    }
    
    return isValid;
}

// Function to validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Function to show error message
function showError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorElement = document.getElementById(`${fieldId}Error`);
    
    input.classList.add('error');
    input.classList.remove('success');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

// Function to show success state
function showSuccess(fieldId) {
    const input = document.getElementById(fieldId);
    input.classList.add('success');
    input.classList.remove('error');
}

// Function to clear all errors
function clearAllErrors() {
    const inputs = document.querySelectorAll('.form-input');
    const errorMessages = document.querySelectorAll('.error-message');
    
    inputs.forEach(input => {
        input.classList.remove('error', 'success');
    });
    
    errorMessages.forEach(error => {
        error.classList.remove('show');
    });
}

// Function to show success message with form data
function showSuccessMessage(email, password) {
    // Create success notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideInRight 0.5s ease;
        max-width: 300px;
    `;
    
    notification.innerHTML = `
        <h4 style="margin: 0 0 10px 0;">Login Successful!</h4>
        <p style="margin: 0 0 5px 0;"><strong>Email:</strong> ${email}</p>
        <p style="margin: 0;"><strong>Password:</strong> ${'*'.repeat(password.length)}</p>
    `;
    
    // Add CSS animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.5s ease reverse';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 5000);
}

// Function to reset the form
function resetForm() {
    const form = document.getElementById('loginForm');
    form.reset();
    clearAllErrors();
}

// Function to add real-time validation
function addRealTimeValidation() {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    // Email real-time validation
    emailInput.addEventListener('blur', function() {
        const email = this.value.trim();
        if (email && !isValidEmail(email)) {
            showError('email', 'Please enter a valid email address');
        } else if (email) {
            showSuccess('email');
        }
    });
    
    // Password real-time validation
    passwordInput.addEventListener('blur', function() {
        const password = this.value.trim();
        if (password && password.length < 6) {
            showError('password', 'Password must be at least 6 characters long');
        } else if (password) {
            showSuccess('password');
        }
    });
    
    // Clear errors on input
    emailInput.addEventListener('input', function() {
        if (this.classList.contains('error')) {
            this.classList.remove('error');
            document.getElementById('emailError').classList.remove('show');
        }
    });
    
    passwordInput.addEventListener('input', function() {
        if (this.classList.contains('error')) {
            this.classList.remove('error');
            document.getElementById('passwordError').classList.remove('show');
        }
    });
}
