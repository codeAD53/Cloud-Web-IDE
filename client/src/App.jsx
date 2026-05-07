import { useRef, useState } from 'react'
import {io} from 'socket.io-client'

import './App.css'
import { useEffect } from 'react';
import FileExplorer from './components/FileExplorer'

import CodeEditor from './components/CodeEditor'
import Terminal1 from './components/Terminal';

const SOCKET_URL = 'http://localhost:8000';
function App() {
  const socketRef = useRef(null);
  const [connected,setConnected] = useState(false);
  const [fileTree, setFileTree] = useState([]);
  const [currentFile, setCurrentFIle] = useState(null);
  const [fileContent, setFileContent] = useState('');
  //Iniitialize Socket.IO connection


  //Load file tree from backend

    const loadFileTree = (socketInstance = socketRef.current) => {
      if(!socketInstance) return;

      socketInstance.emit('fs:getTree',(response)=>{
        if(response.success){
          setFileTree(response.tree)
        }else{
          console.error('Error loading file tree:',response.error);
        }
      });
    };


    
  useEffect(()=>{
    const newSocket = io(SOCKET_URL);
    socketRef.current = newSocket;

    newSocket.on('connect',()=>{
      console.log("Connected to backend");
      setConnected(true);
      loadFileTree(newSocket);
    });

    newSocket.on('disconnect',()=>{
      console.log('Disconnected from backend');
      setConnected(false);
    });
      return ()=>{
        socketRef.current = null;
        newSocket.close();
      }
    },[]);

    
    //Open file in editor
    const handleFileOpen = (filePath)=>{
        const socket = socketRef.current;
        if(!socket) return;

        socket.emit('fs:readFile', filePath, (response)=>{
              if(response.success){
                setCurrentFIle(filePath);
                setFileContent(response.content);
              }else{
                console.error('Error reading file: ',response.error);
                alert('Error opening file: ' + response.error);
                
              }
        });
    };

    //Save file Content
    const handleFileSave = () => {
      const socket = socketRef.current;
      if(!socket || !currentFile) return;

      socket.emit("fs:writeFile", {filePath: currentFile, content: fileContent}, (response)=>{
        if(response.success){
          console.log('File saved successfully');
        }else{
          console.error('Error saving file:', response.error);
          alert('Error saving file: '+response.error);
        }
      });
    };


    //Create new file
    const handleCreateFile = (filePath)=>{
          const socket = socketRef.current;
          if(!socket) return;
          socket.emit('fs:createFile',filePath,(response)=>{
            if(response.success){
              console.log("✅File Created!",filePath)
              loadFileTree();
              setTimeout(()=>handleFileOpen(filePath),100)
            }else{
               console.error('❌ Error creating file:', response.error);
              alert('Error creating a file: '+response.error);
            }
          });
    };
    //Create new folder
    const handleCreateFolder = (folderPath) => {
      const socket = socketRef.current;
      if(!socket) return;
      
      socket.emit('fs:createFolder',folderPath,(response)=>{
        if (response.success) {
          console.log("✅ Folder Created!",folderPath);
          loadFileTree();
          
        } else {
          console.error('❌ Error creating folder:', response.error);
          alert('Error creating a folder: '+response.error);
        }
      });
    };
  
      //Delete file/folder
      const handleDelete = (itemPath) => {
      const socket = socketRef.current;
      if(!socket) return;
      
      if(!confirm(`Are you sure you want to delete: ${itemPath}`)){
        return;
      }
      socket.emit('fs:delete',itemPath,(response)=>{
        if (response.success) {
          loadFileTree();
          if(currentFile === itemPath){
            setCurrentFIle(null);
            setFileContent('');
          }
        } else {
          alert('Error deleting: '+response.error);
        }
      });
    };
  
  return (
    <div className="app">
      <header className="app-header">
        <div className="header-left">
          <h1>☁️Cloud IDE</h1>
        </div>
        <div className="header-right">
          <div className={`status-indicator ${connected ? 'connected':'disconnected'}`}>
            <span className="status dot"></span>
            {connected ? 'Connected' : 'Disconected'}
          </div>
        </div>
      </header>

      <div className="app-content">
        <div className="panel file-explorer-panel">
          <FileExplorer
            fileTree={fileTree}
            onFileOpen={handleFileOpen}
            onCreateFile={handleCreateFile}
            onCreateFolder={handleCreateFolder}
            onDelete={handleDelete}
            onRefresh={loadFileTree}
            currentFile={currentFile}
          />
        </div>
         {/* Editor - Center Panel */}
        <div className="panel editor-panel">
          <CodeEditor
            file={currentFile}
            content={fileContent}
            onChange={setFileContent}
            onSave={handleFileSave}
          />
        </div>
        {/* Terminal - Bottom Panel */}
        <div className="panel terminal-panel">
          <Terminal1 socket={socketRef.current} />
        </div>
      </div>
    </div>
  )
}

export default App
