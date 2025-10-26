# ⚡ Nova IDE - Quick Start

Get Nova running in 5 minutes!

---

## 🎯 Prerequisites

- **Node.js 18+** - [Download](https://nodejs.org/)
- **Python 3.9+** - [Download](https://python.org/)
- **Groq API Key** - [Get Free Key](https://console.groq.com)

---

## 🚀 Setup (5 minutes)

### 1️⃣ Backend Setup (2 minutes)

```bash
# Navigate to backend
cd "C:\Users\Ashmil P\Desktop\AI Projects\AI IDE\backend"

# Create virtual environment
python -m venv venv

# Activate it (Windows)
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
copy .env.example .env
```

**Edit `.env` file:**
```env
GROQ_API_KEY=your_actual_groq_api_key_here
FRONTEND_URL=http://localhost:3000
```

### 2️⃣ Frontend Setup (2 minutes)

```bash
# Open new terminal, navigate to frontend
cd "C:\Users\Ashmil P\Desktop\AI Projects\AI IDE\frontend"

# Install dependencies
npm install

# Create environment file
copy .env.example .env.local
```

**`.env.local` should have:**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3️⃣ Run Nova (1 minute)

**Terminal 1 - Backend:**
```bash
cd backend
venv\Scripts\activate
python main.py
```

✅ See: `INFO: Uvicorn running on http://0.0.0.0:8000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

✅ See: `ready - started server on 0.0.0.0:3000`

### 4️⃣ Open Nova

🌐 **Open browser:** http://localhost:3000

---

## 🎉 First Steps

1. **Create a project** - Click + in sidebar
2. **Create a file** - Click + in Files section
3. **Write Python code** - Use the Monaco editor
4. **Run code** - Click "Run" button or Ctrl+Enter
5. **Chat with Nova** - Ask questions in chat panel!

### Try These:

**Sample Code:**
```python
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))  # Output: 120
```

**Sample Chat:**
- "Explain this code"
- "Add error handling to factorial"
- "Generate a docstring"
- "Optimize this function"

---

## ✅ Verify Everything Works

### Backend Check
- Visit: http://localhost:8000
- Should see: `{"status":"online"...}`
- Visit: http://localhost:8000/docs
- Should see: Swagger API documentation

### Frontend Check
- Chat panel shows green "Backend connected"
- Run code works and shows output
- Files save automatically
- Chat responds to messages

---

## 🐛 Troubleshooting

### Backend won't start

**Error: `ModuleNotFoundError`**
```bash
# Make sure virtual environment is activated
venv\Scripts\activate

# Reinstall dependencies
pip install -r requirements.txt
```

**Error: `GROQ_API_KEY not found`**
- Check `.env` file exists in `backend/` folder
- Verify API key is correct (no quotes needed)
- Get new key at https://console.groq.com

### Frontend won't start

**Error: `Cannot find module`**
```bash
# Delete node_modules and reinstall
rmdir /s node_modules
npm install
```

**Error: Port already in use**
```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use different port:
npm run dev -- -p 3001
```

### Backend not connecting

**Chat shows "Backend offline"**
- Verify backend is running on port 8000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Check browser console for CORS errors
- Restart both servers

---

## 🎯 Next Steps

- **Read [README.md](README.md)** - Full documentation
- **Check [DEPLOYMENT.md](DEPLOYMENT.md)** - Deploy to production
- **See [CONTRIBUTING.md](CONTRIBUTING.md)** - Contribute to Nova
- **Explore the code** - Learn how it works!

---

## 🆘 Still Having Issues?

1. **Check logs** in terminal for errors
2. **Search issues** on GitHub
3. **Open new issue** with details
4. **Reach out** to community

---

## 💡 Pro Tips

- **Keyboard Shortcuts:**
  - `Ctrl/Cmd + S` - Save file
  - `Ctrl/Cmd + Enter` - Run code
  - `Enter` - Send chat message

- **AI Features:**
  - Select code → Click "Docstring" - Generate documentation
  - Ask "Debug this" with error message
  - Ask "Explain this" for code explanations

- **Project Management:**
  - Export projects as ZIP files
  - Multiple projects supported
  - Auto-save enabled

- **Performance:**
  - Backend may take 30s first run (loading ML models)
  - First AI response may be slow
  - Subsequent responses are fast

---

**You're all set! Happy coding with Nova! 🚀💬**

Questions? Issues? Let us know!
