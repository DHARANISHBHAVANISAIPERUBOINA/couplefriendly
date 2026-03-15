# 🔧 ENVIRONMENT VARIABLES - COMPLETE GUIDE

This file explains every environment variable your app uses.

---

## 🛠️ LOCAL DEVELOPMENT (.env files)

### Backend (server/.env)

```env
PORT=5000
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

**What each does:**
- `PORT` - Which port backend runs on
- `FRONTEND_URL` - Where frontend is running (for CORS)
- `NODE_ENV` - Development mode (more logging)

### Frontend (client/.env)

```env
REACT_APP_API_URL=http://localhost:5000
```

**What it does:**
- `REACT_APP_API_URL` - Backend URL for API calls and Socket.io

---

## 🌍 PRODUCTION DEPLOYMENT

### On Render (Backend)

Set these in Render dashboard:

```
FRONTEND_URL = https://couplefriendly.vercel.app
NODE_ENV = production
PORT = 5000
```

**Where to set:**
1. Go to Render dashboard
2. Select your service
3. Click "Environment" tab
4. Add each variable
5. Click save (auto-redeploys)

### On Vercel (Frontend)

Set this in Vercel dashboard:

```
REACT_APP_API_URL = https://couplefriendly-api.onrender.com
```

**Where to set:**
1. Go to Vercel dashboard  
2. Select your project
3. Click "Settings"
4. Click "Environment Variables"
5. Add the variable
6. Click save
7. Manual redeploy or wait for next push

---

## 📝 VARIABLE REFERENCE

### FRONTEND_URL

**Purpose**: Allow backend to enable CORS for frontend

**Value format**: `https://domain.com` (no trailing slash)

**Examples**:
- Local: `http://localhost:3000`
- Production: `https://couplefriendly.vercel.app`

**Where**: Render backend only

---

### REACT_APP_API_URL

**Purpose**: Tell frontend where backend is located

**Value format**: `https://api.domain.com` (no trailing slash)

**Examples**:
- Local: `http://localhost:5000`
- Production: `https://couplefriendly-api.onrender.com`

**Where**: Vercel frontend only

**Important**: Must start with `REACT_APP_` for React to include it in build!

---

### NODE_ENV

**Purpose**: Tell Node.js if this is production or development

**Possible values**:
- `development` - More logging, HMR enabled, no optimization
- `production` - Optimized, minimal logging, faster

**Where**: Render backend only

**Default**: development (if not set)

---

### PORT

**Purpose**: Which port the backend server listens on

**Typical values**:
- `5000` - Standard for development
- `3000` - Alternative
- Render/Heroku: Auto-assigned (override with this var)

**Where**: Render backend only

**Note**: Frontend doesn't need PORT (uses HTTPS)

---

## ✅ DEPLOYMENT CHECKLIST

### Before deploying backend to Render:
- [ ] `FRONTEND_URL` set to your Vercel URL
- [ ] `NODE_ENV` set to `production`
- [ ] Check no API keys are exposed

### Before deploying frontend to Vercel:
- [ ] `REACT_APP_API_URL` set to your Render URL
- [ ] Verify URL doesn't have trailing slash
- [ ] Check console (F12) for undefined errors

---

## 🔄 UPDATING VARIABLES

### To update backend variables:
1. Go to Render dashboard
2. Click your service name
3. Click "Environment" tab
4. Edit/delete variables
5. Click save
6. Service auto-redeploys

### To update frontend variables:
1. Go to Vercel dashboard
2. Click your project
3. Click "Settings"
4. Click "Environment Variables"
5. Edit/delete variables
6. Manual redeploy or push new code

---

## 🚨 COMMON MISTAKES

### ❌ FRONTEND CAN'T CONNECT TO BACKEND

**Likely cause**: `REACT_APP_API_URL` is wrong or not set

**Fix**:
1. Check EXACT URL from Render
2. Copy/paste it to Vercel env var
3. Verify no trailing `/`
4. Redeploy on Vercel

### ❌ CORS ERRORS IN CONSOLE

**Likely cause**: `FRONTEND_URL` on backend doesn't match actual frontend URL

**Fix**:
1. Check exact Vercel URL
2. Paste into Render `FRONTEND_URL`
3. Save on Render (auto-redeploys)

### ❌ UNDEFINED API URL

**Likely cause**: Variable doesn't start with `REACT_APP_` in React

**Fix**:
- Variable MUST be: `REACT_APP_API_URL` (not `REACT_APP_BACKEND_URL`)

### ❌ VARIABLES NOT TAKING EFFECT

**Likely cause**: Haven't redeployed after setting variables

**Fix**:
- Render: Auto-redeploys when you save
- Vercel: Manual redeploy or push new code

---

## 🔐 SECURITY NOTES

**DO NOT INCLUDE IN VARIABLES:**
- ❌ API keys
- ❌ Database passwords
- ❌ Private tokens
- ❌ Secret credentials

**Current variables are safe:**
- ✅ URLs (public anyway)
- ✅ Node environment (framework standard)
- ✅ Port numbers (configurable)

---

## 📊 ENVIRONMENT SUMMARY

| Variable | Local | Render | Vercel | Required |
|----------|-------|--------|--------|----------|
| FRONTEND_URL | Optional | YES | - | Backend |
| REACT_APP_API_URL | YES | - | YES | Frontend |
| NODE_ENV | Optional | YES | - | Backend |
| PORT | Optional | Optional | - | Backend |

---

## 🎯 QUICK SETUP

### Local Development (NO ENV FILES NEEDED!)
```bash
cd server && npm start  # :5000
cd client && npm start  # :3000
```

Both default to localhost - works automatically!

### Production Setup

**Render:**
```
FRONTEND_URL = https://couplefriendly.vercel.app
NODE_ENV = production
```

**Vercel:**
```
REACT_APP_API_URL = https://couplefriendly-api.onrender.com
```

---

## 📚 REFERENCE

### React Build-time Variables
- Must start with `REACT_APP_`
- Set in `.env` file OR platform env vars
- Available in code as: `process.env.REACT_APP_NAME`
- Built into bundle at build time
- Cannot be changed after build

### Node Runtime Variables
- No special prefix needed
- Set in `.env` file OR platform env vars
- Available as: `process.env.MY_VAR`
- Can be changed by restarting

---

## ❓ FAQ

**Q: Can I change variables during app runtime?**
A: Frontend variances are baked in at build time (no). Backend variables need server restart (yes).

**Q: Where are variables stored securely?**
A: Vercel/Render store them encrypted. Never show in code or Git.

**Q: Can I have different variables per environment?**
A: Yes! Set different values on each platform. Recommend:
- Staging/Dev: Separate URLs
- Production: Final URLs

**Q: Do I need a .env file in production?**
A: No! Set variables on platform dashboard instead.

**Q: What if I forget to set a variable?**
A: App will fail or use undefined. Check console (F12).

---

## 🚀 NEXT STEPS

1. Follow ACTION_PLAN.md
2. When setting environment variables, use this guide
3. Verify variables are set before deploying
4. Test with browser console open (F12)

You're all set! 💕
