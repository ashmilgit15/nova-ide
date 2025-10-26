import { useState, useEffect } from 'react';
import Head from 'next/head';
import Editor from '../components/Editor';
import ChatPanel from '../components/ChatPanel';
import ProjectSidebar from '../components/ProjectSidebar';
import TopBar from '../components/TopBar';
import { loadProjects, saveProjects } from '../utils/storage';

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProject] = useState(null);
  const [currentFile, setCurrentFile] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Load projects from localStorage on mount
  useEffect(() => {
    const loadedProjects = loadProjects();
    if (loadedProjects.length > 0) {
      setProjects(loadedProjects);
      setCurrentProject(loadedProjects[0]);
      if (loadedProjects[0].files.length > 0) {
        setCurrentFile(loadedProjects[0].files[0]);
      }
    } else {
      // Create default project
      const defaultProject = {
        id: Date.now().toString(),
        name: 'My First Project',
        files: [
          {
            id: Date.now().toString(),
            name: 'welcome.py',
            content: `# 🚀 Welcome to Nova AI IDE! 🚀
# The most beautiful code editor with AI superpowers ✨

# Let's create something amazing!
print("=" * 50)
print("🎨 NOVA AI IDE - WHERE CODE MEETS CREATIVITY 🎨")
print("=" * 50)
print()

# 1. ASCII Art Banner
def print_banner():
    banner = """
    ███╗   ██╗ ██████╗ ██╗   ██╗ █████╗ 
    ████╗  ██║██╔═══██╗██║   ██║██╔══██╗
    ██╔██╗ ██║██║   ██║██║   ██║███████║
    ██║╚██╗██║██║   ██║╚██╗ ██╔╝██╔══██║
    ██║ ╚████║╚██████╔╝ ╚████╔╝ ██║  ██║
    ╚═╝  ╚═══╝ ╚═════╝   ╚═══╝  ╚═╝  ╚═╝
    """
    print(banner)
    print("    💬 Your AI-Powered Coding Assistant")
    print()

print_banner()

# 2. Fun Calculator
def calculate(a, b, operation):
    operations = {
        '+': a + b,
        '-': a - b,
        '*': a * b,
        '/': a / b if b != 0 else "Cannot divide by zero!"
    }
    return operations.get(operation, "Invalid operation")

print("🔢 Quick Math Demo:")
print(f"  10 + 5 = {calculate(10, 5, '+')}")
print(f"  10 * 3 = {calculate(10, 3, '*')}")
print()

# 3. Pattern Generator
def create_pattern(size):
    print(f"✨ Beautiful Pattern (size {size}):")
    for i in range(size):
        print("  " + "⭐ " * (i + 1))
    print()

create_pattern(5)

# 4. Fun Facts
facts = [
    "🌟 Nova supports Python with AI assistance!",
    "🎯 Click 'Run Code' to execute your programs",
    "💡 Use 'Chat with Nova' for coding help",
    "🚀 Save your work with Ctrl+S (Cmd+S on Mac)",
    "✨ Generate docstrings with AI assistance"
]

print("📚 Did You Know?")
for i, fact in enumerate(facts, 1):
    print(f"  {i}. {fact}")
print()

# 5. Success Message
print("=" * 50)
print("✅ Everything works perfectly!")
print("🎉 Start coding your next masterpiece!")
print("=" * 50)

# Try modifying this code and click Run! 🚀
`,
          },
        ],
      };
      setProjects([defaultProject]);
      setCurrentProject(defaultProject);
      setCurrentFile(defaultProject.files[0]);
      saveProjects([defaultProject]);
    }
  }, []);

  // Save projects whenever they change
  useEffect(() => {
    if (projects.length > 0) {
      saveProjects(projects);
    }
  }, [projects]);

  const handleFileChange = (fileId) => {
    const file = currentProject.files.find((f) => f.id === fileId);
    if (file) {
      setCurrentFile(file);
    }
  };

  const handleCodeChange = (newCode) => {
    if (currentFile && currentProject) {
      const updatedFiles = currentProject.files.map((file) =>
        file.id === currentFile.id ? { ...file, content: newCode } : file
      );
      const updatedProject = { ...currentProject, files: updatedFiles };
      const updatedProjects = projects.map((p) =>
        p.id === currentProject.id ? updatedProject : p
      );
      setProjects(updatedProjects);
      setCurrentProject(updatedProject);
      setCurrentFile({ ...currentFile, content: newCode });
    }
  };

  const handleCreateFile = (fileName) => {
    if (currentProject) {
      const newFile = {
        id: Date.now().toString(),
        name: fileName,
        content: `# ${fileName}\n`,
      };
      const updatedProject = {
        ...currentProject,
        files: [...currentProject.files, newFile],
      };
      const updatedProjects = projects.map((p) =>
        p.id === currentProject.id ? updatedProject : p
      );
      setProjects(updatedProjects);
      setCurrentProject(updatedProject);
      setCurrentFile(newFile);
    }
  };

  const handleDeleteFile = (fileId) => {
    if (currentProject) {
      const updatedFiles = currentProject.files.filter((f) => f.id !== fileId);
      const updatedProject = { ...currentProject, files: updatedFiles };
      const updatedProjects = projects.map((p) =>
        p.id === currentProject.id ? updatedProject : p
      );
      setProjects(updatedProjects);
      setCurrentProject(updatedProject);
      if (currentFile && currentFile.id === fileId) {
        setCurrentFile(updatedFiles[0] || null);
      }
    }
  };

  const handleRenameFile = (fileId, newName) => {
    if (currentProject) {
      const updatedFiles = currentProject.files.map((f) =>
        f.id === fileId ? { ...f, name: newName } : f
      );
      const updatedProject = { ...currentProject, files: updatedFiles };
      const updatedProjects = projects.map((p) =>
        p.id === currentProject.id ? updatedProject : p
      );
      setProjects(updatedProjects);
      setCurrentProject(updatedProject);
      if (currentFile && currentFile.id === fileId) {
        setCurrentFile({ ...currentFile, name: newName });
      }
    }
  };

  const handleCreateProject = (projectName) => {
    const newProject = {
      id: Date.now().toString(),
      name: projectName,
      files: [
        {
          id: Date.now().toString(),
          name: 'main.py',
          content: `# ${projectName}\n\nprint("Hello from ${projectName}!")`,
        },
      ],
    };
    const updatedProjects = [...projects, newProject];
    setProjects(updatedProjects);
    setCurrentProject(newProject);
    setCurrentFile(newProject.files[0]);
  };

  const handleDeleteProject = (projectId) => {
    const updatedProjects = projects.filter((p) => p.id !== projectId);
    setProjects(updatedProjects);
    if (currentProject && currentProject.id === projectId) {
      setCurrentProject(updatedProjects[0] || null);
      setCurrentFile(updatedProjects[0]?.files[0] || null);
    }
  };

  const handleSwitchProject = (projectId) => {
    const project = projects.find((p) => p.id === projectId);
    if (project) {
      setCurrentProject(project);
      setCurrentFile(project.files[0] || null);
    }
  };

  const getProjectContext = () => {
    if (!currentProject) return {};
    const context = {};
    currentProject.files.forEach((file) => {
      context[file.name] = file.content;
    });
    return context;
  };

  return (
    <>
      <Head>
        <title>Nova AI IDE - Intelligent Code Editor</title>
        <meta name="description" content="Beautiful AI-powered IDE with real-time code assistance, execution, and chat" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="flex flex-col h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        {/* Top Bar */}
        <TopBar
          currentProject={currentProject}
          currentFile={currentFile}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onToggleChat={() => setIsChatOpen(!isChatOpen)}
          projects={projects}
        />

        {/* Main Content */}
        <div className="flex flex-1 overflow-hidden relative z-10">
          {/* Project Sidebar */}
          {isSidebarOpen && (
            <ProjectSidebar
              projects={projects}
              currentProject={currentProject}
              currentFile={currentFile}
              onFileSelect={handleFileChange}
              onCreateFile={handleCreateFile}
              onDeleteFile={handleDeleteFile}
              onRenameFile={handleRenameFile}
              onCreateProject={handleCreateProject}
              onDeleteProject={handleDeleteProject}
              onSwitchProject={handleSwitchProject}
            />
          )}

          {/* Editor */}
          <div className="flex-1 flex flex-col overflow-auto">
            <Editor
              file={currentFile}
              onCodeChange={handleCodeChange}
              projectContext={getProjectContext()}
            />
          </div>

          {/* Chat Panel */}
          {isChatOpen && (
            <ChatPanel
              projectContext={getProjectContext()}
              currentFile={currentFile}
              onClose={() => setIsChatOpen(false)}
            />
          )}
        </div>
      </div>
    </>
  );
}
