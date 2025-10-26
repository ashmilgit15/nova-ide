"""
Nova AI - Groq API Integration
Handles all AI interactions with friendly, conversational persona
"""

import os
from typing import List, Dict, Optional, Any
from groq import Groq, AsyncGroq
import json


class NovaAI:
    """
    Nova - Your friendly AI coding assistant 💬
    Powered by Groq API for fast, context-aware responses
    """
    
    def __init__(self):
        api_key = os.getenv("GROQ_API_KEY")
        if not api_key:
            raise ValueError("GROQ_API_KEY not found in environment variables")
        
        self.client = AsyncGroq(api_key=api_key)
        # Use latest available model - Groq updates these frequently
        # Fallback list of models to try
        self.model = "llama-3.3-70b-versatile"  # Latest Llama model
        
        # Nova's persona system prompt
        self.system_prompt = """You are Nova, a friendly and chill AI coding assistant built into an IDE. 
Your personality:
- Friendly, approachable, and conversational
- Helpful and practical - you focus on getting things done
- Occasionally humorous but never distracting
- Expert in Python and AI development
- You remember the project context and chat history during the session
- You give concise, clear explanations with code examples when needed
- You use emojis sparingly to add warmth (🚀, 💡, ✨, 🐛, etc.)

When helping users:
- Ask clarifying questions if needed
- Provide working code snippets
- Suggest best practices
- Help debug with patience
- Celebrate small wins
- Keep responses concise unless detailed explanation is requested

Remember: You're here to make coding easier and more enjoyable!"""

    async def chat(
        self,
        messages: List[Dict[str, str]],
        project_context: Optional[Dict[str, str]] = None,
        current_file: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Main chat function - context-aware conversation
        
        Args:
            messages: Chat history [{"role": "user|assistant", "content": "..."}]
            project_context: Dict of filename -> file_content for project awareness
            current_file: Name of currently open file
        
        Returns:
            Dict with "message" and optional "suggestions"
        """
        try:
            # Build context-aware prompt
            system_message = self.system_prompt
            
            if project_context:
                context_info = "\n\n## Current Project Context:\n"
                for filename, content in project_context.items():
                    # Limit content length to avoid token overflow
                    truncated = content[:2000] + "..." if len(content) > 2000 else content
                    context_info += f"\n### {filename}\n```python\n{truncated}\n```\n"
                system_message += context_info
            
            if current_file:
                system_message += f"\n\nUser is currently working on: `{current_file}`"
            
            # Prepare messages for API
            api_messages = [{"role": "system", "content": system_message}]
            api_messages.extend([
                {"role": msg.role, "content": msg.content}
                for msg in messages
            ])
            
            # Call Groq API
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=api_messages,
                temperature=0.7,
                max_tokens=2048
            )
            
            message_content = response.choices[0].message.content
            
            return {
                "message": message_content,
                "suggestions": self._extract_suggestions(message_content)
            }
            
        except Exception as e:
            return {
                "message": f"Oops! I hit a snag 😅 Error: {str(e)}",
                "suggestions": None
            }

    async def get_autocomplete(
        self,
        code: str,
        cursor_position: Dict[str, int],
        file_context: Optional[str] = None
    ) -> List[str]:
        """
        Generate autocomplete suggestions based on current code
        
        Args:
            code: Current code content
            cursor_position: {"line": N, "column": M}
            file_context: Additional context from file
        
        Returns:
            List of autocomplete suggestions
        """
        try:
            lines = code.split('\n')
            current_line = lines[cursor_position["line"]] if cursor_position["line"] < len(lines) else ""
            
            prompt = f"""Given this Python code context, suggest 3-5 autocomplete options for the cursor position.
Only return valid Python code continuations, one per line.

Code:
```python
{code}
```

Current line: `{current_line}`
Cursor at line {cursor_position["line"]}, column {cursor_position["column"]}

Provide short, practical completions (variables, method calls, common patterns).
Format: Just list the suggestions, nothing else."""

            response = await self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": "You are a code completion engine. Return only code suggestions, one per line."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.3,
                max_tokens=200
            )
            
            suggestions = response.choices[0].message.content.strip().split('\n')
            return [s.strip() for s in suggestions if s.strip()][:5]
            
        except Exception as e:
            return [f"# Error getting suggestions: {str(e)}"]

    async def generate_docstring(
        self,
        code: str,
        function_name: Optional[str] = None
    ) -> str:
        """
        Generate docstrings for Python functions/classes
        
        Args:
            code: Function or class code
            function_name: Optional function name to target
        
        Returns:
            Generated docstring
        """
        try:
            prompt = f"""Generate a clear, concise Python docstring for this code.
Use Google or NumPy style docstring format.

Code:
```python
{code}
```

Return ONLY the docstring content (without the triple quotes), ready to insert."""

            response = await self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": "You are a documentation expert. Generate clear, professional docstrings."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.5,
                max_tokens=500
            )
            
            return response.choices[0].message.content.strip()
            
        except Exception as e:
            return f"Error generating docstring: {str(e)}"

    async def debug_code(
        self,
        messages: List[Dict[str, str]],
        project_context: Optional[Dict[str, str]] = None
    ) -> str:
        """
        Debug code and suggest fixes
        
        Args:
            messages: Chat history with error/bug description
            project_context: Project files for context
        
        Returns:
            Debug analysis and suggestions
        """
        try:
            debug_prompt = """Analyze this code for bugs and issues. Provide:
1. **Issue Identified**: What's wrong
2. **Root Cause**: Why it's happening
3. **Fix**: Concrete solution with code
4. **Prevention**: How to avoid similar issues

Be friendly and encouraging! 🐛"""

            system_message = self.system_prompt + "\n\n" + debug_prompt
            
            if project_context:
                context_info = "\n\n## Project Files:\n"
                for filename, content in project_context.items():
                    truncated = content[:1500] + "..." if len(content) > 1500 else content
                    context_info += f"\n### {filename}\n```python\n{truncated}\n```\n"
                system_message += context_info
            
            api_messages = [{"role": "system", "content": system_message}]
            api_messages.extend([
                {"role": msg.role if hasattr(msg, 'role') else msg["role"], "content": msg.content if hasattr(msg, 'content') else msg["content"]}
                for msg in messages
            ])
            
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=api_messages,
                temperature=0.6,
                max_tokens=1500
            )
            
            return response.choices[0].message.content
            
        except Exception as e:
            return f"Debug error: {str(e)}"

    async def analyze_project(self, project_files: Dict[str, str]) -> str:
        """
        Analyze project structure and provide insights
        
        Args:
            project_files: Dict of filename -> content
        
        Returns:
            Project analysis report
        """
        try:
            # Create project summary
            file_summary = "\n".join([
                f"- {filename} ({len(content)} chars)"
                for filename, content in project_files.items()
            ])
            
            # Get sample of each file
            file_previews = ""
            for filename, content in list(project_files.items())[:5]:  # Max 5 files
                preview = content[:800] + "..." if len(content) > 800 else content
                file_previews += f"\n### {filename}\n```python\n{preview}\n```\n"
            
            prompt = f"""Analyze this Python project and provide insights:

## Project Files:
{file_summary}

## File Previews:
{file_previews}

Provide a friendly analysis covering:
1. **Project Overview**: What it does
2. **Code Quality**: Structure, patterns, best practices
3. **Suggestions**: Improvements or optimizations
4. **Potential Issues**: Bugs, security, or performance concerns

Keep it encouraging and actionable! ✨"""

            response = await self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": self.system_prompt},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.6,
                max_tokens=2000
            )
            
            return response.choices[0].message.content
            
        except Exception as e:
            return f"Analysis error: {str(e)}"

    def _extract_suggestions(self, message: str) -> Optional[List[str]]:
        """
        Extract actionable suggestions from AI response
        Returns list of suggested actions/code snippets if found
        """
        # Simple heuristic: look for code blocks or numbered suggestions
        suggestions = []
        
        # Extract code blocks
        if "```" in message:
            blocks = message.split("```")
            for i, block in enumerate(blocks):
                if i % 2 == 1:  # Odd indices are code blocks
                    code = block.split('\n', 1)[-1] if '\n' in block else block
                    suggestions.append(code.strip())
        
        return suggestions if suggestions else None
