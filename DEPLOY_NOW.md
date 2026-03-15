# 🚀 CoupleFriendly - Complete Deployment Script

Your code is ready to go global! Follow these exact steps to deploy in 15 minutes.

---

## STEP 1: Create GitHub Repository (FREE)

### Go to GitHub and create a new repo:

1. **Open browser**: https://github.com/new
2. **Fill in:**
   - Repository name: `couplefriendly`
   - Description: "A romantic watch-together platform for couples 💕"
   - Choose: **Public** (required for free deployment)
   - Initialize with: Nothing (we already have code)
3. **Click**: "Create repository"

### You'll see this screen:
```
…or push an existing repository from the command line

git remote add origin https://github.com/YOUR_USERNAME/couplefriendly.git
git branch -M main
git push -u origin main
```

**Copy the URL** from the screen (it will say YOUR_USERNAME)

---

## STEP 2: Push Code to GitHub

Replace `YOUR_USERNAME` with your actual GitHub username:

```bash
cd c:\Users\hp\Downloads\CoupleFriendly
git remote add origin https://github.com/YOUR_USERNAME/couplefriendly.git
git branch -M main
git push -u origin main
```

**What this does:**
- Connects your local folder to GitHub
- Renames branch to `main`
- Uploads all your code to GitHub

✅ After this, your code will be on GitHub!

---

## STEP 3: Deploy Backend to Render (FREE)

### 3.1 Create Render Account

1. **Open**: https://render.com
2. **Click**: "Get Started" button
3. **Sign up**: Choose "Deploy with GitHub"
4. **Authorize**: Click "Authorize Render"

### 3.2 Create Web Service

1. **In Render dashboard**, click **+ New** → **Web Service**
2. **Select repository**: `couplefriendly`
3. **Click**: "Connect"

### 3.3 Configure Backend Service

Fill in these fields:

| Field | Value |
|-------|-------|
| **Name** | `couplefriendly-api` |
| **Environment** | `Node` |
| **Region** | `Oregon` (default) |
| **Branch** | `main` |
| **Root Directory** | `server` |
| **Build Command** | `npm install` |
| **Start Command** | `node server.js` |

### 3.4 Add Environment Variables

Click **Advanced** → **Environment Variables**

Add these:
```
FRONTEND_URL = https://couplefriendly.vercel.app
NODE_ENV = production
```

### 3.5 Deploy!

Click **Create Web Service**

⏳ **Wait 2-5 minutes** for deployment...

When done, you'll see:
```
✓ Your service is live at https://couplefriendly-api.onrender.com
```

**Copy this URL** - you'll need it next!

---

## STEP 4: Deploy Frontend to Vercel (FREE)

### 4.1 Create Vercel Account

1. **Open**: https://vercel.com
2. **Click**: "Sign Up"
3. **Choose**: "Continue with GitHub"
4. **Authorize**: Grant access to your repos

### 4.2 Import Project

1. **Click**: "Add New" → "Project"
2. **Import Git Repository**
3. **Search**: `couplefriendly` → **Select it**
4. **Click**: "Import"

### 4.3 Configure Frontend

**Project Settings:**
- Project Name: `couplefriendly`
- Framework Preset: `React`
- Root Directory: `client`

**Build Settings:**
- Build Command: `npm run build`
- Output Directory: `build`
- Install Command: `npm install`

### 4.4 Add Environment Variable

Scroll to **Environment Variables** section

Add:
```
REACT_APP_API_URL = https://couplefriendly-api.onrender.com
```

(Use the URL from STEP 3 above)

### 4.5 Deploy!

Click **Deploy**

⏳ **Wait 2-3 minutes**...

When done, you'll see:
```
✓ Congratulations! Your site is now live at https://couplefriendly.vercel.app
```

---

## 🎉 YOU'RE DONE!

Your app is now **LIVE GLOBALLY** at:

```
👉 https://couplefriendly.vercel.app
```

---

## How to Use:

1. **Open in browser**: https://couplefriendly.vercel.app
2. **Enter your name**
3. **Create a room** OR **Join with code**
4. **Share the room code** with your partner
5. **Watch together!** 🎬💕

---

## ✅ Verification Checklist

- [ ] GitHub repo created and code pushed
- [ ] Backend deployed on Render (shows live URL)
- [ ] Frontend deployed on Vercel (shows live URL)
- [ ] Environment variables set on both platforms
- [ ] Can access https://couplefriendly.vercel.app
- [ ] Can create a room and get a code
- [ ] Code appears in URL bar without errors

---

## 🔗 Your URLs

Save these important URLs:

**GitHub Repository:**
```
https://github.com/YOUR_USERNAME/couplefriendly
```

**Live App (Share with partner!):**
```
https://couplefriendly.vercel.app
```

**Backend API:**
```
https://couplefriendly-api.onrender.com
```

---

## ⚠️ Important Notes

**Free Tier Limitations:**

- **Render**: Services auto-spin-down after 15 min inactivity (takes 30 sec to wake up)
  - Upgrade to paid ($7/mo) for 24/7 uptime
  
- **Vercel**: 100GB bandwidth/month (plenty for couples!)
  - Can upgrade for more if needed

---

## 🐛 If Something Goes Wrong

### Backend not connecting?
- Check Render service status (should be green)
- Verify `FRONTEND_URL` env var is correct
- Wait 30 seconds if Render is spinning up

### Frontend shows blank?
- Check browser console (F12)
- Verify `REACT_APP_API_URL` is set correctly
- Sometimes Vercel needs a manual redeploy

### Videos not loading?
- Video URL must be publicly accessible
- Must support CORS
- Try with our test URL first

### Video call not working?
- Need camera/mic permissions
- Check browser privacy settings
- Some networks block WebRTC (use VPN)

---

## 📝 To Update Code Later

Make changes → Push to GitHub:

```bash
cd c:\Users\hp\Downloads\CoupleFriendly
git add .
git commit -m "Update: describe your changes"
git push origin main
```

Both Render and Vercel **auto-deploy** on every push!

---

## 🎬 Test with Video URLs

Free videos to test:
- Short: `https://www.w3schools.com/html/mov_bbb.mp4`
- Medium: `https://test-streams.mux.dev/x36xhzz/x3zzbd.m3u8`
- Long: `https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4`

---

## 💬 Ready to Go?

Your code is in: `c:\Users\hp\Downloads\CoupleFriendly`

**Next action**: 
1. Go to GitHub (https://github.com/new)
2. Create a public repo named `couplefriendly`
3. Come back and run commands from STEP 2

🎉 **That's it! You're going global!** 🌍💕
