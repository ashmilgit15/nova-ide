"""
Nova AI IDE - Backend API
FastAPI server handling AI chat, code execution, and project analysis
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os
from dotenv import load_dotenv

from ai import NovaAI
from sandbox import PythonSandbox

# Load environment variables
load_dotenv()

app = FastAPI(title="Nova AI IDE Backend", version="1.0.0")

# Configure CORS for frontend
frontend_url = os.getenv("FRONTEND_URL", "http://localhost:3000")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_url, "http://localhost:3000", "http://127.0.0.1:3000", "https://*.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize AI and Sandbox
nova_ai = NovaAI()
sandbox = PythonSandbox()

# Request/Response Models
class ChatMessage(BaseModel):
    role: str  # "user" or "assistant"
    content: str

class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    project_context: Optional[Dict[str, str]] = None  # filename: content
    current_file: Optional[str] = None

class ChatResponse(BaseModel):
    message: str
    suggestions: Optional[List[str]] = None

class CodeExecutionRequest(BaseModel):
    code: str
    timeout: Optional[int] = 5

class CodeExecutionResponse(BaseModel):
    success: bool
    output: Optional[str] = None
    error: Optional[str] = None

class AutocompleteRequest(BaseModel):
    code: str
    cursor_position: Dict[str, int]  # {"line": 0, "column": 0}
    file_context: Optional[str] = None

class AutocompleteResponse(BaseModel):
    suggestions: List[str]

class DocstringRequest(BaseModel):
    code: str
    function_name: Optional[str] = None

class DocstringResponse(BaseModel):
    docstring: str

class ApplyCodeRequest(BaseModel):
    code: str
    operation: str  # "replace", "insert", "append"
    start_line: Optional[int] = None
    end_line: Optional[int] = None

class ApplyCodeResponse(BaseModel):
    success: bool
    message: str
    updated_code: Optional[str] = None


# Routes
@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "online",
        "service": "Nova AI IDE Backend",
        "version": "1.0.0"
    }

@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    Main chat endpoint - handles conversational AI interactions
    Context-aware: uses project files and chat history
    """
    try:
        response = await nova_ai.chat(
            messages=request.messages,
            project_context=request.project_context,
            current_file=request.current_file
        )
        return ChatResponse(
            message=response["message"],
            suggestions=response.get("suggestions")
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Chat error: {str(e)}")

@app.post("/api/execute", response_model=CodeExecutionResponse)
async def execute_code(request: CodeExecutionRequest):
    """
    Execute Python code safely in a sandbox environment
    Returns stdout, stderr, and execution status
    """
    print(f"\n{'='*50}")
    print(f"📥 Code execution request received")
    print(f"Code length: {len(request.code)} characters")
    print(f"Timeout: {request.timeout}s")
    print(f"Code preview: {request.code[:100]}...")
    
    try:
        result = sandbox.execute(request.code, timeout=request.timeout)
        print(f"✓ Execution completed: success={result['success']}")
        if result.get('output'):
            print(f"Output: {result['output'][:100]}")
        if result.get('error'):
            print(f"Error: {result['error'][:100]}")
        print(f"{'='*50}\n")
        
        return CodeExecutionResponse(
            success=result["success"],
            output=result.get("output"),
            error=result.get("error")
        )
    except Exception as e:
        print(f"✗ Execution exception: {str(e)}")
        print(f"{'='*50}\n")
        return CodeExecutionResponse(
            success=False,
            error=f"Execution error: {str(e)}"
        )

@app.post("/api/autocomplete", response_model=AutocompleteResponse)
async def autocomplete(request: AutocompleteRequest):
    """
    AI-powered code autocomplete suggestions
    Provides context-aware completions based on current code
    """
    try:
        suggestions = await nova_ai.get_autocomplete(
            code=request.code,
            cursor_position=request.cursor_position,
            file_context=request.file_context
        )
        return AutocompleteResponse(suggestions=suggestions)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Autocomplete error: {str(e)}")

@app.post("/api/generate-docstring", response_model=DocstringResponse)
async def generate_docstring(request: DocstringRequest):
    """
    Generate docstrings for Python functions/classes
    """
    try:
        docstring = await nova_ai.generate_docstring(
            code=request.code,
            function_name=request.function_name
        )
        return DocstringResponse(docstring=docstring)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Docstring generation error: {str(e)}")

@app.post("/api/debug")
async def debug_code(request: ChatRequest):
    """
    AI-powered debugging assistant
    Analyzes code and suggests fixes
    """
    try:
        debug_response = await nova_ai.debug_code(
            messages=request.messages,
            project_context=request.project_context
        )
        return {"analysis": debug_response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Debug error: {str(e)}")

@app.post("/api/analyze-project")
async def analyze_project(project_files: Dict[str, str]):
    """
    Analyze entire project structure and provide insights
    """
    try:
        analysis = await nova_ai.analyze_project(project_files)
        return {"analysis": analysis}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis error: {str(e)}")

@app.post("/api/apply-code", response_model=ApplyCodeResponse)
async def apply_code(request: ApplyCodeRequest):
    """
    Apply code changes suggested by Nova
    Supports replace, insert, and append operations
    """
    try:
        operation = request.operation
        code = request.code
        
        if operation == "replace":
            # Replace entire file
            return ApplyCodeResponse(
                success=True,
                message="Code replaced successfully",
                updated_code=code
            )
        elif operation == "insert":
            # Insert at specific line
            return ApplyCodeResponse(
                success=True,
                message=f"Code inserted at line {request.start_line}",
                updated_code=code
            )
        elif operation == "append":
            # Append to end
            return ApplyCodeResponse(
                success=True,
                message="Code appended successfully",
                updated_code=code
            )
        else:
            return ApplyCodeResponse(
                success=False,
                message=f"Unknown operation: {operation}"
            )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Apply code error: {str(e)}")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
