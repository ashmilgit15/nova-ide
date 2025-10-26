import { X, Moon, Sun, Keyboard, Info } from 'lucide-react';
import { useState } from 'react';
import Logo from './Logo';

export default function Settings({ onClose, theme = 'dark', onThemeChange }) {
  const [activeTab, setActiveTab] = useState('appearance');

  const shortcuts = [
    { keys: 'Ctrl/Cmd + S', description: 'Save file' },
    { keys: 'Ctrl/Cmd + Enter', description: 'Run code' },
    { keys: 'Ctrl/Cmd + F', description: 'Find in editor' },
    { keys: 'Ctrl/Cmd + H', description: 'Find and replace' },
    { keys: 'Ctrl/Cmd + /', description: 'Toggle comment' },
    { keys: 'Alt + ↑/↓', description: 'Move line up/down' },
    { keys: 'Ctrl/Cmd + D', description: 'Duplicate line' },
    { keys: 'Shift + Alt + F', description: 'Format document' },
  ];

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[200] flex items-center justify-center p-2 sm:p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border-2 border-blue-500/30 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-b border-gray-700/50 px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
              <span className="text-lg">⚙️</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Settings
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-red-500/20 rounded-lg transition-all hover:scale-110"
          >
            <X size={20} className="text-gray-400 hover:text-red-400" />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-16 sm:w-48 bg-gray-900/50 border-r border-gray-700/50 p-2 sm:p-3 flex-shrink-0 overflow-y-auto">
            <button
              onClick={() => setActiveTab('appearance')}
              className={`w-full px-2 sm:px-4 py-2 rounded-lg flex items-center justify-center sm:justify-start gap-2 transition-all ${
                activeTab === 'appearance'
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
              }`}
              title="Appearance"
            >
              <Sun size={18} className="flex-shrink-0" />
              <span className="text-sm font-medium hidden sm:inline">Appearance</span>
            </button>
            <button
              onClick={() => setActiveTab('shortcuts')}
              className={`w-full px-2 sm:px-4 py-2 rounded-lg flex items-center justify-center sm:justify-start gap-2 transition-all mt-2 ${
                activeTab === 'shortcuts'
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
              }`}
              title="Shortcuts"
            >
              <Keyboard size={18} className="flex-shrink-0" />
              <span className="text-sm font-medium hidden sm:inline">Shortcuts</span>
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`w-full px-2 sm:px-4 py-2 rounded-lg flex items-center justify-center sm:justify-start gap-2 transition-all mt-2 ${
                activeTab === 'about'
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  : 'text-gray-400 hover:bg-gray-800/50 hover:text-white'
              }`}
              title="About"
            >
              <Info size={18} className="flex-shrink-0" />
              <span className="text-sm font-medium hidden sm:inline">About</span>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
            {activeTab === 'appearance' && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Appearance Settings</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-300 mb-2 block">
                      Theme
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => onThemeChange('dark')}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          theme === 'dark'
                            ? 'border-blue-500 bg-blue-500/10'
                            : 'border-gray-700 hover:border-gray-600'
                        }`}
                      >
                        <Moon size={24} className="mx-auto mb-2 text-blue-400" />
                        <div className="text-sm font-medium text-white">Dark Mode</div>
                        <div className="text-xs text-gray-400">Default theme</div>
                      </button>
                      <button
                        onClick={() => onThemeChange('light')}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          theme === 'light'
                            ? 'border-yellow-500 bg-yellow-500/10'
                            : 'border-gray-700 hover:border-gray-600'
                        }`}
                      >
                        <Sun size={24} className="mx-auto mb-2 text-yellow-400" />
                        <div className="text-sm font-medium text-white">Light Mode</div>
                        <div className="text-xs text-gray-400">Coming soon</div>
                      </button>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-700/50">
                    <h4 className="text-sm font-medium text-gray-300 mb-3">Editor Settings</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">Font Size</span>
                        <span className="text-sm text-white">14px</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">Tab Size</span>
                        <span className="text-sm text-white">4 spaces</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">Word Wrap</span>
                        <span className="text-sm text-green-400">Enabled</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">Minimap</span>
                        <span className="text-sm text-green-400">Enabled</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'shortcuts' && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Keyboard Shortcuts</h3>
                <div className="space-y-2">
                  {shortcuts.map((shortcut, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors"
                    >
                      <span className="text-sm text-gray-300">{shortcut.description}</span>
                      <kbd className="px-3 py-1 bg-gray-900 border border-gray-700 rounded text-xs text-blue-400 font-mono">
                        {shortcut.keys}
                      </kbd>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'about' && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">About Nova AI IDE</h3>
                <div className="space-y-4">
                  <div className="text-center py-6">
                    <div className="flex justify-center mb-6">
                      <Logo size={80} animated={true} />
                    </div>
                    <h4 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-2">
                      Nova AI IDE
                    </h4>
                    <p className="text-sm text-gray-400 mb-4">Version 1.0.0</p>
                  </div>

                  <div className="bg-gray-800/50 rounded-lg p-4 space-y-3">
                    <div>
                      <h5 className="text-sm font-semibold text-gray-300 mb-1">Features</h5>
                      <ul className="text-xs text-gray-400 space-y-1 list-disc list-inside">
                        <li>AI-powered code assistance</li>
                        <li>Real-time Python code execution</li>
                        <li>Beautiful modern UI with glassmorphism</li>
                        <li>Auto-save and project management</li>
                        <li>Syntax highlighting and IntelliSense</li>
                        <li>Responsive design for all devices</li>
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-gray-700/50">
                      <h5 className="text-sm font-semibold text-gray-300 mb-1">Tech Stack</h5>
                      <div className="flex flex-wrap gap-2">
                        {['Next.js', 'React', 'Monaco Editor', 'FastAPI', 'Python', 'Tailwind CSS'].map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-blue-500/10 border border-blue-500/30 rounded text-xs text-blue-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-700/50">
                      <p className="text-xs text-gray-400">
                        Built with ❤️ for developers who love beautiful code editors
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
