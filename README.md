# 💕 CoupleFriendly - Watch Together, Love Together

A romantic, real-time video watching platform for couples. Watch movies together with synchronized playback, video calls, floating heart reactions, and screenshot memories.

## ✨ Features

- **🎬 Synchronized Video Player**: Watch movies together with real-time synchronization
- **📹 WebRTC Video Call**: Face-to-face video calls using WebRTC
- **💕 Floating Heart Reactions**: Send animated hearts during the movie
- **📸 Screenshot Memories**: Capture moments and save them to a gallery
- **🎨 Romantic Dark Theme**: Beautiful gradient UI with romantic colors
- **🌍 Global Access**: Share a link to let anyone join from anywhere

## 🛠️ Tech Stack

### Frontend
- React 18
- Socket.io Client
- Framer Motion (animations)
- TailwindCSS (styling)

### Backend
- Node.js
- Express.js
- Socket.io
- WebRTC

### Deployment
- **Frontend**: Vercel
- **Backend**: Render
- **Database**: MongoDB Atlas (optional)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn
- Git

### Local Development

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd CoupleFriendly
```

2. **Install Backend Dependencies**
```bash
cd server
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../client
npm install
```

4. **Setup Environment Variables**

Backend (`server/.env`):
```
PORT=5000
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

Frontend (`client/.env`):
```
REACT_APP_API_URL=http://localhost:5000
```

5. **Run Backend**
```bash
cd server
npm start
# Server runs on http://localhost:5000
```

6. **Run Frontend (in a new terminal)**
```bash
cd client
npm start
# Frontend runs on http://localhost:3000
```

7. **Open in browser**
```
http://localhost:3000
```

## 📦 Deployment Guide

### Deploy Backend to Render

1. **Create a Render Account**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

2. **Push Code to GitHub**
```bash
git init
git add .
git commit -m "CoupleFriendly initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

3. **Create New Web Service on Render**
   - Click "New +" → "Web Service"
   - Connect GitHub repository
   - Select your repo
   - Configure:
     - **Name**: `couplefriendly-api`
     - **Root Directory**: `server`
     - **Environment**: Node
     - **Start Command**: `npm start`
     - **Port**: `5000`
   - Add Environment Variables:
     - `FRONTEND_URL`: `https://couplefriendly.vercel.app`
     - `NODE_ENV`: `production`
   - Deploy

4. **Get Backend URL**
   - Example: `https://couplefriendly-api.onrender.com`

### Deploy Frontend to Vercel

1. **Create a Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Import Project to Vercel**
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Configure:
     - **Project Name**: `couplefriendly`
     - **Framework Preset**: React
     - **Root Directory**: `client`
     - **Build Command**: `npm run build`
     - **Output Directory**: `build`
   - Add Environment Variables:
     - `REACT_APP_API_URL`: `https://couplefriendly-api.onrender.com`
   - Deploy

3. **Get Frontend URL**
   - Example: `https://couplefriendly.vercel.app`

## 📋 Project Structure

```
CoupleFriendly/
├── client/                          # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── VideoPlayer.js       # Synchronized video player
│   │   │   ├── VideoCall.js         # WebRTC video call
│   │   │   ├── HeartReaction.js     # Floating hearts
│   │   │   ├── ScreenshotGallery.js # Memory gallery
│   │   │   └── UserPanel.js         # Room users info
│   │   ├── pages/
│   │   │   ├── LobbyScreen.js       # Room creation/joining
│   │   │   └── RoomScreen.js        # Main watch room
│   │   ├── styles/                  # CSS files
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── server/                          # Node.js Backend
│   ├── server.js                    # Main server file
│   ├── sockets/                     # Socket.io handlers
│   ├── routes/                      # API routes
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
└── README.md
```

## 🔄 How It Works

### Room Creation
1. User enters name and clicks "Create Room"
2. Backend generates unique 6-character room code
3. Frontend redirects to room with this code
4. Partner can join with this code

### Video Synchronization
- When User A plays/pauses video, Socket.io broadcasts to User B
- Seek events are synced in real-time (with 500ms tolerance)
- Multiple video sources supported (MP4, WebM, etc.)

### WebRTC Video Call
- `getUserMedia()` accesses camera/microphone
- SDP offer/answer exchange through Socket.io
- ICE candidates handle NAT traversal
- Remote stream displayed in floating window

### Heart Reactions
- Click "Send Love" button
- Fetches click coordinates
- Broadcasts to partner
- Animated heart floats upward on both screens (2s animation)

### Screenshot Memory
- Canvas extracts video frame
- Converted to PNG image data
- Saved to local gallery
- Synced with partner's gallery
- Download-ready images

## 🎨 Color Palette

```css
--background: #0f0f14  /* Deep dark background */
--primary: #ff4d6d    /* Romantic pink/red */
--secondary: #ff8fa3  /* Light pink */
--accent: #c77dff     /* Purple accent */
--text: #ffffff       /* White text */
```

## 🔐 Security Considerations

- Room codes are random 6-character alphanumeric
- Max 2 users per room (enforced on server)
- WebRTC streams are peer-to-peer (direct, not through server)
- No authentication required (rooms are disposable)

## 📱 Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🐛 Troubleshooting

### Backend not connecting
- Check `REACT_APP_API_URL` matches your backend URL
- Ensure CORS is enabled on backend
- Check port 5000 is not blocked

### Camera/Microphone not working
- Check browser permission settings
- Ensure HTTPS in production (some browsers require it)
- Try a different browser

### Video sync lag
- Network latency may cause slight delays
- Current tolerance is 500ms (customizable)
- Check your internet connection

### Video not loading
- Ensure video URL is publicly accessible
- Video must support CORS
- Use formats: MP4, WebM

## 📝 Environment Variables

### Backend (server/.env)
```
PORT=5000
FRONTEND_URL=https://couplefriendly.vercel.app
NODE_ENV=production
```

### Frontend (client/.env)
```
REACT_APP_API_URL=https://couplefriendly-api.onrender.com
```

## 🤝 Contributing

Feel free to fork and submit pull requests!

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 💬 Support

For issues or questions, please open an issue on GitHub.

---

Made with 💕 for couples everywhere. Watch together, love together.
