import { useState } from 'react';
import { ChevronRight, ChevronDown, File, Folder, FolderOpen, Plus, FolderPlus, Trash2, RefreshCw } from 'lucide-react';
import './FileExplorer.css';

function FileExplorer({ fileTree, onFileOpen, onCreateFile, onCreateFolder, onDelete, onRefresh, currentFile }) {
  const [expandedFolders, setExpandedFolders] = useState(new Set());
  const [showNewFileInput, setShowNewFileInput] = useState(false);
  const [showNewFolderInput, setShowNewFolderInput] = useState(false);
  const [newItemName, setNewItemName] = useState('');

  const toggleFolder = (path) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    setExpandedFolders(newExpanded);
  };

  const handleCreateFile = () => {
    if (newItemName.trim()) {
      onCreateFile(newItemName.trim());
      setNewItemName('');
      setShowNewFileInput(false);
    }
  };

  const handleCreateFolder = () => {
    if (newItemName.trim()) {
      onCreateFolder(newItemName.trim());
      setNewItemName('');
      setShowNewFolderInput(false);
    }
  };

  const handleKeyPress = (e, callback) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      callback();
    } else if (e.key === 'Escape') {
      setShowNewFileInput(false);
      setShowNewFolderInput(false);
      setNewItemName('');
    }
  };

  
  const renderTree = (items, level = 0) => {
    return items.map((item, index) => {
      const isExpanded = expandedFolders.has(item.path);
      const isSelected = currentFile === item.path;

      if (item.type === 'folder') {
        return (
          <div key={item.path || index} className="tree-item">
            <div
              className={`tree-item-content folder ${isExpanded ? 'expanded' : ''}`}
              style={{ paddingLeft: `${level * 16 + 8}px` }}
              onClick={() => toggleFolder(item.path)}
            >
              {isExpanded ? (
                <ChevronDown size={16} className="chevron" />
              ) : (
                <ChevronRight size={16} className="chevron" />
              )}
              {isExpanded ? (
                <FolderOpen size={16} className="icon folder-icon" />
              ) : (
                <Folder size={16} className="icon folder-icon" />
              )}
              <span className="item-name">{item.name}</span>
              <button
                className="delete-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(item.path);
                }}
                title="Delete folder"
              >
                <Trash2 size={14} />
              </button>
            </div>
            {isExpanded && item.children && (
              <div className="tree-children">
                {renderTree(item.children, level + 1)}
              </div>
            )}
          </div>
        );
      } else {
        return (
          <div
            key={item.path || index}
            className={`tree-item-content file ${isSelected ? 'selected' : ''}`}
            style={{ paddingLeft: `${level * 16 + 24}px` }}
            onClick={() => onFileOpen(item.path)}
          >
            <File size={16} className="icon file-icon" />
            <span className="item-name">{item.name}</span>
            <button
              className="delete-btn"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(item.path);
              }}
              title="Delete file"
            >
              <Trash2 size={14} />
            </button>
          </div>
        );
      }
    });
  };

  return (
    <div className="file-explorer">
      <div className="explorer-header">
        <h3>EXPLORER</h3>
        <div className="explorer-actions">
          <button onClick={() => setShowNewFileInput(true)} title="New File">
            <Plus size={16} />
          </button>
          <button onClick={() => setShowNewFolderInput(true)} title="New Folder">
            <FolderPlus size={16} />
          </button>
          <button onClick={onRefresh} title="Refresh">
            <RefreshCw size={16} />
          </button>
        </div>
      </div>

      <div className="explorer-content">
        {showNewFileInput && (
          <div className="new-item-input">
            <File size={16} className="icon file-icon" />
            <input
              type="text"
              placeholder="filename.txt"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              onKeyDown={(e) => handleKeyPress(e, handleCreateFile)}
              onBlur={handleCreateFile}
              autoFocus
            />
          </div>
        )}

        {showNewFolderInput && (
          <div className="new-item-input">
            <Folder size={16} className="icon folder-icon" />
            <input
              type="text"
              placeholder="folder name"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              onKeyDown={(e) => handleKeyPress(e, handleCreateFolder)}
              onBlur={handleCreateFolder}
              autoFocus
            />
          </div>
        )}

        <div className="tree-view">
          {fileTree.length > 0 ? renderTree(fileTree) : (
            <div className="empty-state">
              <p>No files yet</p>
              <p className="hint">Create a new file to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FileExplorer;