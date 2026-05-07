import http from 'http';
import express from 'express';
import { Server } from 'socket.io';
import pty from 'node-pty';
import process from 'node:process';
import fs from 'fs/promises'
import path from 'node:path';
import { fileURLToPath } from 'node:url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const shell = process.platform === 'win32' ? 'powershell.exe' : 'bash';

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: { origin: "*" }
});

//workspace directory for user projects
const WORKSPACE_DIR = path.join(__dirname,'workspace')

//create workspace of its doesn't exist
await fs.mkdir(WORKSPACE_DIR, {recursive: true});
app.use(express.static(path.join(__dirname, "public")));

io.on('connection', (socket) => {
    console.log("Socket connected", socket.id);

    //Terminal SetUp
    const ptyProcess = pty.spawn(shell, [], {
        name: 'xterm-color',
        cols: 80,
        rows: 30,
        cwd: WORKSPACE_DIR,      
        env: process.env  
    });

    ptyProcess.onData((data) => { 
        socket.emit("terminal:data", data);
    });

    socket.on("terminal:write", (data) => {
        ptyProcess.write(data);
    });

    //File System Operations

    //Get directory structure

    socket.on("fs:getTree", async(callback)=>{
        try {
            const tree = await getDirectoryTree(WORKSPACE_DIR);
            callback({success: true, tree});
        } catch (error) {
            callback({success: false, error: error.message});
        }
    });

    //READ file content
socket.on("fs:readFile",async(filePath, callback)=>{
    try {
        const fullPath = path.join(WORKSPACE_DIR, filePath);
        const content = await fs.readFile(fullPath, 'utf-8');
        callback({success:true, content})
    } catch (error) {
        callback({success:false , error:error.message})
    }
});

    //Write file Content
    socket.on("fs:writeFile", async ({filePath, content}, callback) => {
        try {
            const fullPath = path.join(WORKSPACE_DIR,filePath);
            await fs.writeFile(fullPath, content ,'utf-8');
            callback({success: true})
        } catch (error) {
            callback({success: false , error: error.message})
        }
    });

    //Create file
    socket.on("fs:createFile", async(filePath, callback)=>{
        try {
            const fullPath = path.join(WORKSPACE_DIR, filePath);
            await fs.writeFile(fullPath, '', 'utf-8');
            callback({success:true});
        } catch (error) {
            callback({success:false , error: error.message})
        }
    });


    //create-folder
    socket.on("fs:createFolder", async (folderPath, callback)=>{
        try {
            const fullPath = path.join(WORKSPACE_DIR, folderPath);
            await fs.mkdir(fullPath, {recursive: true});
            callback({success: true});
        } catch (error) {
            callback({success: false , error: error.message})
        }
    });

    //delete file/folder

    socket.on("fs:delete", async(itemPath, callback)=>{
        try {
            const fullPath = path.join(WORKSPACE_DIR, itemPath);
            const stats = await fs.stat(fullPath);
            if(stats.isDirectory()){
                await fs.rm(fullPath, {recursive: true});
            }else{
                await fs.unlink(fullPath);
            }
            callback({success: true})
        } catch (error) {
            callback({success: false , error: error.message})
        }
    })
    socket.on("disconnect", () => {
        ptyProcess.kill();
        console.log("Socket disconnected",socket.id);
    });
});

    //Helper function to get directory tree

async function getDirectoryTree(dirPath,basePath='') {
    const items = await fs.readdir(dirPath);
    const tree = [];

    for(const item of items){
        const fullPath = path.join(dirPath,item);
        const relativePath = path.join(basePath,item);
        const stats = await fs.stat(fullPath);

        if(stats.isDirectory()){
            tree.push({
                name: item,
                type: 'folder',
                path: relativePath,
                children: await getDirectoryTree(fullPath,relativePath)
            });
        }else{
            tree.push({
                name: item,
                type: 'file',
                path: relativePath
            });
        }
    }
    return tree;
    
}
const port = 8000;
app.get('/', (req, res) => {
    res.send("Cloud IDE Backend Running");
});
server.listen(port, () => {
    console.log(`Cloud IDE Server running on http://localhost:${port}`);
});
