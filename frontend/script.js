// ============================================
// GLOBAL CONFIGURATION
// ============================================
// Use environment variable if available, otherwise default to localhost for development
const API_BASE_URL = (typeof process !== 'undefined' && process.env.REACT_APP_API_URL) 
  ? process.env.REACT_APP_API_URL 
  : (window.__ENV__ && window.__ENV__.API_URL) 
  ? window.__ENV__.API_URL 
  : 'http://localhost:5000';

// Demo data for offline/demo mode
const DEMO_SERVICES = [
    { id: 'service_1', name: 'Birth Certificate', description: 'Apply for a new birth certificate or corrections', department: 'civic', icon: 'fa-file-alt', fee: 50, processingDays: '5-7' },
    { id: 'service_2', name: 'Driving License', description: 'Apply for a new driving license', department: 'transport', icon: 'fa-car', fee: 200, processingDays: 10 },
    { id: 'service_3', name: 'Property Registration', description: 'Register your property', department: 'land', icon: 'fa-home', fee: 1000, processingDays: 15 },
    { id: 'service_4', name: 'Passport', description: 'Apply for a new passport', department: 'legal', icon: 'fa-passport', fee: 500, processingDays: 20 },
    { id: 'service_5', name: 'Electricity Connection', description: 'New electricity connection application', department: 'utility', icon: 'fa-bolt', fee: 150, processingDays: 7 },
    { id: 'service_6', name: 'Domicile Certificate', description: 'Apply for domicile certificate', department: 'civic', icon: 'fa-certificate', fee: 100, processingDays: 5 }
];

const DEMO_APPLICATIONS = [
    { id: 'app_1', user_id: 'demo_user_001', service_id: 'service_1', service_name: 'Birth Certificate', applicant_name: 'John Doe', applicant_email: 'john@example.com', applicant_phone: '9876543210', applicant_aadhaar: '123456789012', status: 'pending', status_remarks: 'Under review', created_at: '2026-03-05T10:30:00Z', expected_completion: '2026-03-12T10:30:00Z' },
    { id: 'app_2', user_id: 'demo_user_001', service_id: 'service_2', service_name: 'Driving License', applicant_name: 'John Doe', applicant_email: 'john@example.com', applicant_phone: '9876543210', applicant_aadhaar: '123456789012', status: 'approved', status_remarks: 'Application approved', created_at: '2026-02-28T10:30:00Z', expected_completion: '2026-03-07T10:30:00Z' }
];

function getStoredDemoData(key, defaultValue) {
    const stored = localStorage.getItem(key);
    if (stored) {
        try {
            return JSON.parse(stored);
        } catch (error) {
            console.warn('Invalid stored demo data for', key, error);
        }
    }
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
}

function saveStoredDemoData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getDemoUsers() {
    const defaultUsers = [{
        id: 'demo_user_001',
        name: 'John Doe',
        email: 'john@example.com',
        phone: '9876543210',
        aadhaar: '123456789012',
        password: 'demo1234'
    }];
    return getStoredDemoData('demoUsers', defaultUsers);
}

function saveDemoUsers(users) {
    saveStoredDemoData('demoUsers', users);
}

function getDemoApplications() {
    return getStoredDemoData('demoApplications', DEMO_APPLICATIONS);
}

function saveDemoApplications(applications) {
    saveStoredDemoData('demoApplications', applications);
}

function getDemoGrievances() {
    return getStoredDemoData('demoGrievances', []);
}

function saveDemoGrievances(grievances) {
    saveStoredDemoData('demoGrievances', grievances);
}

function findDemoUser(email) {
    const users = getDemoUsers();
    return users.find(user => user.email.toLowerCase() === email.toLowerCase());
}

function performDemoLogin(email, password) {
    const user = findDemoUser(email);
    if (user && user.password === password) {
        saveAuthData({
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            aadhaar: user.aadhaar
        }, 'demo_token_' + Date.now());
        return true;
    }
    return false;
}

