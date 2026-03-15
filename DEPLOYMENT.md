# 🚀 CoupleFriendly Deployment Guide

Complete step-by-step guide to deploy CoupleFriendly globally with Vercel and Render.

## Prerequisites

- GitHub Account (https://github.com)
- Vercel Account (https://vercel.com)
- Render Account (https://render.com)
- Git installed on your computer

## Step 1: Prepare Your Code for GitHub

### 1.1 Initialize Git Repository

```bash
cd C:\Users\hp\Downloads\CoupleFriendly
git init
git config user.name "Your Name"
git config user.email "your-email@example.com"
git add .
git commit -m "CoupleFriendly initial commit"
git branch -M main
```

### 1.2 Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `couplefriendly`
3. Description: "A romantic watch-together platform for couples"
4. Choose **Public** (so you can use free deployment)
5. Click "Create repository"

### 1.3 Push Code to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/couplefriendly.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## Step 2: Deploy Backend to Render

### 2.1 Create Render Account

1. Go to https://render.com
2. Click "Get Started"
3. Sign up with GitHub
4. Authorize Render to access your repositories

### 2.2 Create Web Service

1. Click the **+** button → Select **Web Service**
2. Choose "Deploy existing GitHub repo"
3. Select `couplefriendly` repository

### 2.3 Configure Backend Service

**Basic Settings:**
- **Name**: `couplefriendly-api`
- **Environment**: Node
- **Region**: Keep default (or choose closest to you)
- **Branch**: main
- **Build Command**: `cd server && npm install`
- **Start Command**: `node server.js`

**Advanced Settings:**
- **Root Directory**: `server`

### 2.4 Add Environment Variables

Click "Advanced" and add these environment variables:

```
FRONTEND_URL = https://couplefriendly.vercel.app
NODE_ENV = production
PORT = 5000
```

### 2.5 Deploy

- Click **Deploy Web Service**
- Wait for deployment (2-5 minutes)
- Get your backend URL (e.g., `https://couplefriendly-api.onrender.com`)

**Note**: Render free tier services auto-spin down after 15 minutes of inactivity. Upgrade to paid if you want 24/7 uptime.

---

## Step 3: Deploy Frontend to Vercel

### 3.1 Create Vercel Account

1. Go to https://vercel.com
2. Click "Sign Up"
3. Choose "Continue with GitHub"
4. Authorize Vercel to access your repositories

### 3.2 Import Project

1. Click **Add New** → **Project**
2. Select `couplefriendly` repository
3. Click **Import**

### 3.3 Configure Frontend

**Settings:**
- **Project Name**: `couplefriendly`
- **Framework Preset**: React
- **Root Directory**: `client`

**Build Configuration:**
- **Build Command**: `npm run build`
- **Output Directory**: `build`

### 3.4 Add Environment Variables

Click **Environment Variables** and add:

```
REACT_APP_API_URL = https://couplefriendly-api.onrender.com
```

Replace the URL with your actual Render backend URL.

### 3.5 Deploy

- Click **Deploy**
- Wait for deployment (2-3 minutes)
- Your frontend URL: `https://couplefriendly.vercel.app`

---

## Step 4: Update Environment Variables

### 4.1 Update Backend (Render)

1. Go to your Render service dashboard
2. Click **Environment** on the left
3. Update `FRONTEND_URL` to your Vercel URL:
   ```
   FRONTEND_URL = https://couplefriendly.vercel.app
   ```
4. Click **Save Changes**
5. Service auto-redeploys

### 4.2 Verify Frontend (Vercel)

Your frontend should already have the correct backend URL.

---

## Step 5: Test Your Deployment

### 5.1 Visit Your Live App

Open your browser and go to:
```
https://couplefriendly.vercel.app
```

### 5.2 Test Functionality

**Local Testing (before deployment):**
1. Open `http://localhost:3000` in two browser windows
2. Create a room in one
3. Join with code in the other
4. Test all features:
   - ✅ Video sharing (load a video URL)
   - ✅ Play/pause sync
   - ✅ Heart reactions
   - ✅ Video call (needs camera permission)
   - ✅ Screenshots

**Live Testing:**
1. Open app on two different devices
2. Create and join room
3. Test real-time synchronization
4. Share with your partner!

---

## Deployment URLs

Once deployed, share this with your partner:

```
👉 https://couplefriendly.vercel.app
```

That's it! They can open this link, create or join a room, and watch together!

---

## Troubleshooting

### Issue: Backend not connecting
**Solution:**
1. Check Render service is running (green status)
2. Verify `FRONTEND_URL` is set correctly in Render
3. Check CORS is enabled in server.js
4. Wait 5 minutes for Render to fully deploy

### Issue: CORS errors
**Solution:**
Make sure `FRONTEND_URL` environment variable on Render is exactly:
```
https://couplefriendly.vercel.app
```

### Issue: Video call not working
**Solution:**
- Need camera/microphone permissions
- Must use HTTPS (both Vercel and Render use HTTPS)
- Some firewalls block WebRTC - use a VPN if needed

### Issue: WebRTC connection fails
**Solution:**
1. Check browser console for errors
2. Ensure both users have working internet
3. Try refreshing the page
4. Different networks may cause issues (try over internet, not just LAN)

### Issue: Changes not updating after push
**Solution:**
1. Verify code pushed to GitHub:
   ```bash
   git log --oneline
   ```
2. Check Render/Vercel deployment logs
3. Manual redeploy:
   - Render: Click "Manual Deploy" button
   - Vercel: Redeploy from dashboard

---

## Advanced Customizations

### Custom Domain (Optional)

**For Vercel:**
1. Buy domain (e.g., GoDaddy, Namecheap)
2. Go to Vercel → Project Settings → Domains
3. Add your domain
4. Follow DNS configuration instructions

**For Render:**
1. Similar process in Render dashboard
2. Update `FRONTEND_URL` if changing domain

### Upgrade Plans

**Render:**
- Free tier: Spins down after 15 min inactivity
- Paid: Continuous uptime ($7+/month)

**Vercel:**
- Free tier: 100GB bandwidth/month
- Paid: More features ($20+/month)

---

## Performance Tips

1. **Video files**: Use publicly hosted videos (YouTube embed, Cloudinary, etc.)
2. **Large files**: Compress screenshots before downloading
3. **Network**: Lower video quality on slow connections
4. **Browser**: Chrome has best WebRTC support

---

## Security Notes

- ✅ Room codes are random (very hard to guess)
- ✅ Only 2 people per room (enforced on server)
- ✅ No user authentication needed
- ✅ WebRTC data is end-to-end encrypted
- ✅ Screenshots are stored locally in browser (not on server)
- ✅ No personal data stored on either platform

---

## Support & Updates

Always keep your GitHub repo updated:

```bash
git add .
git commit -m "Update: description of changes"
git push origin main
```

Both Vercel and Render auto-deploy on every push!

---

## Next Steps

1. ✅ Deploy both services
2. ✅ Test with your partner
3. ✅ Share the link: https://couplefriendly.vercel.app
4. ✅ Enjoy watching together! 💕

Happy watching! 🎬
