import { useState } from 'react';
import {
  File,
  Plus,
  Trash2,
  Edit2,
  Folder,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';

export default function ProjectSidebar({
  projects,
  currentProject,
  currentFile,
  onFileSelect,
  onCreateFile,
  onDeleteFile,
  onRenameFile,
  onCreateProject,
  onDeleteProject,
  onSwitchProject,
}) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [showNewFileInput, setShowNewFileInput] = useState(false);
  const [showNewProjectInput, setShowNewProjectInput] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [newProjectName, setNewProjectName] = useState('');
  const [editingFileId, setEditingFileId] = useState(null);
  const [editingFileName, setEditingFileName] = useState('');

  const handleCreateFile = () => {
    if (newFileName.trim()) {
      const fileName = newFileName.endsWith('.py') ? newFileName : `${newFileName}.py`;
      onCreateFile(fileName);
      setNewFileName('');
      setShowNewFileInput(false);
    }
  };

  const handleCreateProject = () => {
    if (newProjectName.trim()) {
      onCreateProject(newProjectName);
      setNewProjectName('');
      setShowNewProjectInput(false);
    }
  };

  const handleRenameFile = (fileId) => {
    if (editingFileName.trim()) {
      const fileName = editingFileName.endsWith('.py')
        ? editingFileName
        : `${editingFileName}.py`;
      onRenameFile(fileId, fileName);
      setEditingFileId(null);
      setEditingFileName('');
    }
  };

  const startRenaming = (file) => {
    setEditingFileId(file.id);
    setEditingFileName(file.name.replace('.py', ''));
  };

  return (
    <div className="w-64 bg-nova-dark border-r border-nova-light flex flex-col animate-slide-in">
      {/* Projects Header */}
      <div className="p-3 border-b border-nova-light">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold text-sm text-gray-300">PROJECTS</h2>
          <button
            onClick={() => setShowNewProjectInput(true)}
            className="p-1 hover:bg-nova-light rounded transition-colors"
            title="New Project"
          >
            <Plus size={16} />
          </button>
        </div>

        {showNewProjectInput && (
          <div className="flex gap-1 mt-2">
            <input
              type="text"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleCreateProject()}
              placeholder="Project name..."
              className="flex-1 px-2 py-1 bg-nova-darker border border-nova-light rounded text-sm outline-none focus:border-nova-accent"
              autoFocus
            />
            <button
              onClick={handleCreateProject}
              className="px-2 py-1 bg-nova-accent hover:bg-blue-600 rounded text-sm transition-colors"
            >
              ✓
            </button>
            <button
              onClick={() => {
                setShowNewProjectInput(false);
                setNewProjectName('');
              }}
              className="px-2 py-1 bg-nova-light hover:bg-gray-600 rounded text-sm transition-colors"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* Project List */}
      <div className="flex-1 overflow-y-auto">
        {projects.map((project) => (
          <div key={project.id} className="border-b border-nova-light">
            {/* Project Header */}
            <div
              className={`flex items-center justify-between p-3 cursor-pointer hover:bg-nova-light transition-colors ${
                currentProject?.id === project.id ? 'bg-nova-light' : ''
              }`}
              onClick={() => {
                onSwitchProject(project.id);
                setIsExpanded(true);
              }}
            >
              <div className="flex items-center gap-2 flex-1">
                <button onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}>
                  {isExpanded && currentProject?.id === project.id ? (
                    <ChevronDown size={16} />
                  ) : (
                    <ChevronRight size={16} />
                  )}
                </button>
                <Folder size={16} className="text-nova-purple" />
                <span className="text-sm font-medium truncate">{project.name}</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm(`Delete project "${project.name}"?`)) {
                    onDeleteProject(project.id);
                  }
                }}
                className="p-1 hover:bg-nova-darker rounded transition-colors"
                title="Delete Project"
              >
                <Trash2 size={14} className="text-red-400" />
              </button>
            </div>

            {/* File List */}
            {isExpanded && currentProject?.id === project.id && (
              <div className="bg-nova-darker">
                <div className="p-2 flex items-center justify-between border-b border-nova-light">
                  <span className="text-xs text-gray-400 uppercase">Files</span>
                  <button
                    onClick={() => setShowNewFileInput(true)}
                    className="p-1 hover:bg-nova-light rounded transition-colors"
                    title="New File"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                {showNewFileInput && (
                  <div className="p-2 flex gap-1">
                    <input
                      type="text"
                      value={newFileName}
                      onChange={(e) => setNewFileName(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleCreateFile()}
                      placeholder="filename.py"
                      className="flex-1 px-2 py-1 bg-nova-dark border border-nova-light rounded text-sm outline-none focus:border-nova-accent"
                      autoFocus
                    />
                    <button
                      onClick={handleCreateFile}
                      className="px-2 py-1 bg-nova-accent hover:bg-blue-600 rounded text-xs transition-colors"
                    >
                      ✓
                    </button>
                    <button
                      onClick={() => {
                        setShowNewFileInput(false);
                        setNewFileName('');
                      }}
                      className="px-2 py-1 bg-nova-light hover:bg-gray-600 rounded text-xs transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                )}

                {project.files.map((file) => (
                  <div
                    key={file.id}
                    className={`flex items-center justify-between px-4 py-2 hover:bg-nova-light cursor-pointer transition-colors ${
                      currentFile?.id === file.id ? 'bg-nova-light border-l-2 border-nova-accent' : ''
                    }`}
                    onClick={() => onFileSelect(file.id)}
                  >
                    {editingFileId === file.id ? (
                      <div className="flex gap-1 flex-1">
                        <input
                          type="text"
                          value={editingFileName}
                          onChange={(e) => setEditingFileName(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleRenameFile(file.id)}
                          className="flex-1 px-2 py-1 bg-nova-dark border border-nova-light rounded text-xs outline-none focus:border-nova-accent"
                          autoFocus
                          onClick={(e) => e.stopPropagation()}
                        />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRenameFile(file.id);
                          }}
                          className="px-2 py-1 bg-nova-accent hover:bg-blue-600 rounded text-xs transition-colors"
                        >
                          ✓
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingFileId(null);
                            setEditingFileName('');
                          }}
                          className="px-2 py-1 bg-nova-light hover:bg-gray-600 rounded text-xs transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <File size={14} className="text-nova-green flex-shrink-0" />
                          <span className="text-sm truncate">{file.name}</span>
                        </div>
                        <div className="flex gap-1">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              startRenaming(file);
                            }}
                            className="p-1 hover:bg-nova-dark rounded transition-colors"
                            title="Rename"
                          >
                            <Edit2 size={12} className="text-gray-400" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (confirm(`Delete "${file.name}"?`)) {
                                onDeleteFile(file.id);
                              }
                            }}
                            className="p-1 hover:bg-nova-dark rounded transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={12} className="text-red-400" />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
