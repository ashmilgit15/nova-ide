# 📊 Nova IDE - Project Overview

Complete technical documentation for developers and contributors.

---

## 🎯 Project Summary

**Nova** is a browser-based AI-powered IDE focused on Python development, built with:
- **Frontend**: Next.js + React + Monaco Editor + TailwindCSS
- **Backend**: FastAPI + Groq API + RestrictedPython
- **Storage**: Browser localStorage/IndexedDB
- **Deployment**: Vercel (frontend) + Render (backend)
- **Cost**: 100% free for personal use

---

## 📁 Project Structure

```
AI IDE/
│
├── backend/                    # Python FastAPI backend
│   ├── main.py                # API server and endpoints
│   ├── ai.py                  # Groq AI integration
│   ├── sandbox.py             # Safe code execution
│   ├── requirements.txt       # Python dependencies
│   ├── .env.example           # Environment template
│   ├── .gitignore             # Git ignore rules
│   └── run.bat                # Windows launcher script
│
├── frontend/                   # Next.js React frontend
│   ├── pages/
│   │   ├── _app.js           # Next.js app wrapper
│   │   └── index.js          # Main IDE interface
│   │
│   ├── components/
│   │   ├── Editor.js         # Monaco code editor
│   │   ├── ChatPanel.js      # AI chat interface
│   │   ├── ProjectSidebar.js # Project/file manager
│   │   └── TopBar.js         # Top navigation
│   │
│   ├── utils/
│   │   ├── storage.js        # Browser storage utilities
│   │   └── api.js            # Backend API client
│   │
│   ├── styles/
│   │   └── globals.css       # Global styles
│   │
│   ├── package.json          # Node dependencies
│   ├── next.config.js        # Next.js configuration
│   ├── tailwind.config.js    # Tailwind configuration
│   ├── postcss.config.js     # PostCSS configuration
│   ├── .env.example          # Environment template
│   ├── .gitignore            # Git ignore rules
│   └── run.bat               # Windows launcher script
│
├── docs/
│   ├── README.md             # Main documentation
│   ├── QUICKSTART.md         # 5-minute setup guide
│   ├── DEPLOYMENT.md         # Production deployment guide
│   ├── CONTRIBUTING.md       # Contribution guidelines
│   └── PROJECT_OVERVIEW.md   # This file
│
├── .gitignore                 # Root git ignore
├── LICENSE                    # MIT License
└── START_NOVA.bat            # One-click launcher (Windows)
```

---

## 🔧 Technical Architecture

### Frontend Architecture

```
┌─────────────────────────────────────────┐
│         Browser (localhost:3000)        │
├─────────────────────────────────────────┤
│  ┌─────────┐  ┌─────────┐  ┌─────────┐ │
│  │ TopBar  │  │ Sidebar │  │  Chat   │ │
│  └─────────┘  └─────────┘  └─────────┘ │
│  ┌─────────────────────────────────────┤
│  │       Monaco Editor                 │ │
│  │   (VS Code-like interface)          │ │
│  └─────────────────────────────────────┤
│  ┌─────────────────────────────────────┤
│  │     Output Panel (optional)         │ │
│  └─────────────────────────────────────┤
├─────────────────────────────────────────┤
│       localStorage / IndexedDB          │
│   (Projects, Files, Chat History)      │
└─────────────────────────────────────────┘
         │
         │ HTTP/REST API
         ▼
┌─────────────────────────────────────────┐
│      Backend (localhost:8000)           │
│         FastAPI Server                  │
└─────────────────────────────────────────┘
```

### Backend Architecture

```
┌─────────────────────────────────────────┐
│          FastAPI Server                 │
├─────────────────────────────────────────┤
│                                         │
│  /api/chat              ───►  NovaAI    │
│  /api/execute           ───►  Sandbox   │
│  /api/autocomplete      ───►  NovaAI    │
│  /api/generate-docstring ──►  NovaAI    │
│  /api/debug             ───►  NovaAI    │
│  /api/analyze-project   ───►  NovaAI    │
│                                         │
└─────────────────────────────────────────┘
         │                    │
         │                    │
         ▼                    ▼
┌──────────────┐    ┌──────────────────┐
│  Groq API    │    │ RestrictedPython │
│  (Mixtral)   │    │   (Sandbox)      │
└──────────────┘    └──────────────────┘
```

### Data Flow

**1. User Types Code:**
```
User → Monaco Editor → onChange → State Update → localStorage
```

**2. User Runs Code:**
```
User → Click Run → API.executeCode() → Backend Sandbox → Result → UI
```

**3. User Chats with AI:**
```
User → Chat Input → API.sendChatMessage() → Backend → Groq API → Response → Chat Panel
```

