# 🚀 Nova AI IDE - Complete Beginner's Deployment Guide

**Zero to Live in 30 Minutes!** 🎉

This guide assumes you know NOTHING about deployment. We'll walk through everything step by step.

---

## 📚 Table of Contents
1. [What You'll Need](#what-youll-need)
2. [Step 1: Get Your API Key](#step-1-get-your-api-key)
3. [Step 2: Push Code to GitHub](#step-2-push-code-to-github)
4. [Step 3: Deploy Backend (Render)](#step-3-deploy-backend-render)
5. [Step 4: Deploy Frontend (Vercel)](#step-4-deploy-frontend-vercel)
6. [Step 5: Connect Everything](#step-5-connect-everything)
7. [Step 6: Test Your Live IDE](#step-6-test-your-live-ide)
8. [Troubleshooting](#troubleshooting)

---

## What You'll Need

Before we start, make sure you have:

- ✅ **Email address** (for signing up)
- ✅ **GitHub account** (free - we'll help you create one)
- ✅ **Your code** (already on your computer)
- ✅ **30 minutes** of focused time

**Cost: $0** - Everything is 100% FREE! 💰

---

## Step 1: Get Your API Key

### What is an API Key?
An API key is like a password that lets your IDE talk to Groq's AI.

### How to Get It:

1. **Go to Groq Console**
   - Open: https://console.groq.com
   - Click **"Sign Up"** (top right)

2. **Create Account**
   - Use Google, GitHub, or Email
   - Verify your email if needed

3. **Get Your API Key**
   - Once logged in, look for **"API Keys"** in the left sidebar
   - Click **"Create API Key"**
   - Give it a name: "Nova IDE"
   - Click **"Create"**

4. **IMPORTANT: Copy & Save Your Key**
   - You'll see something like: `gsk_abc123xyz...`
   - **Copy it NOW** and save it in a text file
   - You can NEVER see this key again!

✅ **Checkpoint:** You should have a long string starting with `gsk_`

---

## Step 2: Push Code to GitHub

### What is GitHub?
GitHub is like Google Drive, but for code. It stores your project online.

### Option A: You Already Have GitHub Account

#### 2A.1 - Create a New Repository

1. **Go to GitHub**
   - Open: https://github.com
   - Log in

2. **Click the "+" icon** (top right)
   - Select **"New repository"**

3. **Fill in Details**
   - **Repository name**: `nova-ai-ide` (or any name you like)
   - **Description**: "Beautiful AI-powered IDE"
   - **Public** (so you can deploy for free)
   - ❌ Don't add README, .gitignore, or license
   - Click **"Create repository"**

4. **You'll see a page with commands** - Keep this tab open!

#### 2A.2 - Push Your Code

Open **Command Prompt** (Windows) or **Terminal** (Mac/Linux):

```bash
# Navigate to your project folder
cd "C:\Users\Ashmil P\Desktop\AI Projects\AI IDE"

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Nova IDE ready for deployment"

# Connect to GitHub (replace YOUR_USERNAME and YOUR_REPO)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push!
git branch -M main
git push -u origin main
```

**Replace:**
- `YOUR_USERNAME` with your GitHub username
- `YOUR_REPO` with your repository name

### Option B: You DON'T Have GitHub Account

1. **Sign Up for GitHub**
   - Go to: https://github.com/signup
   - Enter your email
   - Create a password
   - Pick a username
   - Verify you're human
   - Click **"Create account"**

2. **Then follow Option A above** ☝️

✅ **Checkpoint:** Your code should now be visible on GitHub!

---

## Step 3: Deploy Backend (Render)

### What is Render?
Render hosts your Python backend (the part that runs code and talks to AI).

### 3.1 - Sign Up for Render

1. **Go to Render**
   - Open: https://render.com
   - Click **"Get Started"**

2. **Sign Up**
   - Click **"Sign in with GitHub"** (easiest!)
   - Authorize Render to access GitHub
   - You're in! 🎉

### 3.2 - Create Backend Service

1. **Click "New +"** (top right)
   - Select **"Web Service"**

2. **Connect Your Repository**
   - You'll see your GitHub repos
   - Find and click **"Connect"** on `nova-ai-ide`

3. **Configure the Service**

   Fill in these fields:

   | Field | Value |
   |-------|-------|
   | **Name** | `nova-backend` |
   | **Region** | Choose closest to you (e.g., Ohio) |
   | **Branch** | `main` |
   | **Root Directory** | `backend` |
   | **Runtime** | `Python 3` |
   | **Build Command** | `pip install -r requirements.txt` |
   | **Start Command** | `uvicorn main:app --host 0.0.0.0 --port $PORT` |

4. **Scroll Down to "Environment Variables"**
   - Click **"Add Environment Variable"**
   
   Add this:
   - **Key**: `GROQ_API_KEY`
   - **Value**: Paste your API key from Step 1
   
   Add another one:
   - **Key**: `FRONTEND_URL`
   - **Value**: `*` (we'll change this later)

5. **Select Free Plan**
   - Choose **"Free"** ($0/month)

6. **Click "Create Web Service"**

### 3.3 - Wait for Deployment

- You'll see logs scrolling (this is normal!)
- Wait 5-10 minutes for first deployment
- Look for: **"Your service is live"** 🎉

### 3.4 - Get Your Backend URL

- At the top, you'll see a URL like: `https://nova-backend.onrender.com`
- **COPY THIS URL** - you'll need it soon!

✅ **Checkpoint:** Visit your backend URL - you should see: `{"status":"online"...}`

---

## Step 4: Deploy Frontend (Vercel)

### What is Vercel?
Vercel hosts your beautiful UI (the part users interact with).

### 4.1 - Sign Up for Vercel

1. **Go to Vercel**
   - Open: https://vercel.com
   - Click **"Start Deploying"**

2. **Sign Up**
   - Click **"Continue with GitHub"** (easiest!)
   - Authorize Vercel
   - You're in! 🎉

### 4.2 - Import Your Project

1. **Click "Add New..."**
   - Select **"Project"**

2. **Import Git Repository**
   - Find `nova-ai-ide`
   - Click **"Import"**

3. **Configure Project**

   Vercel auto-detects Next.js! But we need to set:

   | Field | Value |
   |-------|-------|
   | **Framework Preset** | Next.js (auto-detected) |
   | **Root Directory** | `frontend` ⬅️ IMPORTANT! |
   | **Build Command** | Leave default |
   | **Output Directory** | Leave default |

4. **Add Environment Variable**
   - Click **"Environment Variables"**
   - Add variable:
     - **Name**: `NEXT_PUBLIC_API_URL`
     - **Value**: Your Render backend URL (from Step 3.4)
       - Example: `https://nova-backend.onrender.com`
       - ⚠️ NO trailing slash!
   - Check all three: Production, Preview, Development

5. **Click "Deploy"**

### 4.3 - Wait for Deployment

- You'll see a nice animation
- Wait 2-3 minutes
- Look for: **"Congratulations!"** 🎉

### 4.4 - Get Your Frontend URL

- You'll see a URL like: `https://nova-ai-ide-abc123.vercel.app`
- **COPY THIS URL**

✅ **Checkpoint:** Click "Visit" - you should see your beautiful IDE!

---

## Step 5: Connect Everything

### We need to tell the backend where the frontend lives!

1. **Go back to Render dashboard**
   - Open: https://dashboard.render.com
   - Click on `nova-backend`

2. **Update Environment Variable**
   - Click **"Environment"** (left sidebar)
   - Find `FRONTEND_URL`
   - Click **"Edit"**
   - Change value to your Vercel URL (from Step 4.4)
     - Example: `https://nova-ai-ide-abc123.vercel.app`
   - Click **"Save Changes"**

3. **Wait for Redeploy**
   - Render will automatically redeploy (1-2 minutes)
   - Wait for "Live" status

✅ **Checkpoint:** Both services should now be "Live"

---

## Step 6: Test Your Live IDE

### Let's make sure everything works!

1. **Open Your IDE**
   - Go to your Vercel URL
   - Should load instantly

2. **Test Code Execution**
   - You'll see a welcome file with Python code
   - Click **"Run Code"** (green button)
   - ⏳ First run takes 1-2 minutes (Render cold start)
   - Should see beautiful ASCII art output! 🎨

3. **Test AI Chat**
   - Click **"Chat with Nova"** (purple button)
   - Type: "Hi Nova! Can you help me code?"
   - Nova should respond (takes 3-5 seconds)

4. **Test File Management**
   - Click **"+ New File"** in sidebar
   - Name it: `test.py`
   - Write some code
   - Save with Ctrl+S
   - Works? ✅

5. **Test Project Export**
   - Click **Download icon** (📥) top right
   - Click **"Export Project"**
   - Should download a .zip file

### ✅ All working? YOU'RE LIVE! 🚀🎉

---

## 🎉 Success! What Now?

### Share Your IDE

You now have a live URL! Share it with:
- Friends
- Twitter/X: "I built an AI IDE! Check it out: [your-url]"
- LinkedIn: Add to your projects
- Portfolio: Showcase your work

### Custom Domain (Optional)

Want something like `nova.yourdomain.com`?

1. **Buy a domain** (Namecheap, GoDaddy, etc.)
2. **In Vercel**:
   - Project Settings → Domains
   - Add your domain
   - Follow DNS instructions

### Monitor Your IDE

**Vercel Dashboard**: See visitor stats, errors, performance

**Render Dashboard**: View server logs, uptime

---

## 🐛 Troubleshooting

### Problem: "Backend offline" in chat

**Cause:** Render free tier sleeps after 15 minutes

**Solution:**
1. Wait 1-2 minutes (it's waking up!)
2. Check Render dashboard - is service "Live"?
3. Verify `FRONTEND_URL` matches your Vercel URL exactly

### Problem: Code execution fails

**Symptoms:** Red error message

**Solutions:**
1. Wait 2 minutes (cold start)
2. Check browser console (F12) for errors
3. Verify `NEXT_PUBLIC_API_URL` in Vercel settings
4. Make sure backend URL has no trailing slash

### Problem: AI chat not working

**Symptoms:** No response or error

**Solutions:**
1. Check Groq API key is correct in Render
2. Verify you have API quota left (Groq console)
3. Check Render logs for errors:
   - Render dashboard → Logs
   - Look for "GROQ_API_KEY" errors

### Problem: Build fails on Vercel

**Symptoms:** Deployment failed

**Solutions:**
1. Check Vercel build logs
2. Verify `Root Directory` is set to `frontend`
3. In terminal, test: `cd frontend && npm run build`
4. Clear Vercel cache: Settings → General → Clear Cache

### Problem: "Module not found" errors

**Cause:** Missing dependencies

**Solutions:**
1. In your project: `cd frontend && npm install`
2. Push changes: `git add . && git commit -m "fix" && git push`
3. Vercel auto-redeploys

### Still stuck?

**Check these:**
- ✅ Render service is "Live" (green)
- ✅ Vercel deployment succeeded
- ✅ API key starts with `gsk_`
- ✅ URLs have no trailing slashes
- ✅ `Root Directory` in Vercel is `frontend`
- ✅ Both environment variables are set correctly

**Browser console** (F12): Look for red errors

**Render logs**: Check for Python errors

---

## 💰 Free Tier Limits

### What's Free Forever?

| Service | Free Tier |
|---------|-----------|
| **Render** | 750 hours/month (enough for 24/7) |
| **Vercel** | 100GB bandwidth/month |
| **Groq** | Good API quota for personal use |
| **GitHub** | Unlimited public repos |

### What Happens When Backend Sleeps?

- **After 15 minutes** of no activity, Render sleeps
- **First request** takes 1-2 minutes to wake up
- **Subsequent requests** are fast
- This is normal for free tier!

### Want Always-On Backend?

**Option 1:** Use UptimeRobot (free)
- Pings your backend every 5 minutes
- Keeps it awake

**Option 2:** Upgrade Render
- $7/month for always-on
- Faster, more reliable

For personal use, free tier is perfect! 👍

---

## 📝 Quick Reference

### Your URLs (fill these in)

```
Backend (Render):  https://_____________.onrender.com
Frontend (Vercel): https://_____________.vercel.app
GitHub Repo:       https://github.com/_____________/_____________
```

### Commands You Used

```bash
# Push code to GitHub
git add .
git commit -m "update"
git push

# Test frontend locally
cd frontend
npm run dev

# Test backend locally
cd backend
python main.py
```

### Where Things Are

```
Project Structure:
├── frontend/          → Vercel deploys this
│   ├── components/    → UI components
│   ├── pages/         → Next.js pages
│   └── utils/         → Helper functions
│
├── backend/           → Render deploys this
│   ├── main.py        → FastAPI server
│   └── requirements.txt → Python packages
│
└── README.md          → Project info
```

---

## 🎓 You Did It!

**Congratulations!** 🎉 You've successfully deployed a full-stack AI IDE!

You now know:
- ✅ How to deploy to Render (backend)
- ✅ How to deploy to Vercel (frontend)
- ✅ How to connect services together
- ✅ How to use environment variables
- ✅ How to troubleshoot deployments

### Level Up!

Want to learn more?
- Explore the code
- Customize the UI
- Add new features
- Deploy other projects

**Happy coding!** 🚀💻

---

**Questions?** Open an issue on GitHub!

**Built by:** You! (with Nova AI)

**Share:** #NovaIDE #WebDev #AICode
