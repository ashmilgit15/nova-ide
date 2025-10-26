import { useState, useEffect, useRef } from 'react';
import { Send, Sparkles, X, Trash2, AlertCircle, CheckCircle } from 'lucide-react';
import { sendChatMessage, checkBackendHealth, applyCode } from '../utils/api';
import { loadChatHistory, saveChatHistory } from '../utils/storage';

export default function ChatPanel({ projectContext, currentFile, onClose }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isBackendOnline, setIsBackendOnline] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Load chat history on mount
  useEffect(() => {
    const history = loadChatHistory();
    if (history.length > 0) {
      setMessages(history);
    } else {
      // Welcome message from Nova
      setMessages([
        {
          role: 'assistant',
          content: `Hey there! 👋 I'm Nova, your friendly AI coding assistant.\n\nI'm here to help you with:\n• Understanding and explaining code\n• Writing new functions and features\n• Debugging and fixing errors\n• Generating docstrings and documentation\n• Suggesting best practices\n• Answering Python questions\n\nI can see your project files and give context-aware suggestions. Just ask away! 🚀`,
        },
      ]);
    }
  }, []);

  // Check backend health on mount
  useEffect(() => {
    checkBackendHealth()
      .then((online) => setIsBackendOnline(online))
      .catch(() => setIsBackendOnline(false));
  }, []);

  // Save chat history when messages change
  useEffect(() => {
    if (messages.length > 0) {
      saveChatHistory(messages);
    }
  }, [messages]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input.trim() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await sendChatMessage(
        newMessages,
        projectContext,
        currentFile?.name
      );

      setMessages([
        ...newMessages,
        { role: 'assistant', content: response.message },
      ]);
    } catch (error) {
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          content: `Hmm, I'm having trouble connecting right now 😅\n\nError: ${error.message}\n\nMake sure the backend server is running!`,
        },
      ]);
      setIsBackendOnline(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    if (confirm('Clear chat history?')) {
      setMessages([
        {
          role: 'assistant',
          content: 'Chat cleared! Ready for a fresh start? 🎉',
        },
      ]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleApplyCode = async (messageContent) => {
    // Extract code from message (between ``` markers)
    const codeMatch = messageContent.match(/```(?:python)?\n([\s\S]*?)```/);
    if (!codeMatch) {
      alert('No code block found in message');
      return;
    }

    const code = codeMatch[1].trim();
    
    try {
      const result = await applyCode(code, 'replace');
      if (result.success) {
        // Update editor with new code
        const event = new CustomEvent('applyCode', { detail: { code: result.updated_code } });
        window.dispatchEvent(event);
        
        setMessages([
          ...messages,
          {
            role: 'assistant',
            content: '✓ Code applied! Check your editor. 🎉',
          },
        ]);
      }
    } catch (error) {
      alert('Error applying code: ' + error.message);
    }
  };

  const quickPrompts = [
    'Explain this code',
    'Add error handling',
    'Suggest improvements',
    'Write unit tests',
    'Debug this error',
    'Optimize performance',
  ];

  return (
    <div className="w-96 bg-nova-dark border-l border-nova-light flex flex-col animate-slide-in">
      {/* Chat Header */}
      <div className="p-4 border-b border-nova-light">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-nova-purple" />
            <h2 className="font-semibold">Chat with Nova</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleClearChat}
              className="p-1.5 hover:bg-nova-light rounded transition-colors"
              title="Clear Chat"
            >
              <Trash2 size={16} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-nova-light rounded transition-colors"
              title="Close Chat"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Backend Status */}
        <div className="flex items-center gap-2 text-xs">
          {isBackendOnline ? (
            <>
              <CheckCircle size={12} className="text-green-400" />
              <span className="text-green-400">Backend connected</span>
            </>
          ) : (
            <>
              <AlertCircle size={12} className="text-red-400" />
              <span className="text-red-400">Backend offline</span>
            </>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-lg px-4 py-2 ${
                message.role === 'user'
                  ? 'bg-nova-accent text-white'
                  : 'bg-nova-light text-gray-200'
              }`}
            >
              {message.role === 'assistant' && (
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles size={14} className="text-nova-purple" />
                  <span className="text-xs font-semibold text-nova-purple">Nova</span>
                </div>
              )}
              <div className="text-sm whitespace-pre-wrap">
                {formatMessage(message.content)}
              </div>
              {message.role === 'assistant' && message.content.includes('```') && (
                <button
                  onClick={() => handleApplyCode(message.content)}
                  className="mt-2 px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-xs font-medium transition-colors"
                >
                  ✓ Apply Code
                </button>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-nova-light rounded-lg px-4 py-2">
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-nova-purple animate-pulse" />
                <span className="text-sm text-gray-400">Nova is thinking...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2">
          <div className="text-xs text-gray-400 mb-2">Quick prompts:</div>
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((prompt, index) => (
              <button
                key={index}
                onClick={() => setInput(prompt)}
                className="px-2 py-1 bg-nova-light hover:bg-gray-600 rounded text-xs transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 border-t border-nova-light">
        <div className="flex gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask Nova anything... (Shift+Enter for new line)"
            rows={2}
            className="flex-1 px-3 py-2 bg-nova-darker border border-nova-light rounded-lg text-sm outline-none focus:border-nova-accent resize-none"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={isLoading || !input.trim()}
            className="px-4 bg-nova-accent hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center"
            title="Send (Enter)"
          >
            <Send size={18} />
          </button>
        </div>
        <div className="text-xs text-gray-500 mt-2">
          Nova remembers this session's context
        </div>
      </div>
    </div>
  );
}

// Helper function to format messages with code blocks
function formatMessage(content) {
  // Simple markdown-like formatting for code blocks
  const parts = content.split('```');
  
  return parts.map((part, index) => {
    if (index % 2 === 1) {
      // Code block
      const lines = part.split('\n');
      const language = lines[0].trim();
      const code = lines.slice(1).join('\n');
      
      return (
        <pre
          key={index}
          className="bg-nova-darker p-2 rounded my-2 overflow-x-auto text-xs font-mono"
        >
          {language && (
            <div className="text-nova-accent text-xs mb-1">{language}</div>
          )}
          <code>{code}</code>
        </pre>
      );
    } else {
      // Regular text with basic formatting
      return (
        <span key={index}>
          {part.split('\n').map((line, i) => (
            <span key={i}>
              {line.split('**').map((segment, j) => 
                j % 2 === 1 ? <strong key={j}>{segment}</strong> : segment
              )}
              {i < part.split('\n').length - 1 && <br />}
            </span>
          ))}
        </span>
      );
    }
  });
}
