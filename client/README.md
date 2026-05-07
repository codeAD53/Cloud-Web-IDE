# ☁️ Cloud IDE

A full-featured web-based IDE built with React, Node.js, Socket.IO, and Monaco Editor.

## 🚀 Features

- **📁 File Explorer**: Create, delete, and navigate files/folders
- **💻 Code Editor**: Monaco Editor (VS Code's editor) with syntax highlighting
- **🖥️ Integrated Terminal**: Full terminal access with xterm.js
- **🔄 Real-time Sync**: Socket.IO for instant updates
- **⌨️ Keyboard Shortcuts**: Ctrl+S to save files
- **🎨 VS Code Theme**: Dark theme matching VS Code

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🛠️ Setup Instructions

### 1️⃣ Backend Setup

Navigate to your backend directory and install dependencies:

```bash
cd backend
npm install
```

**Required packages:**
```bash
npm install express socket.io node-pty strip-ansi
```

**Start the backend server:**
```bash
node server.js
```

Server will run on `http://localhost:8000`

### 2️⃣ Frontend Setup

Navigate to the frontend directory and install dependencies:

```bash
cd cloud-ide-frontend
npm install
```

**Start the development server:**
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## 🎯 Usage

1. **Start Backend**: Run `node server.js` in your backend folder
2. **Start Frontend**: Run `npm run dev` in the frontend folder
3. **Open Browser**: Navigate to `http://localhost:3000`

### Creating Files & Folders

- Click the **+** icon in the file explorer to create a new file
- Click the **folder** icon to create a new folder
- Enter the path (e.g., `src/index.js` or `components/Header.jsx`)

### Editing Files

- Click any file in the explorer to open it
- Edit in the Monaco editor
- Press **Ctrl+S** (or Cmd+S on Mac) to save
- Or click the **Save** button

### Using the Terminal

- Type commands in the terminal at the bottom
- Full PowerShell/Bash support depending on your OS
- Run commands like `npm install`, `git status`, etc.

### Deleting Files/Folders

- Hover over any file/folder in the explorer
- Click the **trash** icon that appears
- Confirm deletion

## 🏗️ Project Structure

```
cloud-ide/
├── backend/
│   ├── server.js          # Express + Socket.IO server
│   ├── workspace/         # User workspace (created automatically)
│   └── package.json
│
└── cloud-ide-frontend/
    ├── src/
    │   ├── components/
    │   │   ├── FileExplorer.jsx
    │   │   ├── CodeEditor.jsx
    │   │   └── Terminal.jsx
    │   ├── App.jsx
    │   ├── App.css
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## 🔧 Tech Stack

### Backend
- **Express**: Web server
- **Socket.IO**: Real-time communication
- **node-pty**: Terminal emulation
- **fs/promises**: File system operations

### Frontend
- **React**: UI framework
- **Vite**: Build tool
- **Monaco Editor**: Code editor
- **xterm.js**: Terminal emulator
- **Socket.IO Client**: WebSocket client
- **Lucide React**: Icons

## ⌨️ Keyboard Shortcuts

- **Ctrl+S** / **Cmd+S**: Save current file
- **Esc**: Cancel new file/folder creation

## 🐛 Troubleshooting

### Backend won't start
- Make sure port 8000 is not in use
- Check that all dependencies are installed: `npm install`

### Frontend can't connect to backend
- Ensure backend is running on port 8000
- Check console for connection errors
- Verify Socket.IO URL in `App.jsx` matches your backend

### Terminal not working on Windows
- Make sure you're using PowerShell or CMD
- Check that `node-pty` is properly installed (may require build tools)

### Files not appearing
- Click the refresh button in the file explorer
- Check that the `workspace` folder exists in your backend directory

## 🎨 Customization

### Change Editor Theme
Edit `CodeEditor.jsx`:
```javascript
theme="vs-dark"  // Options: vs-dark, vs-light, hc-black
```

### Change Terminal Colors
Edit `Terminal.jsx` theme object

### Adjust Layout
Modify grid layout in `App.css`:
```css
.app-content {
  grid-template-columns: 250px 1fr;  /* Sidebar width */
  grid-template-rows: 1fr 300px;     /* Terminal height */
}
```

## 📝 Next Steps

- [ ] Add file search functionality
- [ ] Implement multiple file tabs
- [ ] Add syntax error highlighting
- [ ] Integrate Git commands
- [ ] Add collaborative editing
- [ ] Deploy to cloud platform

## 📄 License

MIT

## 👨‍💻 Author

Built as a learning project for building cloud-based development environments.

---

**Happy Coding! 🚀**