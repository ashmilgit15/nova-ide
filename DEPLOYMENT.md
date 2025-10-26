# 🚀 Nova IDE - Deployment Guide

Complete guide to deploying Nova on free hosting platforms.

---

## 📋 Pre-Deployment Checklist

- [ ] Groq API key obtained
- [ ] GitHub repository created and code pushed
- [ ] Backend tested locally
- [ ] Frontend tested locally
- [ ] Environment variables documented

---

## 🔧 Backend Deployment (Render)

### Step 1: Prepare Backend

1. **Verify requirements.txt**
```bash
cd backend
pip freeze > requirements.txt  # Optional: update dependencies
```

2. **Create Procfile** (optional)
```bash
# backend/Procfile
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

3. **Test locally one more time**
```bash
python main.py
# Visit http://localhost:8000
# Check http://localhost:8000/docs
```

### Step 2: Deploy to Render

1. **Go to [render.com](https://render.com) and sign up**

2. **Click "New +" → "Web Service"**

3. **Connect GitHub repository**
   - Select your Nova repository
   - Click "Connect"

4. **Configure Service**
   - **Name**: `nova-backend` (or your choice)
   - **Region**: Choose closest to your users
   - **Branch**: `main` or `master`
   - **Root Directory**: `backend`
   - **Runtime**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Plan**: Free

5. **Add Environment Variables**
   Click "Advanced" → "Add Environment Variable":
   - Key: `GROQ_API_KEY`
   - Value: `your_actual_groq_api_key`
   
   Add another:
   - Key: `FRONTEND_URL`
   - Value: `https://your-app.vercel.app` (add after frontend deploy)

6. **Click "Create Web Service"**

7. **Wait for deployment** (~5-10 minutes first time)

8. **Test backend**
   - Visit: `https://nova-backend.onrender.com`
   - Should see: `{"status":"online","service":"Nova AI IDE Backend"...}`
   - Visit: `https://nova-backend.onrender.com/docs`
   - Should see: Swagger API documentation

### Important Notes

**⚠️ Render Free Tier Limitations:**
- Spins down after 15 minutes of inactivity
- First request takes 1-2 minutes to wake up
- 750 hours/month free (essentially unlimited)
- No credit card required

