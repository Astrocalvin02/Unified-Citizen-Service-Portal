# Quick Start Guide

## 🚀 Quick Setup (5 minutes)

### Step 1: Start Backend Server
```bash
# Make sure your backend is running on localhost:5000
# The API should respond to POST /login, GET /services, etc.
```

### Step 2: Start Frontend Server
```bash
# Navigate to the fullstack folder
cd fullstack

# Option A: Using Python 3
python -m http.server 8000

# Option B: Using Node.js http-server
npm install -g http-server
http-server

# Option C: Using npm
npx http-server -p 8000
```

### Step 3: Open in Browser
```
http://localhost:8000
```

### Step 4: Test the Application

#### Test Registration:
1. Click "Register" on landing page
2. Fill in details:
   - Name: John Doe
   - Email: john@example.com
   - Phone: 9876543210
   - Aadhaar: 123456789012
   - Password: SecurePass123 (minimum 8 characters)
3. Click "Register"
4. You should see success message

#### Test Login:
1. Click "Login"
2. Enter credentials from registration
3. Click "Login"
4. Should redirect to dashboard

#### Test Services:
1. Navigate to "Services" page
2. See all available services
3. Use search box to find services
4. Filter by department or fee
5. Click "Apply Now" on any service

#### Test Application:
1. On "Apply" page, select a service
2. Fill applicant information (should be pre-filled)
3. Upload documents (drag & drop or click browse)
4. Click "Submit Application"
5. Should redirect to status page

#### Test Status Tracking:
1. Go to "Status" page
2. View applications table with filters
3. Click eye icon to view details
4. Switch to "Grievances" tab
5. Click "File New Grievance"
6. Submit grievance form

---

## 🎨 Theme Testing

### Toggle Dark/Light Theme:
1. Click moon icon in header (top-right)
2. Application switches to dark theme
3. Refresh page - theme persists
4. Click sun icon to switch back

---

## 📱 Responsive Testing

### Test Mobile View:
1. Open DevTools (F12)
2. Click device toggle (mobile icon)
3. Select iPhone or mobile device
4. Resize and test responsiveness
5. Check:
   - Navigation collapses
   - Forms stack properly
   - Tables scroll horizontally
   - Buttons are touch-friendly

---

## 🐛 Browser Console Testing

Open DevTools (F12) and test these commands:

```javascript
// Check authentication
isLoggedIn()  // Should return true/false

// Get user data
JSON.parse(localStorage.getItem('userData'))

// Get auth token
localStorage.getItem('authToken')

// Test theme
document.documentElement.getAttribute('data-theme')

// Show toast notification
showToast('This is a test message', 'success')

// Logout
handleLogout()
```

---

## 📚 File Descriptions

| File | Purpose |
|------|---------|
| **index.html** | Landing page with login/register forms |
| **dashboard.html** | Main dashboard with stats and quick access |
| **services.html** | Services catalog with search/filter |
| **apply.html** | Application form with file upload |
| **status.html** | Track applications and submit grievances |
| **style.css** | All styling (responsive, themes, animations) |
| **script.js** | Shared JS (auth, API, utilities) |
| **README.md** | Full documentation |
| **API_REFERENCE.md** | Backend API endpoints reference |

---

## 🔧 Customization

### Change API URL:
Edit `script.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000';  // Change this
```

### Change Colors:
Edit `style.css` root variables:
```css
:root {
    --primary-color: #0077be;  /* Change this */
    --secondary-color: #f7b801;  /* Or this */
}
```

### Add New Pages:
1. Create `newpage.html`
2. Copy header/navigation from existing page
3. Add to navigation links in all pages
4. Add page-specific JS in script tag

---

## ✅ Checklist Before Deployment

- [ ] Backend API running on correct port
- [ ] All CORS headers configured
- [ ] API endpoints match reference document
- [ ] Test registration with valid email
- [ ] Test login/logout flow
- [ ] Test service applications
- [ ] Test file uploads
- [ ] Test on mobile devices
- [ ] Test dark/light theme toggle
- [ ] Check console for errors
- [ ] Verify all buttons work
- [ ] Test form validation
- [ ] Verify responsive design

---

## 🆘 Troubleshooting

### Issue: Profile/Settings pages show 404
**Solution:** Features are placeholders - modify dashboard.html to add functionality

### Issue: Images/icons not showing
**Solution:** Check Font Awesome CDN link in HTML head section

### Issue: Styles not applying
**Solution:** Clear browser cache (Ctrl+Shift+Delete) and refresh

### Issue: Can't upload files
**Solution:** Check backend accepts multipart/form-data on POST /apply

### Issue: Login not working
**Solution:** Check backend is running and /login endpoint exists

### Issue: Dark theme not saving
**Solution:** Check localStorage is enabled in browser

---

## 📊 Pre-loaded Test Data

When testing, you can use:

**Test User Credentials:**
```
Email: test@example.com
Phone: 9876543210
Aadhaar: 123456789012
Password: TestPass123
```

---

## 🎯 Feature Testing Checklist

### Authentication ✓
- [ ] Register with valid data
- [ ] Register validation (invalid email, short password)
- [ ] Login with credentials
- [ ] Login error handling
- [ ] Session persistence (refresh page)
- [ ] Logout functionality
- [ ] Protected pages redirect to login

### Services ✓
- [ ] View all services
- [ ] Search services by name
- [ ] Filter by department
- [ ] Filter by fee range
- [ ] Reset/clear filters
- [ ] View service details
- [ ] Apply for service

### Applications ✓
- [ ] Pre-fill user data
- [ ] Select service
- [ ] Fill application form
- [ ] Upload single file
- [ ] Upload multiple files
- [ ] Remove uploaded file
- [ ] File validation (type, size)
- [ ] Submit application
- [ ] View application list
- [ ] Filter by status
- [ ] View application details

### Grievances ✓
- [ ] View grievances list
- [ ] File new grievance
- [ ] Select related service
- [ ] Choose category
- [ ] Submit grievance
- [ ] View grievance status
- [ ] Character counter on description

### UI/UX ✓
- [ ] Theme toggle works
- [ ] Theme persists after refresh
- [ ] Responsive on mobile
- [ ] Responsive on tablet
- [ ] Responsive on desktop
- [ ] Toast notifications show
- [ ] Loading spinners appear
- [ ] Error messages display
- [ ] Form validation works
- [ ] Modal open/close
- [ ] Dropdown menus work
- [ ] All buttons clickable
- [ ] Links navigate correctly

---

## 🚀 Performance Tips

1. **Minify CSS/JS** for production
2. **Compress images** if adding custom ones
3. **Enable gzip** on server
4. **Use CDN** for Font Awesome
5. **Cache API responses** where appropriate
6. **Lazy load** images if many
7. **Service Workers** for offline support (optional)

---

## 📞 Getting Help

1. **Check browser console** - Most errors show there
2. **Check Network tab** - See API requests/responses
3. **Review README.md** - Complete documentation
4. **Check API_REFERENCE.md** - API endpoint details
5. **Test with console commands** - Verify state

---

## ✨ Next Steps

1. ✅ Files created
2. ✅ Start backend
3. ✅ Start frontend
4. ✅ Test all features
5. ✅ Customize styling (optional)
6. ✅ Add more services
7. ✅ Deploy to production

---

**Happy testing! 🎉**

For detailed information, see README.md and API_REFERENCE.md