function performDemoRegistration(registrationData) {
    const existingUser = findDemoUser(registrationData.email);
    if (existingUser) {
        return { success: false, message: 'This email is already registered in demo mode.' };
    }
    const users = getDemoUsers();
    const newUser = {
        id: 'demo_user_' + Date.now(),
        name: registrationData.name,
        email: registrationData.email,
        phone: registrationData.phone,
        aadhaar: registrationData.aadhaar,
        password: registrationData.password
    };
    users.push(newUser);
    saveDemoUsers(users);

    saveAuthData({
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        aadhaar: newUser.aadhaar
    }, 'demo_token_' + Date.now());

    return { success: true, user: newUser };
}

function loginDemoUser() {
    const demoUser = getDemoUsers()[0];
    saveAuthData({
        id: demoUser.id,
        name: demoUser.name,
        email: demoUser.email,
        phone: demoUser.phone,
        aadhaar: demoUser.aadhaar
    }, 'demo_token_' + Date.now());
    showToast('Demo user signed in successfully!', 'success');
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 900);
}

function createDemoApplication(formData) {
    const userId = formData.get('user_id');
    const serviceId = formData.get('service_id');
    const service = DEMO_SERVICES.find(s => s.id === serviceId) || { name: 'Selected Service' };
    const application = {
        id: 'app_' + Date.now(),
        user_id: userId,
        service_id: serviceId,
        service_name: service.name,
        applicant_name: formData.get('name'),
        applicant_email: formData.get('email'),
        applicant_phone: formData.get('phone'),
        applicant_aadhaar: formData.get('aadhaar'),
        status: 'pending',
        status_remarks: 'Application submitted successfully and is under review.',
        created_at: new Date().toISOString(),
        expected_completion: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    };
    const applications = getDemoApplications();
    applications.unshift(application);
    saveDemoApplications(applications);
    return { success: true, data: application };
}

function createDemoGrievance(grievanceData) {
    const grievance = {
        id: 'grievance_' + Date.now(),
        user_id: grievanceData.user_id,
        service_id: grievanceData.service_id || null,
        category: grievanceData.category,
        subject: grievanceData.subject,
        description: grievanceData.description,
        status: 'submitted',
        created_at: new Date().toISOString()
    };
    const grievances = getDemoGrievances();
    grievances.unshift(grievance);
    saveDemoGrievances(grievances);
    return grievance;
}

// ============================================
// THEME MANAGEMENT
// ============================================
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateThemeIcon(theme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }
}

// Setup theme toggle on all pages
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
});

// ============================================
// AUTHENTICATION MANAGEMENT
// ============================================
function isLoggedIn() {
    return !!localStorage.getItem('authToken') && !!localStorage.getItem('userData');
}

function saveAuthData(userData, authToken) {
    localStorage.setItem('userData', JSON.stringify(userData));
    localStorage.setItem('authToken', authToken);
}

function clearAuthData() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    localStorage.removeItem('selectedServiceId');
    localStorage.removeItem('selectedServiceName');
}

function handleLogout() {
    clearAuthData();
    window.location.href = 'index.html';
}

// ============================================
// FORM DISPLAYS (Landing Page)
// ============================================
function showLoginForm() {
    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        loginModal.style.display = 'flex';
    }
}

function closeLoginModal() {
    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        loginModal.style.display = 'none';
    }
}

function showRegisterForm() {
    const registerModal = document.getElementById('registerModal');
    if (registerModal) {
        registerModal.style.display = 'flex';
    }
}

function closeRegisterModal() {
    const registerModal = document.getElementById('registerModal');
    if (registerModal) {
        registerModal.style.display = 'none';
    }
}

function switchToRegister() {
    closeLoginModal();
    showRegisterForm();
}

function switchToLogin() {
    closeRegisterModal();
    showLoginForm();
}

// Close modals when clicking outside
document.addEventListener('click', function(event) {
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    
    if (loginModal && event.target === loginModal) {
        closeLoginModal();
    }
    if (registerModal && event.target === registerModal) {
        closeRegisterModal();
    }
});