**4. Session Persistence:**
```
User Action → State Update → useEffect → localStorage.setItem()
Page Reload → useEffect → localStorage.getItem() → State Restore
```

---

## 🗄️ Data Models

### Project Model
```typescript
interface Project {
  id: string;              // Unique identifier
  name: string;            // Project name
  files: File[];           // Array of files
  createdAt?: number;      // Timestamp
  updatedAt?: number;      // Timestamp
}
```

### File Model
```typescript
interface File {
  id: string;              // Unique identifier
  name: string;            // Filename (e.g., "main.py")
  content: string;         // File contents
  language?: string;       // Language (default: "python")
}
```

### Chat Message Model
```typescript
interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp?: number;
}
```

---

## 🔌 API Endpoints

### Backend REST API

| Endpoint | Method | Description | Request Body | Response |
|----------|--------|-------------|--------------|----------|
| `/` | GET | Health check | - | `{status, service, version}` |
| `/api/chat` | POST | AI chat | `{messages, project_context, current_file}` | `{message, suggestions}` |
| `/api/execute` | POST | Run Python code | `{code, timeout}` | `{success, output, error}` |
| `/api/autocomplete` | POST | Code suggestions | `{code, cursor_position}` | `{suggestions}` |
| `/api/generate-docstring` | POST | Generate docs | `{code, function_name}` | `{docstring}` |
| `/api/debug` | POST | Debug assistance | `{messages, project_context}` | `{analysis}` |
| `/api/analyze-project` | POST | Project analysis | `{files: {filename: content}}` | `{analysis}` |

### Example API Calls

**Chat:**
```javascript
POST /api/chat
{
  "messages": [
    {"role": "user", "content": "Explain this code"}
  ],
  "project_context": {
    "main.py": "def hello():\n    print('hi')"
  },
  "current_file": "main.py"
}

Response:
{
  "message": "This code defines a function called `hello`...",
  "suggestions": ["Add docstring", "Add error handling"]
}
```

**Execute:**
```javascript
POST /api/execute
{
  "code": "print('Hello, Nova!')",
  "timeout": 5
}

Response:
{
  "success": true,
  "output": "Hello, Nova!\n",
  "error": null
}
```

---

## 🎨 UI Components

### Component Hierarchy

```
App
├── TopBar
│   ├── MenuButton
│   ├── ProjectInfo
│   └── ActionButtons
│       ├── ChatToggle
│       └── DropdownMenu
│
├── MainContent
│   ├── ProjectSidebar (conditional)
│   │   ├── ProjectList
│   │   │   └── ProjectItem[]
│   │   └── FileList
│   │       └── FileItem[]
│   │
│   ├── Editor
│   │   ├── EditorToolbar
│   │   │   ├── SaveButton
│   │   │   ├── DocstringButton
│   │   │   └── RunButton
│   │   ├── MonacoEditor
│   │   └── OutputPanel (conditional)
│   │
│   └── ChatPanel (conditional)
│       ├── ChatHeader
│       ├── MessageList
│       │   └── Message[]
│       ├── QuickPrompts
│       └── InputArea
```

### Component Props

**Editor.js:**
```javascript
{
  file: File | null,
  onCodeChange: (code: string) => void,
  projectContext: {[filename: string]: string}
}
```

**ChatPanel.js:**
```javascript
{
  projectContext: {[filename: string]: string},
  currentFile: File | null,
  onClose: () => void
}
```

**ProjectSidebar.js:**
```javascript
{
  projects: Project[],
  currentProject: Project | null,
  currentFile: File | null,
  onFileSelect: (fileId: string) => void,
  onCreateFile: (fileName: string) => void,
  onDeleteFile: (fileId: string) => void,
  onRenameFile: (fileId: string, newName: string) => void,
  onCreateProject: (projectName: string) => void,
  onDeleteProject: (projectId: string) => void,
  onSwitchProject: (projectId: string) => void
}
```

---

## 🔐 Security Considerations

### Backend Security

1. **Sandboxed Execution**
   - RestrictedPython limits dangerous operations
   - Import restrictions (only safe modules)
   - Execution timeout (prevents infinite loops)
   - Memory limits (prevents memory bombs)

2. **API Security**
   - CORS configured for specific origins
   - API key stored server-side only
   - Rate limiting (future feature)
   - Input validation on all endpoints

3. **Environment Variables**
   - API keys never in code
   - .env files in .gitignore
   - Different configs for dev/prod

### Frontend Security

1. **Local Storage**
   - Data stored in user's browser
   - No sensitive data in localStorage
   - Clear session option available

2. **API Communication**
   - HTTPS in production (Vercel/Render)
   - No API keys in frontend code
   - Backend URL from environment variable

### Deployment Security

1. **Secrets Management**
   - Environment variables on hosting platforms
   - Never commit .env files
   - Rotate keys if exposed