**🔄 To prevent spin-down:**
- Use a service like [UptimeRobot](https://uptimerobot.com) to ping every 14 minutes
- Or accept the cold start delay (recommended for free tier)

---

## 🌐 Frontend Deployment (Vercel)

### Step 1: Prepare Frontend

1. **Update environment variables**
```bash
cd frontend
# Edit .env.example to show what's needed
```

2. **Test build locally**
```bash
npm run build
npm start
# Visit http://localhost:3000
```

3. **Commit and push to GitHub** (if not already done)
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### Step 2: Deploy to Vercel

#### Option A: Vercel Dashboard (Recommended)

1. **Go to [vercel.com](https://vercel.com) and sign up**

2. **Click "Add New..." → "Project"**

3. **Import Git Repository**
   - Select your Nova repository
   - Click "Import"

4. **Configure Project**
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

5. **Add Environment Variables**
   - Click "Environment Variables"
   - Add variable:
     - **Name**: `NEXT_PUBLIC_API_URL`
     - **Value**: `https://nova-backend.onrender.com` (your Render URL)
   - For all environments (Production, Preview, Development)

6. **Click "Deploy"**

7. **Wait for deployment** (~2-3 minutes)

8. **Get your URL**
   - Vercel provides: `https://your-app.vercel.app`
   - You can add custom domain later

#### Option B: Vercel CLI

```bash
cd frontend

# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts:
# Set up and deploy? Yes
# Which scope? Your account
# Link to existing project? No
# Project name? nova-ide
# Directory? ./
# Override settings? No

# Add environment variable
vercel env add NEXT_PUBLIC_API_URL
# Paste your Render backend URL
# Select: Production, Preview, Development

# Deploy to production
vercel --prod
```

### Step 3: Update Backend CORS

1. **Go back to Render dashboard**

2. **Open your backend service**

3. **Go to Environment**

4. **Update `FRONTEND_URL`**
   - Change to: `https://your-app.vercel.app`
   - Or add both URLs separated by comma

5. **Redeploy** (Render auto-redeploys on env change)

### Step 4: Test Everything

1. **Visit your Vercel URL**: `https://your-app.vercel.app`

2. **Check backend connection**
   - Open chat panel
   - Should show "Backend connected" (green)
   - If red, check console for errors

3. **Test features**
   - Create a project and file
   - Write Python code and run it
   - Send a chat message to Nova
   - Generate a docstring
   - Export project

4. **Test on mobile/tablet**
   - Should be responsive

---

## 🔐 Security Best Practices

### Environment Variables

**❌ NEVER commit these to Git:**
- `.env`
- `.env.local`
- Any file with API keys

**✅ DO commit:**
- `.env.example` (with placeholder values)
- `.gitignore` (to ignore .env files)

### API Key Protection

1. **Backend side only**
   - Groq API key should ONLY be in backend
   - Never expose in frontend code

2. **Use environment variables**
   - Never hardcode API keys
   - Use `.env` files locally
   - Use platform environment variables in production

3. **Rotate keys if exposed**
   - If you accidentally commit a key, rotate it immediately
   - Generate new key from Groq dashboard

### CORS Configuration

**In production:**
```python
# backend/main.py
allow_origins=[
    "https://your-app.vercel.app",
    "https://custom-domain.com",  # if using custom domain
]
```

**Don't use in production:**
```python
allow_origins=["*"]  # Too permissive!
```

---

## 🎨 Custom Domain (Optional)

### Vercel Custom Domain

1. **Go to Vercel dashboard**
2. **Select your project**
3. **Settings → Domains**
4. **Add domain**: `nova-ide.yourdomain.com`
5. **Follow DNS configuration instructions**
6. **Wait for SSL certificate** (~30 minutes)

### Render Custom Domain

1. **Go to Render dashboard**
2. **Select your service**
3. **Settings → Custom Domains**
4. **Add domain**: `api.yourdomain.com`
5. **Update DNS records as shown**
6. **Update frontend environment variable**

---

## 📊 Monitoring & Analytics

### Vercel Analytics (Free)

1. **Go to Vercel dashboard**
2. **Select project → Analytics**
3. **Enable Analytics** (free for personal projects)
4. **View traffic, performance, errors**

### Render Logs

1. **Go to Render dashboard**
2. **Select service → Logs**
3. **View real-time server logs**
4. **Filter by log level**

### Error Tracking (Optional)

**Add Sentry for error monitoring:**

```bash
npm install @sentry/nextjs
# Configure as per Sentry docs
```

---

## 🔄 Updates & Redeployment

### Backend Updates

1. **Make changes locally**
2. **Test locally**
3. **Push to GitHub**
4. **Render auto-deploys** (if auto-deploy enabled)
5. **Or manually trigger deploy** in Render dashboard

### Frontend Updates

1. **Make changes locally**
2. **Test locally**: `npm run dev`
3. **Build test**: `npm run build`
4. **Push to GitHub**
5. **Vercel auto-deploys** (default)
6. **Or manually trigger**: `vercel --prod`

### Environment Variable Updates

**Backend (Render):**
- Go to service → Environment
- Update variable
- Service auto-redeploys

**Frontend (Vercel):**
- Go to project → Settings → Environment Variables
- Update variable
- Redeploy manually or trigger new commit

---

## 🐛 Common Deployment Issues

### Issue: Backend not connecting

**Symptoms:**
- Chat shows "Backend offline"
- Code execution fails
- Red status indicator

**Solutions:**
1. Check backend URL in frontend env: `NEXT_PUBLIC_API_URL`
2. Verify backend is deployed: visit `https://your-backend.onrender.com`
3. Check CORS settings in backend
4. Wait 1-2 minutes for Render cold start

### Issue: CORS errors in browser console

**Symptoms:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solutions:**
1. Update `FRONTEND_URL` in Render environment
2. Verify CORS settings in `backend/main.py`
3. Include `https://` in URL
4. Redeploy backend after CORS change

### Issue: Build fails on Vercel

**Symptoms:**
```
Error: Build failed with exit code 1
```

**Solutions:**
1. Check build logs in Vercel dashboard
2. Verify all dependencies in `package.json`
3. Test build locally: `npm run build`
4. Check Next.js version compatibility
5. Clear Vercel cache and redeploy

### Issue: API key not working

**Symptoms:**
```
GROQ_API_KEY not found
```

**Solutions:**
1. Verify key is added in Render environment
2. Check for typos in key name
3. Regenerate API key from Groq console
4. Ensure no quotes around key value
5. Redeploy after adding key

### Issue: Code execution timeout

**Symptoms:**
```
Execution timed out after 5 seconds
```

**Solutions:**
1. Increase timeout in frontend: `executeCode(code, 10)`
2. Optimize code to run faster
3. Check Render resource usage
4. Consider upgrading Render plan

---

## 💰 Cost Breakdown

### Free Tier (Current Setup)

| Service | Free Tier | Limits |
|---------|-----------|--------|
| **Render** | ✅ Free | 750 hrs/month, spins down after 15 min |
| **Vercel** | ✅ Free | 100 GB bandwidth, unlimited projects |
| **Groq** | ✅ Free | API rate limits apply |
| **Total** | **$0/month** | Perfect for personal use & testing |

### Paid Tier (If Needed)

| Service | Paid Plan | Features |
|---------|-----------|----------|
| **Render** | $7/month | Always on, faster, more resources |
| **Vercel** | $20/month | Higher bandwidth, better analytics |
| **Groq** | Pay-as-you-go | Higher rate limits |

**When to upgrade:**
- High traffic (>100 users/day)
- Need faster response times
- Want always-on backend
- Require more API calls

---

## ✅ Post-Deployment Checklist

- [ ] Backend deployed and accessible
- [ ] Frontend deployed and accessible
- [ ] Backend shows "Backend connected" in chat
- [ ] Code execution works
- [ ] AI chat responds correctly
- [ ] File creation/management works
- [ ] Project export works
- [ ] Custom domain configured (optional)
- [ ] Monitoring set up
- [ ] README updated with live URLs

---

## 🎉 You're Live!

Congratulations! Nova is now deployed and accessible worldwide.

**Share your deployment:**
- Tweet about it: #NovaIDE
- Share with friends
- Add to your portfolio
- Get feedback from users

**Next steps:**
- Monitor usage and errors
- Gather user feedback
- Plan feature updates
- Consider contributing improvements

---

**Need help?** Open an issue on GitHub or check the main README.

**Happy deploying! 🚀**