// ============================================
// PASSWORD VISIBILITY TOGGLE
// ============================================
function togglePasswordVisibility(inputId) {
    const input = document.getElementById(inputId);
    if (input) {
        if (input.type === 'password') {
            input.type = 'text';
        } else {
            input.type = 'password';
        }
    }
}

// ============================================
// LOGIN HANDLER
// ============================================
function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    // Clear previous errors
    clearFormErrors(['loginEmailError', 'loginPasswordError']);

    // Validate inputs
    let isValid = true;
    if (!validateEmail(email)) {
        showFieldError('loginEmailError', 'Please enter a valid email address');
        isValid = false;
    }
    if (password.length < 6) {
        showFieldError('loginPasswordError', 'Password must be at least 6 characters');
        isValid = false;
    }

    if (!isValid) return;

    const loginBtn = document.getElementById('loginBtn');
    const loginSpinner = document.getElementById('loginSpinner');
    const loginBtnText = document.getElementById('loginBtnText');

    loginBtn.disabled = true;
    loginSpinner.style.display = 'inline-block';
    loginBtnText.textContent = 'Logging in...';

    fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            saveAuthData(data.user, data.token);
            showToast('Login successful!', 'success');
            setTimeout(() => { window.location.href = 'dashboard.html'; }, 1000);
        } else {
            showToast(data.message || 'Login failed. Please try again.', 'error');
        }
    })
    .catch(error => {
        console.warn('Login offline/demo fallback:', error);
        if (performDemoLogin(email, password)) {
            showToast('Logged in with demo account.', 'success');
            setTimeout(() => { window.location.href = 'dashboard.html'; }, 900);
        } else {
            showToast('Connection error. Use demo login: john@example.com / demo1234', 'error');
        }
    })
    .finally(() => {
        loginBtn.disabled = false;
        loginSpinner.style.display = 'none';
        loginBtnText.textContent = 'Login';
    });
}

// ============================================
// REGISTRATION HANDLER
// ============================================
function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const phone = document.getElementById('registerPhone').value.trim();
    const aadhaar = document.getElementById('registerAadhaar').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;

    // Clear previous errors
    clearFormErrors([
        'registerNameError',
        'registerEmailError',
        'registerPhoneError',
        'registerAadhaarError',
        'registerPasswordError',
        'registerConfirmPasswordError'
    ]);

    // Validate inputs
    let isValid = true;

    if (name.length < 3) {
        showFieldError('registerNameError', 'Name must be at least 3 characters');
        isValid = false;
    }

    if (!validateEmail(email)) {
        showFieldError('registerEmailError', 'Please enter a valid email address');
        isValid = false;
    }

    if (!/^\d{10}$/.test(phone)) {
        showFieldError('registerPhoneError', 'Phone must be exactly 10 digits');
        isValid = false;
    }

    if (!/^\d{12}$/.test(aadhaar)) {
        showFieldError('registerAadhaarError', 'Aadhaar must be exactly 12 digits');
        isValid = false;
    }

    if (password.length < 8) {
        showFieldError('registerPasswordError', 'Password must be at least 8 characters');
        isValid = false;
    }

    if (password !== confirmPassword) {
        showFieldError('registerConfirmPasswordError', 'Passwords do not match');
        isValid = false;
    }

    if (!isValid) return;

    // Show loading state
    const registerBtn = document.getElementById('registerBtn');
    const registerSpinner = document.getElementById('registerSpinner');
    const registerBtnText = document.getElementById('registerBtnText');

    registerBtn.disabled = true;
    registerSpinner.style.display = 'inline-block';
    registerBtnText.textContent = 'Registering...';

    // Make API call
    fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            name: name,
            email: email,
            phone: phone,
            aadhaar: aadhaar,
            password: password
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showToast('Registration successful! Please log in.', 'success');
            closeRegisterModal();
            document.getElementById('registerForm').reset();
            
            // Auto-fill login form
            setTimeout(() => {
                document.getElementById('loginEmail').value = email;
                showLoginForm();
            }, 1500);
        } else {
            showToast(data.message || 'Registration failed. Please try again.', 'error');
        }
    })
    .catch(error => {
        console.warn('Registration offline/demo fallback:', error);
        const result = performDemoRegistration({ name, email, phone, aadhaar, password });
        if (result.success) {
            showToast('Registration successful in demo mode! Redirecting...', 'success');
            closeRegisterModal();
            document.getElementById('registerForm').reset();
            setTimeout(() => { window.location.href = 'dashboard.html'; }, 900);
        } else {
            showToast(result.message || 'Connection error. Please try again.', 'error');
        }
    })
    .finally(() => {
        registerBtn.disabled = false;
        registerSpinner.style.display = 'none';
        registerBtnText.textContent = 'Register';
    });
}

