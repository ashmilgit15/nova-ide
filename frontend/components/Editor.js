import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Play, Save, FileText } from 'lucide-react';
import { executeCode, generateDocstring } from '../utils/api';

// Dynamically import Monaco Editor (client-side only)
const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

export default function Editor({ file, onCodeChange, projectContext }) {
  const editorRef = useRef(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionResult, setExecutionResult] = useState(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    // Clear execution result when file changes
    setExecutionResult(null);
    setShowResult(false);
  }, [file?.id]);

  useEffect(() => {
    const handleApplyCode = (event) => {
      onCodeChange(event.detail.code);
    };

    window.addEventListener('applyCode', handleApplyCode);
    return () => window.removeEventListener('applyCode', handleApplyCode);
  }, [onCodeChange]);

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;

    // Configure Monaco Editor theme and settings
    monaco.editor.defineTheme('nova-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        { token: 'comment', foreground: '6A9955' },
        { token: 'keyword', foreground: '569CD6' },
        { token: 'string', foreground: 'CE9178' },
        { token: 'number', foreground: 'B5CEA8' },
        { token: 'function', foreground: 'DCDCAA' },
      ],
      colors: {
        'editor.background': '#1e1e1e',
        'editor.foreground': '#d4d4d4',
        'editor.lineHighlightBackground': '#2a2a2a',
        'editorCursor.foreground': '#007acc',
        'editor.selectionBackground': '#264f78',
      },
    });
    monaco.editor.setTheme('nova-dark');

    // Add keyboard shortcuts
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
      handleSave();
    });

    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      handleRunCode();
    });
  };

  const handleSave = () => {
    // Save is automatic via onCodeChange, just show feedback
    const notification = document.createElement('div');
    notification.textContent = '✓ Saved';
    notification.className =
      'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-50 animate-fade-in';
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
  };

  const handleRunCode = async () => {
    // Get current code from editor, not from file.content (which might be stale)
    const currentCode = editorRef.current?.getValue() || file?.content || '';
    
    if (!currentCode || currentCode.trim() === '') {
      setExecutionResult({
        success: false,
        error: 'No code to execute. Please write some Python code first.',
      });
      setShowResult(true);
      return;
    }

    setIsExecuting(true);
    setShowResult(true);
    setExecutionResult(null); // Clear previous result

    try {
      const result = await executeCode(currentCode);
      setExecutionResult(result);
    } catch (error) {
      setExecutionResult({
        success: false,
        error: error.message || 'Failed to execute code. Make sure the backend server is running on http://localhost:8000',
      });
    } finally {
      setIsExecuting(false);
    }
  };

  const handleGenerateDocstring = async () => {
    if (!file?.content || !editorRef.current) return;

    const editor = editorRef.current;
    const selection = editor.getSelection();
    const selectedText = editor.getModel().getValueInRange(selection);

    if (!selectedText) {
      alert('Please select a function or class to generate a docstring for.');
      return;
    }

    try {
      const docstring = await generateDocstring(selectedText);
      
      // Insert docstring at cursor position
      const position = editor.getPosition();
      const lineContent = editor.getModel().getLineContent(position.lineNumber);
      const indent = lineContent.match(/^\s*/)[0];
      
      const formattedDocstring = `${indent}"""\n${docstring.split('\n').map(line => indent + line).join('\n')}\n${indent}"""`;
      
      editor.executeEdits('', [
        {
          range: {
            startLineNumber: position.lineNumber,
            startColumn: 1,
            endLineNumber: position.lineNumber,
            endColumn: 1,
          },
          text: formattedDocstring + '\n',
        },
      ]);
    } catch (error) {
      alert('Error generating docstring: ' + error.message);
    }
  };

  if (!file) {
    return (
      <div className="flex-1 flex items-center justify-center bg-nova-darker text-gray-400">
        <div className="text-center">
          <FileText size={64} className="mx-auto mb-4 opacity-50" />
          <p className="text-lg">No file selected</p>
          <p className="text-sm mt-2">Create or select a file to start coding</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-nova-darker">
      {/* Editor Toolbar */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 backdrop-blur-xl border-b border-gray-700/50 px-3 sm:px-6 py-2 sm:py-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse flex-shrink-0"></div>
          <span className="text-xs sm:text-base font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 truncate">{file.name}</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
          <button
            onClick={handleGenerateDocstring}
            className="group px-2 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 hover:from-purple-600/40 hover:to-pink-600/40 border border-purple-500/30 rounded-lg text-sm flex items-center gap-1 sm:gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 hover:scale-105"
            title="Generate Docstring (Select code first)"
          >
            <FileText size={16} className="text-purple-400 group-hover:text-purple-300" />
            <span className="text-purple-300 font-medium hidden md:inline">Docstring</span>
          </button>

          <button
            onClick={handleSave}
            className="group px-2 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 hover:from-blue-600/40 hover:to-cyan-600/40 border border-blue-500/30 rounded-lg text-sm flex items-center gap-1 sm:gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 hover:scale-105"
            title="Save (Ctrl/Cmd+S)"
          >
            <Save size={16} className="text-blue-400 group-hover:text-blue-300" />
            <span className="text-blue-300 font-medium hidden sm:inline">Save</span>
          </button>

          <button
            onClick={handleRunCode}
            disabled={isExecuting}
            className="group px-3 sm:px-5 py-1.5 sm:py-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed rounded-lg text-sm flex items-center gap-1 sm:gap-2 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/50 hover:scale-105 disabled:scale-100 font-semibold"
            title="Run Code (Ctrl/Cmd+Enter)"
          >
            <Play size={16} className={`sm:w-[18px] sm:h-[18px] ${isExecuting ? 'animate-spin' : 'group-hover:scale-110 transition-transform'}`} />
            <span className="text-white text-xs sm:text-sm">{isExecuting ? 'Running...' : 'Run'}</span>
          </button>
        </div>
      </div>

      {/* Monaco Editor */}
      <div className={showResult ? "flex-shrink overflow-hidden" : "flex-1 overflow-hidden"} style={showResult ? {height: 'calc(100vh - 450px)', minHeight: '300px'} : {}}>
        <MonacoEditor
          height="100%"
          language="python"
          value={file.content}
          onChange={onCodeChange}
          onMount={handleEditorDidMount}
          options={{
            fontSize: 14,
            minimap: { enabled: true },
            lineNumbers: 'on',
            rulers: [80, 120],
            wordWrap: 'on',
            automaticLayout: true,
            scrollBeyondLastLine: false,
            tabSize: 4,
            insertSpaces: true,
            formatOnPaste: true,
            formatOnType: true,
            suggestOnTriggerCharacters: true,
            quickSuggestions: true,
            parameterHints: { enabled: true },
          }}
        />
      </div>

      {/* Execution Result Panel - Modern Design */}
      {showResult && (
          <div 
            className="relative border-t border-gray-700/50 bg-gradient-to-b from-gray-900 via-gray-900 to-black backdrop-blur-xl shadow-2xl animate-slideUp" 
            style={{minHeight: '200px', maxHeight: '400px', overflow: 'auto'}}
          >
            {/* Animated gradient border */}
            <div className="absolute top-0 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-pulse"></div>
            
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-3 sm:px-6 py-2 sm:py-4 bg-gradient-to-r from-gray-900/95 via-gray-800/95 to-gray-900/95 backdrop-blur-xl border-b border-gray-700/50">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="p-1.5 sm:p-2 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30">
                  <Play size={16} className="sm:w-[18px] sm:h-[18px] text-blue-400" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Execution Output</h3>
                  {isExecuting ? (
                    <span className="text-xs text-blue-400 flex items-center gap-1">
                      <span className="animate-spin">⟳</span> Running...
                    </span>
                  ) : executionResult?.success ? (
                    <span className="text-xs text-green-400 flex items-center gap-1">
                      <span>✓</span> Completed Successfully
                    </span>
                  ) : executionResult ? (
                    <span className="text-xs text-red-400 flex items-center gap-1">
                      <span>✗</span> Execution Failed
                    </span>
                  ) : null}
                </div>
              </div>
              <button
                onClick={() => {
                  console.log('Closing output panel');
                  setShowResult(false);
                }}
                className="group p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 transition-all duration-300 hover:scale-110"
                title="Close Output"
              >
                <span className="text-red-400 group-hover:text-red-300 text-lg">✕</span>
              </button>
            </div>
            
            {/* Content */}
            <div className="p-3 sm:p-6">
              {isExecuting ? (
                <div className="flex flex-col items-center justify-center py-8 sm:py-12 gap-3 sm:gap-4">
                  <div className="relative">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 w-12 h-12 sm:w-16 sm:h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" style={{animationDirection: 'reverse', animationDuration: '1.5s'}}></div>
                  </div>
                  <p className="text-sm sm:text-lg font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 animate-pulse">Executing your code...</p>
                </div>
              ) : executionResult ? (
                <div className="space-y-3 sm:space-y-4">
                  {executionResult.output && (
                    <div className="group">
                      <div className="flex items-center gap-2 mb-2 sm:mb-3">
                        <div className="w-1 h-4 sm:h-6 bg-gradient-to-b from-green-500 to-emerald-500 rounded-full"></div>
                        <h4 className="text-xs sm:text-sm font-bold text-green-400 uppercase tracking-wider">Output</h4>
                      </div>
                      <div className="relative">
                        <pre className="text-sm sm:text-base text-green-200 whitespace-pre-wrap font-mono bg-gradient-to-br from-green-950/50 to-emerald-950/50 border border-green-500/20 p-3 sm:p-5 rounded-xl shadow-lg group-hover:shadow-green-500/20 transition-all duration-300 overflow-x-auto">
                          {executionResult.output}
                        </pre>
                        <div className="absolute top-2 sm:top-3 right-2 sm:right-3 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-green-500/20 border border-green-500/30 rounded text-xs text-green-400 font-mono">stdout</div>
                      </div>
                    </div>
                  )}
                  {executionResult.error && (
                    <div className="group">
                      <div className="flex items-center gap-2 mb-2 sm:mb-3">
                        <div className="w-1 h-4 sm:h-6 bg-gradient-to-b from-red-500 to-rose-500 rounded-full"></div>
                        <h4 className="text-xs sm:text-sm font-bold text-red-400 uppercase tracking-wider">Error Details</h4>
                      </div>
                      <div className="relative">
                        <pre className="text-xs sm:text-sm text-red-200 whitespace-pre-wrap font-mono bg-gradient-to-br from-red-950/50 to-rose-950/50 border border-red-500/20 p-3 sm:p-5 rounded-xl shadow-lg group-hover:shadow-red-500/20 transition-all duration-300 overflow-x-auto">
                          {executionResult.error}
                        </pre>
                        <div className="absolute top-2 sm:top-3 right-2 sm:right-3 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-red-500/20 border border-red-500/30 rounded text-xs text-red-400 font-mono">stderr</div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 sm:py-12 gap-2 sm:gap-3 text-gray-500">
                  <div className="p-3 sm:p-4 rounded-full bg-gray-800/50 border border-gray-700/50">
                    <Play size={24} className="sm:w-8 sm:h-8 text-gray-600" />
                  </div>
                  <p className="text-sm sm:text-base">Ready to execute code</p>
                </div>
              )}
            </div>
          </div>
      )}
    </div>
  );
}
