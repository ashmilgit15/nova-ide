import { Menu, MessageSquare, FolderOpen, Download, Settings as SettingsIcon } from 'lucide-react';
import { useState } from 'react';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { clearSession } from '../utils/storage';
import Settings from './Settings';
import Logo from './Logo';

export default function TopBar({
  currentProject,
  currentFile,
  onToggleSidebar,
  onToggleChat,
  projects,
}) {
  const [showMenu, setShowMenu] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [theme, setTheme] = useState('dark');

  const handleExportProject = async () => {
    if (!currentProject) return;

    try {
      const zip = new JSZip();
      currentProject.files.forEach((file) => {
        zip.file(file.name, file.content);
      });
      const blob = await zip.generateAsync({ type: 'blob' });
      saveAs(blob, `${currentProject.name}.zip`);
    } catch (error) {
      alert('Error exporting project: ' + error.message);
    }
  };

  const handleClearSession = () => {
    if (confirm('Clear all projects and chat history? This cannot be undone.')) {
      clearSession();
      window.location.reload();
    }
  };

  return (
    <div className="relative z-50 bg-gradient-to-r from-gray-950 via-gray-900 to-gray-950 border-b border-gray-800/50 backdrop-blur-xl px-3 sm:px-6 py-2 sm:py-3 flex items-center justify-between shadow-2xl">
      {/* Animated gradient border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
      
      {/* Left Section */}
      <div className="flex items-center gap-2 sm:gap-6 flex-1 min-w-0">
        <button
          onClick={onToggleSidebar}
          className="group p-1.5 sm:p-2 hover:bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-lg transition-all duration-300 hover:scale-110 border border-transparent hover:border-blue-500/30 flex-shrink-0"
          title="Toggle Sidebar"
        >
          <Menu size={18} className="sm:w-5 sm:h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
        </button>

        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <Logo size={32} animated={true} />
          <h1 className="text-base sm:text-2xl font-black bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-fadeIn whitespace-nowrap">
            Nova AI
          </h1>
        </div>

        {currentProject && (
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-gray-800/40 to-gray-700/40 backdrop-blur rounded-lg border border-gray-700/50 min-w-0">
            <FolderOpen size={16} className="text-blue-400 flex-shrink-0" />
            <span className="text-sm font-medium text-gray-300 truncate">{currentProject.name}</span>
            {currentFile && (
              <>
                <span className="text-gray-600">/</span>
                <span className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500 truncate">{currentFile.name}</span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
        <button
          onClick={() => setShowSettings(true)}
          className="group p-2 hover:bg-gradient-to-br from-gray-800/40 to-gray-700/40 rounded-lg transition-all duration-300 hover:scale-110 border border-transparent hover:border-gray-600/50"
          title="Settings"
        >
          <SettingsIcon size={20} className="text-gray-400 group-hover:text-gray-200 group-hover:rotate-90 transition-all duration-300" />
        </button>

        <button
          onClick={onToggleChat}
          className="group px-2.5 sm:px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-blue-500/50 hover:scale-105"
          title="Toggle Chat"
        >
          <MessageSquare size={18} className="group-hover:rotate-12 transition-transform" />
          <span className="text-white hidden sm:inline">Chat with Nova</span>
        </button>

        {/* Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className={`group p-2 rounded-lg transition-all duration-300 hover:scale-110 border ${
              showMenu 
                ? 'bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-blue-500/40' 
                : 'hover:bg-gradient-to-br from-gray-800/40 to-gray-700/40 border-transparent hover:border-gray-600/50'
            }`}
            title="Menu"
          >
            <Download size={20} className={`transition-colors ${showMenu ? 'text-blue-400' : 'text-gray-400 group-hover:text-gray-200'}`} />
          </button>

          {showMenu && (
            <>
              {/* Backdrop to close menu when clicking outside */}
              <div 
                className="fixed inset-0 bg-black/20 z-[100]" 
                onClick={() => setShowMenu(false)}
              ></div>
              
              {/* Dropdown Menu */}
              <div className="absolute right-0 top-full mt-2 w-64 bg-gray-900 border-2 border-blue-500/50 rounded-xl shadow-2xl z-[101] overflow-hidden">
                <div className="p-2 space-y-1">
                  <button
                    onClick={() => {
                      handleExportProject();
                      setShowMenu(false);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-purple-500/20 transition-all duration-300 text-gray-300 hover:text-white flex items-center gap-3 group rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={!currentProject}
                  >
                    <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/30 group-hover:bg-blue-500/20 transition-all">
                      <Download size={18} className="text-blue-400 group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold">Export Project</div>
                      <div className="text-xs text-gray-500">Download as .zip</div>
                    </div>
                  </button>
                  
                  <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent my-2"></div>
                  
                  <button
                    onClick={() => {
                      handleClearSession();
                      setShowMenu(false);
                    }}
                    className="w-full px-4 py-3 text-left hover:bg-gradient-to-r hover:from-red-500/20 hover:to-rose-500/20 transition-all duration-300 text-red-400 hover:text-red-300 flex items-center gap-3 group rounded-lg"
                  >
                    <div className="p-2 bg-red-500/10 rounded-lg border border-red-500/30 group-hover:bg-red-500/20 transition-all">
                      <span className="text-xl group-hover:scale-110 transition-transform inline-block">⚠️</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold">Clear Session</div>
                      <div className="text-xs text-red-500/70">Delete all data</div>
                    </div>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <Settings
          onClose={() => setShowSettings(false)}
          theme={theme}
          onThemeChange={setTheme}
        />
      )}
    </div>
  );
}
