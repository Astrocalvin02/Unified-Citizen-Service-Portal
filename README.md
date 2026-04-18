# Unified Citizen Service Portal

A full-stack web application for accessing government services with a complete citizen portal experience, featuring a modern frontend and robust Java Spring Boot backend.

## 🚀 Live Demo

**Frontend**: https://astrocalvin02.github.io/Unified-Citizen-Service-Portal/

**Backend**: For full functionality, deploy the backend to a platform like Railway, Render, or Heroku. The frontend expects the backend at `http://localhost:5000` for local development, but can be configured to point to a live backend URL.

## 🏗️ Architecture

- **Frontend**: Vanilla HTML/CSS/JavaScript with responsive design
- **Backend**: Java Spring Boot with JWT authentication and in-memory storage
- **Database**: In-memory H2 for development (easily replaceable with PostgreSQL/MySQL)
- **Containerization**: Docker support for easy deployment

## 📋 Features

### Core Features
- **User Authentication**
  - Register with email, phone, Aadhaar number
  - Secure login with JWT tokens
  - Password validation and toggle visibility
  - Session persistence

- **Services Management**
  - Browse all available government services
  - Search and filter by department and fee
  - View service details and processing times
  - Quick apply functionality

- **Application Management**
  - Apply for services with dynamic forms
  - Multi-file document upload (PDF, JPG, PNG)
  - File preview and removal
  - Application status tracking
  - Real-time status updates

- **Grievance Management**
  - File grievances related to services
  - Track grievance status
  - View grievance history
  - Categorized grievance submission

### UI/UX Features
- **Dark/Light Theme Toggle** - Persistent theme preference
- **Responsive Design** - Mobile-first, works on all devices
- **Accessible** - ARIA labels, semantic HTML, keyboard navigation
- **Modern UI** - Gradient backgrounds, smooth animations, cards layout
- **Loading States** - Spinners for async operations
- **Toast Notifications** - Real-time feedback for user actions
- **Error Handling** - Comprehensive error messages and validation

## 🚀 Quick Start

### Prerequisites
- Node.js (for serving frontend)
- Java 17+ (for backend)
- Maven or Docker (for building backend)

### Running the Application

1. **Start the Backend** (choose one method):

   **Using Docker** (recommended):
   ```bash
   cd backend
   docker compose up --build
   ```

   **Using Maven**:
   ```bash
   cd backend
   mvn spring-boot:run
   ```

   Backend will run on `http://localhost:5000`

2. **Start the Frontend**:
   ```bash
   cd frontend
   python -m http.server 3000
   # or using Node.js
   npx serve . -p 3000
   ```

   Frontend will run on `http://localhost:3000`

3. **Access the Application**:
   - Open `http://localhost:3000` in your browser
   - Register a new account or use demo login
   - Explore services, apply for them, and track status

## 📁 File Structure

```
fullstack/
├── frontend/           # Static HTML/CSS/JS frontend
│   ├── index.html      # Landing page with login/register
│   ├── dashboard.html  # User dashboard with stats and services
│   ├── services.html   # Services catalog with search/filter
│   ├── apply.html      # Service application form with file upload
│   ├── status.html     # Application status tracker and grievances
│   ├── script.js       # Main JavaScript with API integration
│   └── style.css       # Responsive styles with theme support
├── backend/            # Java Spring Boot backend
│   ├── src/main/java/com/example/citizenportal/
│   │   ├── controller/ # REST API controllers
│   │   ├── model/      # Data models
│   │   ├── dto/        # Data transfer objects
│   │   ├── security/   # JWT authentication
│   │   └── repository/ # In-memory data storage
│   ├── pom.xml         # Maven dependencies
│   └── Dockerfile      # Container build config
└── README.md           # This file
```
├── style.css           # All styling (responsive, themes, animations)
└── script.js           # Shared functionality and API integration
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Backend server running on `http://localhost:5000`
- Internet connection for API calls

### Installation

1. **Clone or download the project:**
```bash
cd fullstack
```

2. **Open in a web server:**
```bash
# Using Python 3
python -m http.server 8000

# Or using Node.js http-server
npx http-server

# Or just open index.html in your browser (for basic testing)
```

3. **Access the application:**
```
http://localhost:8000
```

### Backend Setup

The frontend expects a backend server running on `http://localhost:5000`. Ensure the following endpoints are available:

#### Authentication
- `POST /register` - User registration
- `POST /login` - User login

#### Services
- `GET /services` - Fetch all available services

#### Applications
- `POST /apply` - Submit service application
- `GET /status/:userId` - Fetch user's applications

#### Grievances
- `GET /grievance` - Fetch grievances
- `POST /grievance` - Submit new grievance

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 481px - 768px
- **Desktop**: > 768px

## 🎨 Theming

The application supports dark and light themes with automatic persistence:

```javascript
// Toggle theme
toggleTheme();

// Manually set theme
setTheme('dark'); // or 'light'
```

### Theme Colors (Light Mode)
- Primary: `#0077be` (Blue)
- Secondary: `#f7b801` (Gold)
- Success: `#28a745` (Green)
- Warning: `#ffc107` (Yellow)
- Danger: `#dc3545` (Red)

## 🔐 Authentication

### Login Flow
1. User enters email and password
2. Click "Login"
3. API validates credentials
4. JWT token and user data stored in localStorage
5. Redirect to dashboard

### Register Flow
1. User enters: name, email, phone, Aadhaar, password
2. Form validation (email format, phone digits, Aadhaar digits, password strength)
3. Click "Register"
4. API creates account
5. User redirected to login
6. Email and password auto-filled for convenience

### Session Management
- JWT token stored in `localStorage.authToken`
- User data stored in `localStorage.userData` (JSON)
- Automatic logout on 401 Unauthorized
- Manual logout via user menu

