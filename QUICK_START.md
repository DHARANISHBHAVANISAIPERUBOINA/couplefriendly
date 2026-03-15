# 🎬 CoupleFriendly - Quick Start Guide

Get CoupleFriendly running in 5 minutes!

## Local Setup (Development)

### 1. Install Dependencies

```bash
# Backend
cd server
npm install

# Frontend (in new terminal)
cd client
npm install
```

### 2. Start Servers

**Terminal 1 - Backend:**
```bash
cd server
npm start
# Runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
# Opens http://localhost:3000 automatically
```

### 3. Test the App

1. Open two browser windows to `http://localhost:3000`
2. In window 1: Enter name → Click "Create Room"
3. In window 2: Enter name → Paste room code → Click "Join Room"
4. Load a test video URL and enjoy!

---

## Demo Video URLs

Test with these free video links:

- `https://www.w3schools.com/html/mov_bbb.mp4` (6 sec sample)
- `https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4` (9 min animation)
- `https://www.w3schools.com/html/mov_bbb.ogv` (OGV format)

---

## Global Deployment (Production)

**See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete guide!**

Quick preview:
1. Push code to GitHub
2. Deploy backend on Render
3. Deploy frontend on Vercel
4. Share link

---

## File Structure Quick Reference

```
CoupleFriendly/
├── client/          Frontend (React)
│   ├── src/
│   │   ├── components/   Reusable UI components
│   │   ├── pages/        Full page screens
│   │   ├── styles/       Component CSS
│   │   └── App.js        Main app logic
│   └── public/           Static files
│
├── server/          Backend (Node.js)
│   ├── server.js         Server & Socket.io logic
│   └── package.json      Dependencies
│
├── README.md        Project overview
├── DEPLOYMENT.md    Deployment guide
└── QUICK_START.md   This file
```

---

## Key Features Explained

### 🎬 Watch Together
- Load video URL
- Both see synchronized playback
- Play/pause/seek synced in real-time

### 📹 Video Call
- Click "Video Call" tab
- Click "Start Call"
- Both see each other's video
- Mute/camera controls available

### 💕 Heart Reactions
- Click "Send Love" button
- Animated hearts float on partner's screen
- Spreads the love!

### 📸 Screenshot Memories
- Click "Screenshot" while video plays
- Appears in "Memories" tab
- Download saved moments anytime

---

## Common Commands

```bash
# Development
npm install          # Install packages
npm start            # Start development server
npm run build        # Build for production

# Git
git add .            # Stage changes
git commit -m "msg"  # Commit changes
git push origin main # Push to GitHub

# Terminal
cd server            # Change to backend folder
cd client            # Change to frontend folder
```

---

## Browser Console (Debugging)

Press `F12` to open developer tools:
- **Console** tab: See errors/logs
- **Network** tab: Check API calls
- **Application** tab: View local storage

Look for errors like:
- Red X icons = Failed connections
- CORS errors = Backend not accessible
- WebRTC errors = Camera/mic issues

---

## Tips

✅ **Always use HTTPS** in production (browsers block camera without it)
✅ **Check video URL is accessible** (test in browser first)
✅ **Use same browser version** for best WebRTC compatibility
✅ **Good internet speed** for smooth video calls
✅ **Allow permissions** when browser asks for camera/mic

---

## Still Need Help?

1. Check [README.md](./README.md) for detailed documentation
2. Check [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment issues
3. Look at console logs (F12) for error messages
4. Test with demo video URLs first

---

Ready? Let's make some memories! 💕🎬
