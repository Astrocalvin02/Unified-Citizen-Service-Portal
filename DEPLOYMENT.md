# Deployment Guide for Vercel

This guide explains how to deploy your full-stack Citizen Service Portal application.

## 📋 Prerequisites

1. **Vercel Account** - Sign up at https://vercel.com
2. **GitHub Account** - Your code must be on GitHub (Vercel integrates with Git)
3. **Git** - Version control system
4. **Backend Hosting** - Account on Railway, Render, or Heroku (for Java backend)

## 🚀 Part 1: Deploy Frontend to Vercel

### Step 1: Push Your Code to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Citizen Service Portal"

# Create a repository on GitHub, then push:
git remote add origin https://github.com/YOUR_USERNAME/citizen-portal.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to https://vercel.com and sign in
2. Click **"Add New..."** → **"Project"**
3. Select **"Import Git Repository"**
4. Paste your GitHub repository URL
5. Click **"Import"**
6. Configure project settings:
   - **Framework Preset**: Other (since it's vanilla HTML/CSS/JS)
   - **Root Directory**: `frontend` (if needed)
   - **Build Command**: Leave blank (or `echo 'No build needed'`)
   - **Output Directory**: `frontend`

7. Add **Environment Variables**:
   - Go to **Settings** → **Environment Variables**
   - Add: `REACT_APP_API_URL` = `https://your-backend-url.com`
   
8. Click **"Deploy"**

✅ Your frontend will be live at a URL like: `https://citizen-portal.vercel.app`

---

## 🔧 Part 2: Deploy Backend to Railway/Render

### Option A: Deploy to Railway (Recommended for Java)

1. Go to https://railway.app and sign up
2. Click **"Create New Project"** → **"Deploy from GitHub"**
3. Select your repository
4. Railway auto-detects it's a Maven/Java project
5. Configure environment variables if needed
6. Click **"Deploy"**
7. Your backend URL will be something like: `https://citizen-backend-prod.up.railway.app`

### Option B: Deploy to Render

1. Go to https://render.com and sign up
2. Click **"New"** → **"Web Service"**
3. Select **"Build and deploy from a Git repository"**
4. Connect your GitHub account
5. Select your repository
6. Configure:
   - **Environment**: Docker
   - **Build Command**: `mvn clean package`
   - **Start Command**: `java -jar target/citizen-backend-0.0.1-SNAPSHOT.jar`
7. Add environment variables if needed
8. Click **"Create Web Service"**

---

## 🔗 Part 3: Connect Frontend to Backend

1. Get your backend URL from Railway/Render (e.g., `https://citizen-backend.up.railway.app`)
2. Go back to your Vercel project settings
3. Update the `REACT_APP_API_URL` environment variable with your backend URL
4. Vercel will automatically redeploy with the new URL

---

## ✅ Testing

After deployment:

1. Visit your Vercel frontend URL
2. Test all features:
   - Login/Register (uses demo data by default)
   - Browse services
   - Apply for services
   - Check application status
   - File grievances

3. If backend API calls fail, check:
   - Backend URL in environment variables
   - CORS settings in backend (should be configured)
   - Backend is running and accessible

---

## 🐛 Troubleshooting

### Frontend shows "Cannot reach backend"
- Check `REACT_APP_API_URL` in Vercel environment variables
- Verify backend is deployed and running
- Check CORS configuration in Java backend

### Backend won't start on Railway/Render
- Check logs in the hosting platform
- Verify Java version (project uses Java 17)
- Ensure port is set correctly (should be 5000 or configurable via PORT env var)

### Pages not routing correctly
- Vercel configuration already handles SPA routing in `vercel.json`
- Clear browser cache and refresh

---

## 📝 Next Steps

1. Update backend to use environment variables for port:
```java
server.port=${PORT:5000}
```

2. Add production database (PostgreSQL) instead of in-memory storage

3. Set up CI/CD for automatic deployments on git push

---

## 📚 Useful Links

- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app)
- [Render Docs](https://render.com/docs)
- [Spring Boot Deployment](https://spring.io/guides/gs/spring-boot/)
