# Nova 💬 - Browser-Based AI IDE

> **Your friendly, free, Python-focused AI coding assistant powered by Groq**

Nova is a fully functional browser-based IDE similar to Cursor, featuring real-time AI assistance, code execution, project management, and more. Built with Next.js and FastAPI, designed to run completely free on Vercel and Render.

---

## 🌟 Features

### ✨ Core Features
- **Monaco Editor**: Full VS Code-like editing experience
- **AI Chat Assistant**: Conversational coding help powered by Groq
- **Code Execution**: Safe Python sandbox for running code
- **Project Management**: Multiple projects with file organization
- **Browser Storage**: All projects stored locally (IndexedDB/localStorage)
- **Session Memory**: AI remembers project context until page reload
- **Real-time Collaboration**: AI-assisted coding with context awareness

### 🤖 AI Capabilities
- **Context-Aware Chat**: Nova understands your entire project
- **Code Explanation**: Get clear explanations of complex code
- **Debugging Assistant**: AI helps identify and fix bugs
- **Docstring Generation**: Auto-generate professional documentation
- **Code Suggestions**: Inline autocomplete (future feature)
- **Best Practices**: Get suggestions for improvements

### 🎨 User Experience
- **Modern Glassmorphism UI**: Beautiful gradients and backdrop blur effects
- **Animated Components**: Smooth transitions and hover effects
- **Settings Panel**: Configure appearance, view shortcuts, and about info
- **Keyboard Shortcuts**: Full IDE shortcuts (Ctrl/Cmd+S, Ctrl/Cmd+Enter, etc.)
- **Quick Actions**: Export projects, clear session, file management
- **Fully Responsive**: Mobile-first design works on all devices
- **Error Boundaries**: Graceful error handling in production
- **Loading States**: Visual feedback for all async operations

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm/yarn
- **Python** 3.9+
- **Groq API Key** ([Get it here](https://console.groq.com))

### Installation

1. **Clone the repository**
```bash
cd "C:\Users\Ashmil P\Desktop\AI Projects\AI IDE"
```

2. **Set up the backend**
```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
copy .env.example .env
# Edit .env and add your GROQ_API_KEY
```

3. **Set up the frontend**
```bash
cd ../frontend

# Install dependencies
npm install

# Create .env.local file
copy .env.example .env.local
# Edit .env.local if needed (default: http://localhost:8000)
```

### Running Locally

**Terminal 1 - Backend:**
```bash
cd backend
venv\Scripts\activate  # or source venv/bin/activate on Mac/Linux
python main.py
# Or: uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

**Open your browser:** http://localhost:3000

---

## 🔧 Configuration

### Backend (.env)
```env
GROQ_API_KEY=your_actual_groq_api_key_here
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## 🌐 Deployment

### Deploying Backend (Render)

1. **Create account on [Render](https://render.com)**

2. **Create new Web Service**
   - Connect your GitHub repository
   - Root Directory: `backend`
   - Environment: `Python 3`
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

3. **Add Environment Variables**
   - `GROQ_API_KEY`: Your Groq API key
   - `FRONTEND_URL`: Your Vercel frontend URL (add after deploying frontend)

4. **Deploy** - Render will give you a URL like `https://nova-backend.onrender.com`

### Deploying Frontend (Vercel)

1. **Install Vercel CLI** (optional)
```bash
npm install -g vercel
```

2. **Deploy via Vercel Dashboard**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Root Directory: `frontend`
   - Framework Preset: Next.js
   - Add Environment Variable:
     - `NEXT_PUBLIC_API_URL`: Your Render backend URL
   - Deploy!

3. **Or Deploy via CLI**
```bash
cd frontend
vercel
```

---

## 📚 Usage Guide

### Creating Projects
1. Click the **+** button in the Projects sidebar
2. Enter a project name
3. Start adding files!

### Managing Files
- **New File**: Click + in the Files section
- **Rename**: Click the edit icon next to file name
- **Delete**: Click the trash icon
- **Switch**: Click on any file to edit

### Using AI Chat
1. Click **"Chat with Nova"** button
2. Ask questions like:
   - "Explain this code"
   - "Add error handling to my function"
   - "Help me debug this error"
   - "Generate a docstring for this function"
3. Nova can see all your project files for context!

### Running Code
1. Write Python code in the editor
2. Click **Run** or press **Ctrl/Cmd+Enter**
3. See output in the panel below

### Generating Docstrings
1. Select a function or class
2. Click **Docstring** button
3. AI-generated docstring is inserted

### Exporting Projects
1. Click the download icon in top bar
2. Select **Export Project**
3. Downloads as `.zip` file with all files

---

## 🎯 Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl/Cmd + S` | Save file |
| `Ctrl/Cmd + Enter` | Run code |
| `Enter` | Send chat message |
| `Shift + Enter` | New line in chat |

---

## 🏗️ Project Structure

```
AI IDE/
├── backend/
│   ├── main.py              # FastAPI server
│   ├── ai.py                # Groq AI integration
│   ├── sandbox.py           # Python code execution
│   ├── requirements.txt     # Python dependencies
│   ├── .env.example         # Environment template
│   └── .gitignore
│
├── frontend/
│   ├── pages/
│   │   ├── _app.js          # Next.js app wrapper
│   │   └── index.js         # Main IDE interface
│   ├── components/
│   │   ├── Editor.js        # Monaco code editor
│   │   ├── ChatPanel.js     # AI chat interface
│   │   ├── ProjectSidebar.js # File/project manager
│   │   └── TopBar.js        # Top navigation bar
│   ├── utils/
│   │   ├── storage.js       # localStorage utilities
│   │   └── api.js           # Backend API client
│   ├── styles/
│   │   └── globals.css      # Global styles
│   ├── package.json         # Node dependencies
│   ├── next.config.js       # Next.js config
│   ├── tailwind.config.js   # Tailwind CSS config
│   └── .gitignore
│
└── README.md
```

---

## 🧪 Testing

### Testing Backend

```bash
cd backend
venv\Scripts\activate

# Test sandbox
python sandbox.py

# Test AI (requires GROQ_API_KEY in .env)
python -c "from ai import NovaAI; import asyncio; ai = NovaAI(); print(asyncio.run(ai.chat([{'role': 'user', 'content': 'Hello Nova!'}])))"

# Test API endpoints
# Start server first: python main.py
# Then visit: http://localhost:8000/docs for interactive API docs
```

### Testing Frontend

```bash
cd frontend
npm run dev
# Open http://localhost:3000
# Test features:
# - Create project and files
# - Write and run Python code
# - Chat with Nova
# - Export project
```

### Testing Integration

1. Start both backend and frontend
2. Check backend status in Chat panel (green = connected)
3. Try running code - if it works, backend is connected
4. Send a chat message - if Nova responds, AI is working
5. Create files and projects - tests localStorage

---

## 🐛 Troubleshooting

### Backend Issues

**Error: GROQ_API_KEY not found**
- Make sure `.env` file exists in `backend/` folder
- Check that `GROQ_API_KEY=your_key_here` is set correctly
- Don't use quotes around the key

**Error: Module not found**
- Activate virtual environment: `venv\Scripts\activate`
- Reinstall dependencies: `pip install -r requirements.txt`

**Code execution timeout**
- Increase timeout in Editor.js: `executeCode(code, 10)` for 10 seconds
- Or in backend sandbox.py: adjust default timeout

### Frontend Issues

**Monaco Editor not loading**
- Check browser console for errors
- Clear browser cache and reload
- Make sure Node.js version is 18+

**Backend connection failed**
- Verify backend is running on http://localhost:8000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Check CORS settings in backend `main.py`

**Storage quota exceeded**
- Export projects to save them
- Click "Clear Session" to reset storage
- Browser localStorage limit is ~5-10MB

### Deployment Issues

**Render backend timeout**
- Free tier takes 1-2 minutes to wake up after inactivity
- First request might be slow - this is normal

**Vercel build failed**
- Check build logs for errors
- Verify all dependencies in package.json
- Make sure next.config.js is correct

---

## 🔮 Future Enhancements

### Planned Features (Commented in code)
- **Multi-language support**: JavaScript, TypeScript, Java, etc.
- **Real-time collaboration**: Multiple users editing same project
- **Git integration**: Push/pull from GitHub
- **Terminal access**: Run shell commands
- **Package management**: Install pip packages
- **Themes**: Light mode, custom themes
- **AI autocomplete**: Inline suggestions as you type
- **Code formatter**: Auto-format on save
- **Linting**: Real-time error detection

### Monetization Options (Future)
- **Freemium model**: Advanced features for premium users
- **Usage limits**: Rate limiting for free tier
- **Donations**: Support development
- **Ads**: Non-intrusive banner ads

---

## 🤝 Contributing

This is a first-version MVP. Contributions welcome!

### How to Contribute
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Code Style
- **Backend**: Follow PEP 8 (Python)
- **Frontend**: Use ES6+, functional components
- **Comments**: Explain complex logic
- **Commits**: Clear, descriptive messages

---

## 📄 License

MIT License - Free to use, modify, and distribute.

---

## 🙏 Acknowledgments

- **Groq**: Lightning-fast AI inference
- **Monaco Editor**: VS Code editor for the web
- **Next.js**: React framework
- **FastAPI**: Modern Python web framework
- **Vercel & Render**: Free hosting platforms

---

## 💬 Support

Having issues? Want to chat?

- **Issues**: [GitHub Issues](https://github.com/yourusername/nova-ide/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/nova-ide/discussions)

---

## ⭐ Show Your Support

If you find Nova useful, give it a star! ⭐

Built with ❤️ for developers who love AI and free software.

**Happy Coding with Nova! 🚀💬**
