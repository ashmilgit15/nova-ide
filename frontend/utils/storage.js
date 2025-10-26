/**
 * Browser Storage Utilities
 * Handles project and file persistence using localStorage
 * Can be upgraded to IndexedDB for larger projects
 */

const STORAGE_KEY = 'nova_projects';
const CHAT_HISTORY_KEY = 'nova_chat_history';

/**
 * Load projects from localStorage
 * @returns {Array} Array of project objects
 */
export function loadProjects() {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading projects:', error);
    return [];
  }
}

/**
 * Save projects to localStorage
 * @param {Array} projects - Array of project objects
 */
export function saveProjects(projects) {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch (error) {
    console.error('Error saving projects:', error);
    // Handle quota exceeded error
    if (error.name === 'QuotaExceededError') {
      alert('Storage quota exceeded! Consider exporting and clearing old projects.');
    }
  }
}

/**
 * Load chat history from localStorage
 * @returns {Array} Array of chat messages
 */
export function loadChatHistory() {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(CHAT_HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading chat history:', error);
    return [];
  }
}

/**
 * Save chat history to localStorage
 * @param {Array} messages - Array of chat messages
 */
export function saveChatHistory(messages) {
  if (typeof window === 'undefined') return;
  
  try {
    // Keep only last 50 messages to avoid storage bloat
    const recentMessages = messages.slice(-50);
    localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(recentMessages));
  } catch (error) {
    console.error('Error saving chat history:', error);
  }
}

/**
 * Clear all session data
 */
export function clearSession() {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(CHAT_HISTORY_KEY);
  } catch (error) {
    console.error('Error clearing session:', error);
  }
}

/**
 * Export project as JSON
 * @param {Object} project - Project to export
 * @returns {string} JSON string
 */
export function exportProject(project) {
  return JSON.stringify(project, null, 2);
}

/**
 * Import project from JSON
 * @param {string} jsonString - JSON string of project
 * @returns {Object} Project object
 */
export function importProject(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.error('Error importing project:', error);
    throw new Error('Invalid project file');
  }
}

/**
 * Get storage usage info
 * @returns {Object} Storage statistics
 */
export function getStorageInfo() {
  if (typeof window === 'undefined') return null;
  
  try {
    const projects = loadProjects();
    const chatHistory = loadChatHistory();
    
    const projectsSize = new Blob([JSON.stringify(projects)]).size;
    const chatSize = new Blob([JSON.stringify(chatHistory)]).size;
    const totalSize = projectsSize + chatSize;
    
    // Estimate quota (usually 5-10MB for localStorage)
    const estimatedQuota = 5 * 1024 * 1024; // 5MB
    const percentUsed = (totalSize / estimatedQuota) * 100;
    
    return {
      projectsSize,
      chatSize,
      totalSize,
      percentUsed: Math.min(percentUsed, 100),
      projectCount: projects.length,
      messageCount: chatHistory.length,
    };
  } catch (error) {
    console.error('Error getting storage info:', error);
    return null;
  }
}

/**
 * Download file content
 * @param {string} filename - Name of file
 * @param {string} content - File content
 */
export function downloadFile(filename, content) {
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