2. **Dependencies**
   - Regular updates for security patches
   - Use lockfiles (package-lock.json, requirements.txt)
   - Audit dependencies regularly

---

## 🚀 Performance Optimizations

### Frontend

1. **Code Splitting**
   - Monaco Editor loaded dynamically
   - Reduces initial bundle size

2. **Lazy Loading**
   - Components load on demand
   - Images optimized

3. **Memoization**
   - React.memo for expensive components
   - useMemo for calculations
   - useCallback for functions

4. **Storage**
   - Debounced auto-save
   - Limited chat history (50 messages)
   - Chunked project data

### Backend

1. **Async Operations**
   - All AI calls are async
   - Non-blocking execution
   - Concurrent request handling

2. **Response Caching** (future)
   - Cache common queries
   - Reduce API calls
   - Faster responses

3. **Connection Pooling**
   - Reuse HTTP connections
   - Reduce latency

---

## 📊 Monitoring & Analytics

### Metrics to Track

**Frontend:**
- Page load time
- API response time
- Error rates
- User interactions
- Storage usage

**Backend:**
- Request count
- Response time
- Error rate
- Groq API usage
- Server uptime

### Tools

- **Vercel Analytics**: Frontend metrics (free)
- **Render Logs**: Backend logs and errors
- **Browser DevTools**: Performance profiling
- **Sentry** (optional): Error tracking

---

## 🧪 Testing Strategy

### Unit Tests

**Backend:**
```python
# Test AI responses
def test_chat_response():
    ai = NovaAI()
    response = await ai.chat([{"role": "user", "content": "Hello"}])
    assert "message" in response

# Test sandbox
def test_code_execution():
    sandbox = PythonSandbox()
    result = sandbox.execute("print('test')")
    assert result["success"] == True
    assert "test" in result["output"]
```

**Frontend:**
```javascript
// Test components
test('Editor renders correctly', () => {
  render(<Editor file={mockFile} />);
  expect(screen.getByText('Save')).toBeInTheDocument();
});

// Test storage
test('Save and load projects', () => {
  const projects = [mockProject];
  saveProjects(projects);
  expect(loadProjects()).toEqual(projects);
});
```

### Integration Tests

1. **API Integration**
   - Test all endpoints with real backend
   - Verify request/response formats
   - Test error handling

2. **UI Integration**
   - Test full user workflows
   - Create project → Add file → Write code → Run → Chat
   - Test edge cases and error states

### E2E Tests (Future)

- Playwright or Cypress
- Test complete user journeys
- Automated UI testing
- Cross-browser testing

---

## 🔮 Roadmap

### Version 1.0 (Current)
- ✅ Python code editing
- ✅ AI chat assistance
- ✅ Code execution
- ✅ Project management
- ✅ Docstring generation
- ✅ Local storage

### Version 1.1 (Next)
- [ ] Inline AI autocomplete
- [ ] Better error messages
- [ ] Code formatting (Black)
- [ ] Linting (Pylint)
- [ ] Syntax highlighting improvements
- [ ] Mobile responsive design

### Version 2.0 (Future)
- [ ] Multi-language support (JS, TS, Java)
- [ ] Git integration (push/pull)
- [ ] Terminal access
- [ ] Package management (pip)
- [ ] Collaborative editing
- [ ] Cloud storage option

### Version 3.0 (Vision)
- [ ] VS Code extension
- [ ] Desktop app (Electron)
- [ ] Self-hosted option
- [ ] Enterprise features
- [ ] Plugin system
- [ ] Themes marketplace

---

## 📚 Resources

### Documentation
- [README.md](README.md) - Main documentation
- [QUICKSTART.md](QUICKSTART.md) - Quick setup guide
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment guide
- [CONTRIBUTING.md](CONTRIBUTING.md) - Contributing guide

### External Docs
- [Next.js Docs](https://nextjs.org/docs)
- [FastAPI Docs](https://fastapi.tiangolo.com/)
- [Monaco Editor Docs](https://microsoft.github.io/monaco-editor/)
- [Groq API Docs](https://console.groq.com/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)

### Community
- GitHub Issues: Bug reports & features
- GitHub Discussions: Questions & ideas
- Discord (future): Real-time chat

---

## 🤝 Credits

**Built with:**
- Next.js - React framework
- FastAPI - Python web framework
- Monaco Editor - Code editor
- Groq API - AI inference
- TailwindCSS - Styling
- RestrictedPython - Sandboxing

**Inspired by:**
- Cursor - AI-powered IDE
- VS Code - Code editor
- Replit - Browser IDE
- GitHub Copilot - AI assistance

---

## 📄 License

MIT License - See [LICENSE](LICENSE) file

---

**Last Updated:** 2024
**Version:** 1.0.0
**Status:** Production Ready ✅
