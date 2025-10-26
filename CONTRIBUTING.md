# 🤝 Contributing to Nova IDE

Thank you for considering contributing to Nova! This document provides guidelines for contributing to the project.

---

## 📋 Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Setup](#development-setup)
4. [Making Changes](#making-changes)
5. [Coding Standards](#coding-standards)
6. [Testing](#testing)
7. [Submitting Changes](#submitting-changes)
8. [Feature Requests](#feature-requests)
9. [Bug Reports](#bug-reports)

---

## 📜 Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive experience for everyone. Be respectful, patient, and collaborative.

### Expected Behavior

- Use welcoming and inclusive language
- Be respectful of differing viewpoints
- Accept constructive criticism gracefully
- Focus on what's best for the community
- Show empathy towards other community members

### Unacceptable Behavior

- Harassment, discrimination, or offensive comments
- Trolling or insulting/derogatory comments
- Public or private harassment
- Publishing others' private information
- Other conduct that could be considered inappropriate

---

## 🚀 Getting Started

### Prerequisites

- Git
- Node.js 18+ and npm
- Python 3.9+
- Groq API key (for testing AI features)
- Code editor (VS Code recommended)

### Fork and Clone

1. **Fork the repository** on GitHub
2. **Clone your fork:**
```bash
git clone https://github.com/YOUR_USERNAME/nova-ide.git
cd nova-ide
```
3. **Add upstream remote:**
```bash
git remote add upstream https://github.com/ORIGINAL_OWNER/nova-ide.git
```

---

## 💻 Development Setup

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Add your GROQ_API_KEY to .env

# Run backend
python main.py
```

Backend will run on http://localhost:8000

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Run development server
npm run dev
```

Frontend will run on http://localhost:3000

---

## 🔧 Making Changes

### Workflow

1. **Create a branch:**
```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
```

2. **Make your changes**
   - Write code
   - Add tests if applicable
   - Update documentation

3. **Test your changes**
   - Test backend: Run backend and check endpoints
   - Test frontend: Use the UI and check console for errors
   - Test integration: Ensure frontend communicates with backend

4. **Commit your changes:**
```bash
git add .
git commit -m "feat: add new feature"
# or
git commit -m "fix: resolve bug in component"
```

5. **Push to your fork:**
```bash
git push origin feature/your-feature-name
```

6. **Create a Pull Request** on GitHub

### Branch Naming

- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Test additions or updates
- `chore/` - Maintenance tasks

Example: `feature/add-javascript-support`

### Commit Messages

Use conventional commits format:

```
type(scope): subject

body (optional)

footer (optional)
```

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Formatting (no code change)
- `refactor` - Code restructuring
- `test` - Adding tests
- `chore` - Maintenance

**Examples:**
```bash
feat(chat): add message history export
fix(editor): resolve Monaco loading issue
docs(readme): update deployment instructions
```

---

## 📝 Coding Standards

### Python (Backend)

**Follow PEP 8:**
```python
# Good
def calculate_sum(numbers: List[int]) -> int:
    """Calculate sum of numbers."""
    return sum(numbers)

# Bad
def CalculateSum(numbers):
    return sum(numbers)
```

**Best Practices:**
- Use type hints
- Write docstrings for functions/classes
- Keep functions small and focused
- Use meaningful variable names
- Add comments for complex logic

**Tools:**
```bash
# Format code
black .

# Lint code
flake8 .

# Type check
mypy .
```

### JavaScript/React (Frontend)

**ES6+ and Functional Components:**
```javascript
// Good
export default function MyComponent({ prop1, prop2 }) {
  const [state, setState] = useState(null);
  
  useEffect(() => {
    // Effect logic
  }, [dependencies]);
  
  return <div>Content</div>;
}

// Bad
class MyComponent extends React.Component {
  // Class components (avoid for new code)
}
```

**Best Practices:**
- Use functional components with hooks
- Keep components small and focused
- Extract reusable logic into custom hooks
- Use meaningful prop names
- Add PropTypes or TypeScript types
- Prefer const over let, avoid var

**Code Style:**
- Use 2 spaces for indentation
- Semicolons are optional but be consistent
- Use single quotes for strings
- Add spaces around operators

---

## 🧪 Testing

### Backend Tests

**Create test files:**
```python
# backend/tests/test_ai.py
import pytest
from ai import NovaAI

def test_chat_response():
    ai = NovaAI()
    response = await ai.chat([{"role": "user", "content": "Hello"}])
    assert "message" in response
```

**Run tests:**
```bash
pytest
```

### Frontend Tests

**Create test files:**
```javascript
// frontend/__tests__/Editor.test.js
import { render, screen } from '@testing-library/react';
import Editor from '../components/Editor';

test('renders editor', () => {
  render(<Editor file={mockFile} />);
  expect(screen.getByText('Save')).toBeInTheDocument();
});
```

**Run tests:**
```bash
npm test
```

### Manual Testing

1. **Backend:**
   - Visit http://localhost:8000/docs
   - Test each endpoint with Swagger UI
   - Check logs for errors

2. **Frontend:**
   - Create and manage projects
   - Write and run code
   - Chat with AI
   - Check browser console for errors

3. **Integration:**
   - Test full workflow: create project → write code → run → chat with AI
   - Test error scenarios
   - Test edge cases (empty files, long code, etc.)

---

## 📤 Submitting Changes

### Pull Request Process

1. **Update documentation** if needed
   - Update README.md
   - Add comments to code
   - Update DEPLOYMENT.md if deployment changes

2. **Ensure tests pass**
   - Run backend tests
   - Run frontend tests
   - Manual testing

3. **Create Pull Request**
   - Go to original repository on GitHub
   - Click "New Pull Request"
   - Select your branch
   - Fill out PR template

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Backend tested locally
- [ ] Frontend tested locally
- [ ] Integration tested
- [ ] Added/updated tests

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Code follows style guidelines
- [ ] Comments added for complex logic
- [ ] Documentation updated
- [ ] No console errors
- [ ] Tested on multiple browsers (if frontend)
```

### Review Process

1. **Maintainer reviews** your PR
2. **Address feedback** if requested
3. **Make changes** if needed
4. **PR gets merged** when approved

---

## 💡 Feature Requests

### Before Requesting

1. **Check existing issues** - Feature might already be requested
2. **Check project roadmap** - Feature might be planned
3. **Consider scope** - Does it fit Nova's goals?

### How to Request

1. **Open an issue** on GitHub
2. **Use "Feature Request" template**
3. **Provide details:**
   - Clear description
   - Use cases
   - Potential implementation
   - Mockups if UI-related

**Template:**
```markdown
## Feature Description
What feature do you want?

## Problem It Solves
What problem does this solve?

## Proposed Solution
How should it work?

## Alternatives Considered
Other ways to solve this?

## Additional Context
Screenshots, examples, etc.
```

---

## 🐛 Bug Reports

### Before Reporting

1. **Check existing issues** - Bug might already be reported
2. **Reproduce the bug** - Can you make it happen consistently?
3. **Test latest version** - Is it fixed in latest code?

### How to Report

1. **Open an issue** on GitHub
2. **Use "Bug Report" template**
3. **Include:**
   - Clear description
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment (browser, OS, etc.)
   - Screenshots/logs if applicable

**Template:**
```markdown
## Bug Description
Clear description of the bug

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. See error

## Expected Behavior
What should happen?

## Actual Behavior
What actually happens?

## Environment
- Browser: Chrome 120
- OS: Windows 11
- Nova version: 1.0.0

## Screenshots
If applicable

## Additional Context
Logs, error messages, etc.
```

---

## 🎯 Development Priorities

### Current Focus

1. **Core stability** - Fix bugs in existing features
2. **User experience** - Improve UI/UX
3. **Documentation** - Better guides and examples
4. **Performance** - Optimize loading and response times

### Future Features

1. **Multi-language support** - JavaScript, TypeScript, etc.
2. **Git integration** - Push/pull from GitHub
3. **Collaboration** - Real-time multi-user editing
4. **Terminal** - Shell access in browser
5. **Package management** - Install dependencies

---

## 🏆 Recognition

Contributors will be:
- Listed in README.md
- Credited in release notes
- Featured in project website (when available)
- Given special Discord role (if community grows)

---

## 📞 Getting Help

**Need help contributing?**

- **GitHub Discussions** - Ask questions
- **GitHub Issues** - Report bugs or request features
- **Email** - contact@nova-ide.com (if available)

---

## 📚 Resources

### Learning Resources

- **React/Next.js**: [nextjs.org/docs](https://nextjs.org/docs)
- **FastAPI**: [fastapi.tiangolo.com](https://fastapi.tiangolo.com)
- **Monaco Editor**: [microsoft.github.io/monaco-editor](https://microsoft.github.io/monaco-editor/)
- **Tailwind CSS**: [tailwindcss.com/docs](https://tailwindcss.com/docs)

### Project Resources

- **Main README**: Setup and usage guide
- **DEPLOYMENT**: Deployment instructions
- **Code**: Read existing code for patterns
- **Issues**: See what others are working on

---

## 🎉 Thank You!

Every contribution, no matter how small, makes Nova better. Thank you for being part of this project! 🚀

**Let's build something amazing together!** 💬✨