## 💾 LocalStorage Keys

```javascript
// Authentication
localStorage.authToken              // JWT token
localStorage.userData               // User object (JSON)

// Theme
localStorage.theme                  // 'light' or 'dark'

// Service Selection
localStorage.selectedServiceId       // Current service ID
localStorage.selectedServiceName     // Current service name
```

## 🎯 API Integration

All API calls use the `fetchFromAPI()` helper function which:
- Automatically adds Authorization header
- Handles 401 errors
- Returns JSON responses
- Includes error handling

### Example API Call
```javascript
fetchFromAPI('/services')
  .then(response => {
    if (response.success) {
      // Handle data
    }
  })
  .catch(error => {
    // Handle error
  });
```

## 📝 Form Validation

### Email Validation
- Must follow standard email format
- Uses regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`

### Phone Validation
- Must be exactly 10 digits
- Uses regex: `/^\d{10}$/`

### Aadhaar Validation
- Must be exactly 12 digits
- Uses regex: `/^\d{12}$/`

### Password Validation
- Login: Minimum 6 characters
- Register: Minimum 8 characters
- Confirmation must match

### File Upload Validation
- Allowed formats: PDF, JPG, PNG
- Maximum file size: 5MB per file
- Maximum files: 10 total
- Drag & drop support

## 🎭 Component Guide

### Page Navigation
- **index.html**: Landing, login, register modals
- **dashboard.html**: User home with stats and popular services
- **services.html**: Full services catalog with advanced filtering
- **apply.html**: Application form with document upload
- **status.html**: Tabs for applications and grievances

### Modals
- Login Modal - Email/password form
- Register Modal - Full registration form
- Application Details Modal - View application status
- Grievance Form Modal - Submit new grievance

### Tables
- Applications Table - Status tracking with filters
- Responsive design with horizontal scroll on mobile

## 🔔 Toast Notifications

Display feedback messages:

```javascript
// Success message (green)
showToast('Operation successful!', 'success');

// Error message (red)
showToast('Something went wrong', 'error');

// Info message (blue)
showToast('Please note...', 'info');
```

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels on form inputs
- ARIA roles on custom elements
- Keyboard navigation support
- Skip links for navigation
- High contrast text
- Focus indicators on interactive elements
- Alternative text for icons

## 🎬 Animations

Smooth transitions for:
- Page load (fadeIn)
- Modal appearance (slideUp)
- Toast notifications (slideInRight)
- Button hover states
- Card hover effects
- Theme switching

## 🛠️ Debugging

Enable debugging in browser console:

```javascript
// Check if user is logged in
isLoggedIn()

// Get user data
JSON.parse(localStorage.getItem('userData'))

// Get auth token
localStorage.getItem('authToken')

// View current theme
document.documentElement.getAttribute('data-theme')

// Clear all data (logout)
clearAuthData()
```

## 📱 Mobile Optimization

- Touch-friendly button sizes (40px minimum)
- Optimized form layouts for small screens
- Horizontal scrolling for tables
- Collapse navigation on mobile
- Readable font sizes
- Adequate spacing and padding

## ⚡ Performance Tips

1. **Reduce API Calls** - Cache data when possible
2. **Lazy Load Images** - Use lazy loading for service icons
3. **Minify CSS/JS** - In production, use minified versions
4. **Use Service Workers** - For offline support (optional)
5. **Optimize Images** - Use appropriate image formats

## 🐛 Troubleshooting

### "Cannot GET /..." Error
- Ensure backend server is running on localhost:5000
- Check backend API endpoints

### Styling Issues
- Clear browser cache (Ctrl+Shift+Delete)
- Check if style.css is loaded
- Verify CSS variable support (most modern browsers)

### Login Not Working
- Check AuthToken in localStorage
- Verify API endpoint response
- Check console for error messages

### File Upload Not Working
- Check file format (PDF, JPG, PNG only)
- Verify file size < 5MB
- Check browser file upload support

## 🔄 Session Timeout

Sessions persist until:
- User manually logs out
- Browser clears localStorage
- API returns 401 Unauthorized
- 7 days (backend configured)

## 📚 Code Examples

### Fetch Services with Error Handling
```javascript
fetchFromAPI('/services')
  .then(response => {
    if (response.success && response.data) {
      renderServices(response.data);
    } else {
      showToast('Failed to load services', 'error');
    }
  })
  .catch(error => {
    console.error('Error:', error);
    showToast('Connection error', 'error');
  });
```

### Submit Form with Loading State
```javascript
async function submitForm(event) {
  event.preventDefault();
  
  const button = event.target.querySelector('[type="submit"]');
  const spinner = button.querySelector('i');
  
  button.disabled = true;
  spinner.style.display = 'inline-block';
  
  try {
    const response = await fetchFromAPI('/endpoint', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    
    if (response.success) {
      showToast('Success!', 'success');
    }
  } catch (error) {
    showToast('Error', 'error');
  } finally {
    button.disabled = false;
    spinner.style.display = 'none';
  }
}
```

## 📖 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Opera 76+

## 🤝 Contributing

To extend the portal:

1. Add new HTML pages in the format: `pagename.html`
2. Link navigation in header of existing pages
3. Add styles to `style.css`
4. Add functionality to `script.js`
5. Follow existing code patterns

## 📄 License

Built for educational and demonstration purposes.

## 📞 Support

For issues or questions:
1. Check browser console for errors
2. Verify backend is running
3. Check network tab for API calls
4. Ensure all files are in same directory

---

**Version**: 1.0.0  
**Last Updated**: 2026-03-08  
**Created with**: HTML5, CSS3, Vanilla JavaScript
