"""
Python Sandbox - Safe Code Execution
Simple sandbox with restricted built-ins and timeouts
"""

import sys
import io
from contextlib import redirect_stdout, redirect_stderr
from typing import Dict, Any
import traceback
import signal
from threading import Thread
import time


class TimeoutError(Exception):
    """Raised when code execution times out"""
    pass


class PythonSandbox:
    """
    Secure Python code execution sandbox
    Restricts dangerous operations and enforces execution timeouts
    """
    
    def __init__(self):
        # Safe built-ins for restricted execution
        self.safe_builtins = {
            'print': print,
            'len': len,
            'range': range,
            'enumerate': enumerate,
            'zip': zip,
            'map': map,
            'filter': filter,
            'sum': sum,
            'min': min,
            'max': max,
            'abs': abs,
            'round': round,
            'sorted': sorted,
            'list': list,
            'dict': dict,
            'set': set,
            'tuple': tuple,
            'str': str,
            'int': int,
            'float': float,
            'bool': bool,
            'type': type,
            'isinstance': isinstance,
            'hasattr': hasattr,
            'getattr': getattr,
            '__import__': self._safe_import,
        }
    
    def _safe_import(self, name, *args, **kwargs):
        """
        Restricted import function
        Only allows safe, standard library modules
        """
        allowed_modules = {
            'math', 'random', 'datetime', 'json', 'collections',
            'itertools', 'functools', 're', 'string', 'time',
            'statistics', 'decimal', 'fractions', 'typing',
            'dataclasses', 'enum', 'copy', 'pprint'
        }
        
        if name in allowed_modules:
            return __import__(name, *args, **kwargs)
        else:
            raise ImportError(f"Import of '{name}' is not allowed in sandbox")
    
    def execute(self, code: str, timeout: int = 5) -> Dict[str, Any]:
        """
        Execute Python code safely with timeout
        
        Args:
            code: Python code string to execute
            timeout: Maximum execution time in seconds
        
        Returns:
            Dict with success status, output, and error (if any)
        """
        # Capture stdout and stderr
        stdout_buffer = io.StringIO()
        stderr_buffer = io.StringIO()
        
        result = {
            "success": False,
            "output": None,
            "error": None
        }
        
        # For timeout implementation - use a container for exception handling
        execution_state = {"completed": False, "exception": None}
        
        def execute_with_timeout():
            try:
                # Compile code
                compiled_code = compile(code, '<sandbox>', 'exec')
                
                # Execute code with restricted globals
                exec_globals = {
                    '__builtins__': self.safe_builtins,
                    '__name__': '__main__',  # Support if __name__ == "__main__"
                    '__file__': '<sandbox>',
                }
                
                with redirect_stdout(stdout_buffer), redirect_stderr(stderr_buffer):
                    exec(compiled_code, exec_globals)
                
                execution_state["completed"] = True
                
            except SyntaxError as e:
                execution_state["exception"] = ("syntax", str(e))
            except Exception as e:
                error_trace = traceback.format_exc()
                execution_state["exception"] = ("runtime", str(e), error_trace)
        
        try:
            # Run execution in a thread with timeout
            thread = Thread(target=execute_with_timeout)
            thread.daemon = True
            thread.start()
            thread.join(timeout=timeout)
            
            if thread.is_alive():
                # Timeout occurred
                result["error"] = f"Execution timed out after {timeout} seconds"
                return result
            
            # Check if execution completed successfully
            if execution_state["exception"]:
                exc_type = execution_state["exception"][0]
                if exc_type == "syntax":
                    result["error"] = f"Syntax Error: {execution_state['exception'][1]}"
                else:  # runtime
                    result["error"] = f"Runtime Error: {execution_state['exception'][1]}\n\n{execution_state['exception'][2]}"
            else:
                # Get output
                output = stdout_buffer.getvalue()
                errors = stderr_buffer.getvalue()
                
                result["success"] = True
                result["output"] = output if output else "Code executed successfully (no output)"
                
                if errors:
                    result["error"] = f"Warnings/Errors:\n{errors}"
            
        except Exception as e:
            result["error"] = f"Execution error: {str(e)}"
        
        return result
    
    def validate_syntax(self, code: str) -> Dict[str, Any]:
        """
        Validate Python syntax without execution
        
        Args:
            code: Python code to validate
        
        Returns:
            Dict with valid status and error message if invalid
        """
        try:
            compile(code, '<string>', 'exec')
            return {"valid": True, "error": None}
        except SyntaxError as e:
            return {
                "valid": False,
                "error": f"Syntax error at line {e.lineno}: {e.msg}"
            }


# Example usage and testing
if __name__ == "__main__":
    sandbox = PythonSandbox()
    
    # Test 1: Basic execution
    test_code_1 = """
print("Hello from Nova sandbox!")
result = sum(range(10))
print(f"Sum of 0-9: {result}")
"""
    
    print("Test 1: Basic execution")
    result1 = sandbox.execute(test_code_1)
    print(result1)
    print()
    
    # Test 2: With imports
    test_code_2 = """
import math
print(f"Pi: {math.pi}")
print(f"Square root of 16: {math.sqrt(16)}")
"""
    
    print("Test 2: With allowed imports")
    result2 = sandbox.execute(test_code_2)
    print(result2)
    print()
    
    # Test 3: Error handling
    test_code_3 = """
print("This will error...")
x = 1 / 0
"""
    
    print("Test 3: Error handling")
    result3 = sandbox.execute(test_code_3)
    print(result3)
    print()
    
    # Test 4: Blocked import
    test_code_4 = """
import os
print(os.listdir())
"""
    
    print("Test 4: Blocked import")
    result4 = sandbox.execute(test_code_4)
    print(result4)