// ============================================
// API HELPER FUNCTION
// ============================================
function fetchFromAPI(endpoint, options = {}) {
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };

    // Add authorization token if available
    const authToken = localStorage.getItem('authToken');
    if (authToken) {
        headers['Authorization'] = `Bearer ${authToken}`;
    }

    return fetch(`${API_BASE_URL}${endpoint}`, {
        method: options.method || 'GET',
        headers: headers,
        body: options.body
    })
    .then(response => {
        // Handle 401 Unauthorized
        if (response.status === 401) {
            clearAuthData();
            window.location.href = 'index.html';
            throw new Error('Unauthorized');
        }
        return response.json();
    })
    .catch(error => {
        // Return demo data on error for offline/demo mode
        console.warn('API Error, using demo data:', error.message);
        
        if (endpoint === '/services') {
            return { success: true, data: DEMO_SERVICES };
        }
        if (endpoint.startsWith('/status/')) {
            const userId = endpoint.replace('/status/', '');
            const applications = getDemoApplications().filter(app => app.user_id === userId);
            return { success: true, data: applications };
        }
        if (endpoint === '/grievance') {
            if (options.method && options.method.toUpperCase() === 'POST') {
                const grievanceData = options.body ? JSON.parse(options.body) : {};
                const created = createDemoGrievance(grievanceData);
                return { success: true, data: created };
            }
            return { success: true, data: getDemoGrievances() };
        }
        
        throw error;
    });
}

function submitFormDataToAPI(endpoint, formData) {
    return fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        },
        body: formData
    })
    .then(response => response.json())
    .catch(error => {
        console.warn('Form submit offline/demo fallback:', error);
        if (endpoint === '/apply') {
            return createDemoApplication(formData);
        }
        throw error;
    });
}

// ============================================
// VALIDATION HELPERS
// ============================================
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    return /^\d{10}$/.test(phone);
}

function validateAadhaar(aadhaar) {
    return /^\d{12}$/.test(aadhaar);
}

function showFieldError(fieldId, message) {
    const errorElement = document.getElementById(fieldId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearFieldError(fieldId) {
    const errorElement = document.getElementById(fieldId);
    if (errorElement) {
        errorElement.textContent = '';
    }
}

function clearFormErrors(fieldIds) {
    fieldIds.forEach(fieldId => clearFieldError(fieldId));
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.className = `toast show ${type}`;

    // Auto-hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ============================================
// STRING UTILITIES
// ============================================
function capitalizeString(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

// ============================================
// ERROR HANDLING FOR API CALLS
// ============================================
function handleAPIError(error) {
    console.error('API Error:', error);
    showToast('An error occurred. Please try again.', 'error');
}

// ============================================
// EXPORT FOR TESTING
// ============================================
// These functions are available globally for debugging
window.showToast = showToast;
window.isLoggedIn = isLoggedIn;
window.handleLogout = handleLogout;
window.toggleTheme = toggleTheme;
window.capitalizeString = capitalizeString;
window.validateEmail = validateEmail;
window.validatePhone = validatePhone;
window.validateAadhaar = validateAadhaar;
window.fetchFromAPI = fetchFromAPI;
window.showFieldError = showFieldError;
