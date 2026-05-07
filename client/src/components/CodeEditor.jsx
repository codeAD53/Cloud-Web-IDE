import { useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { Save, FileCode } from 'lucide-react';
import './CodeEditor.css';

function CodeEditor({ file, content, onChange, onSave }) {
  const editorRef = useRef(null);

  // Determine language from file extension
  const getLanguage = (filename) => {
    if (!filename) return 'plaintext';
    
    const ext = filename.split('.').pop().toLowerCase();
    const languageMap = {
      js: 'javascript',
      jsx: 'javascript',
      ts: 'typescript',
      tsx: 'typescript',
      json: 'json',
      html: 'html',
      css: 'css',
      scss: 'scss',
      py: 'python',
      java: 'java',
      cpp: 'cpp',
      c: 'c',
      md: 'markdown',
      xml: 'xml',
      sql: 'sql',
      sh: 'shell',
      yaml: 'yaml',
      yml: 'yaml',
    };
    
    return languageMap[ext] || 'plaintext';
  };

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl+S or Cmd+S to save
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        if (file) {
          onSave();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [file, onSave]);

  const handleEditorDidMount = (editor) => {
    editorRef.current = editor;
  };

  return (
    <div className="code-editor">
      <div className="editor-header">
        <div className="editor-file-info">
          {file ? (
            <>
              <FileCode size={16} />
              <span className="file-path">{file}</span>
            </>
          ) : (
            <span className="no-file">No file open</span>
          )}
        </div>
        {file && (
          <button className="save-btn" onClick={onSave} title="Save (Ctrl+S)">
            <Save size={16} />
            Save
          </button>
        )}
      </div>

      <div className="editor-container">
        {file ? (
          <Editor
            height="100%"
            language={getLanguage(file)}
            value={content}
            onChange={onChange}
            onMount={handleEditorDidMount}
            theme="vs-dark"
            options={{
              fontSize: 14,
              minimap: { enabled: true },
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 2,
              wordWrap: 'on',
              lineNumbers: 'on',
              renderWhitespace: 'selection',
              bracketPairColorization: {
                enabled: true,
              },
            }}
          />
        ) : (
          <div className="editor-welcome">
            <FileCode size={64} className="welcome-icon" />
            <h2>Welcome to Cloud IDE</h2>
            <p>Open a file from the explorer to start editing</p>
            <div className="welcome-shortcuts">
              <div className="shortcut">
                <kbd>Ctrl+S</kbd> Save file
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CodeEditor;