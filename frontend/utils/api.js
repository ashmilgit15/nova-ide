/**
 * API Client for Nova Backend
 * Handles all communication with FastAPI backend
 */

import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 30000, // 30 second timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    
    if (error.response) {
      // Server responded with error status
      const errorMsg = error.response.data?.detail || error.response.data?.error || 'Server error';
      throw new Error(errorMsg);
    } else if (error.request) {
      // Request made but no response
      throw new Error('Cannot connect to backend server at ' + API_URL + '. Please ensure the backend is running.');
    } else {
      throw new Error(error.message || 'An unknown error occurred');
    }
  }
);

/**
 * Send chat message to AI
 * @param {Array} messages - Chat history
 * @param {Object} projectContext - Current project files
 * @param {string} currentFile - Current file name
 * @returns {Promise<Object>} AI response with message and suggestions
 */
export async function sendChatMessage(messages, projectContext = null, currentFile = null) {
  try {
    const response = await apiClient.post('/api/chat', {
      messages,
      project_context: projectContext,
      current_file: currentFile,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
}

/**
 * Execute Python code in sandbox
 * @param {string} code - Python code to execute
 * @param {number} timeout - Execution timeout in seconds
 * @returns {Promise<Object>} Execution result with output/error
 */
export async function executeCode(code, timeout = 5) {
  try {
    const response = await apiClient.post('/api/execute', {
      code,
      timeout,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
}

/**
 * Get autocomplete suggestions
 * @param {string} code - Current code
 * @param {Object} cursorPosition - {line, column}
 * @param {string} fileContext - Additional context
 * @returns {Promise<Array>} Array of suggestions
 */
export async function getAutocompleteSuggestions(code, cursorPosition, fileContext = null) {
  try {
    const response = await apiClient.post('/api/autocomplete', {
      code,
      cursor_position: cursorPosition,
      file_context: fileContext,
    });
    return response.data.suggestions;
  } catch (error) {
    console.error('Autocomplete error:', error);
    return [];
  }
}

/**
 * Apply code changes suggested by Nova
 * @param {string} code - New code to apply
 * @param {string} operation - "replace", "insert", or "append"
 * @param {number} startLine - Start line for insert/replace
 * @param {number} endLine - End line for replace
 * @returns {Promise<Object>} Result with success status and updated code
 */
export async function applyCode(code, operation = "replace", startLine = null, endLine = null) {
  try {
    const response = await apiClient.post('/api/apply-code', {
      code,
      operation,
      start_line: startLine,
      end_line: endLine,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
}

/**
 * Generate docstring for code
 * @param {string} code - Function/class code
 * @param {string} functionName - Optional function name
 * @returns {Promise<string>} Generated docstring
 */
export async function generateDocstring(code, functionName = null) {
  try {
    const response = await apiClient.post('/api/generate-docstring', {
      code,
      function_name: functionName,
    });
    return response.data.docstring;
  } catch (error) {
    throw error;
  }
}

/**
 * Debug code with AI assistance
 * @param {Array} messages - Chat history with error context
 * @param {Object} projectContext - Project files
 * @returns {Promise<string>} Debug analysis
 */
export async function debugCode(messages, projectContext = null) {
  try {
    const response = await apiClient.post('/api/debug', {
      messages,
      project_context: projectContext,
    });
    return response.data.analysis;
  } catch (error) {
    throw error;
  }
}

/**
 * Analyze entire project
 * @param {Object} projectFiles - Dict of filename -> content
 * @returns {Promise<string>} Project analysis
 */
export async function analyzeProject(projectFiles) {
  try {
    const response = await apiClient.post('/api/analyze-project', projectFiles);
    return response.data.analysis;
  } catch (error) {
    throw error;
  }
}

/**
 * Check backend health
 * @returns {Promise<boolean>} True if backend is online
 */
export async function checkBackendHealth() {
  try {
    const response = await apiClient.get('/');
    return response.data.status === 'online';
  } catch (error) {
    return false;
  }
}

export default {
  sendChatMessage,
  executeCode,
  getAutocompleteSuggestions,
  generateDocstring,
  debugCode,
  analyzeProject,
  checkBackendHealth,
  applyCode,
};
