import { useEffect, useRef } from 'react';
import { Terminal as XTerm } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';
import './Terminal.css';

export default function Terminal1({socket}) {
    const terminalRef= useRef(null);
   
    const fitAddonRef = useRef(null);
    
    
    useEffect(()=>{
        if(!terminalRef.current || !socket) return;

        //Initialize xterm.js
        const xterm = new XTerm({
            cursorBlink: true,
      fontSize: 14,
      fontFamily: 'Consolas, "Courier New", monospace',
      theme: {
        background: '#1e1e1e',
        foreground: '#cccccc',
        cursor: '#cccccc',
        black: '#000000',
        red: '#cd3131',
        green: '#0dbc79',
        yellow: '#e5e510',
        blue: '#2472c8',
        magenta: '#bc3fbc',
        cyan: '#11a8cd',
        white: '#e5e5e5',
        brightBlack: '#666666',
        brightRed: '#f14c4c',
        brightGreen: '#23d18b',
        brightYellow: '#f5f543',
        brightBlue: '#3b8eea',
        brightMagenta: '#d670d6',
        brightCyan: '#29b8db',
        brightWhite: '#ffffff',
      },
      scrollback: 1000,
      convertEol: true,
        });

        //Fit addon for responsive terminal
        const fitAddon = new FitAddon();
        xterm.loadAddon(fitAddon);
        
        //Open terminal
        xterm.open(terminalRef.current);
        fitAddon.fit();

        xterm.focus();

        //Store References
        xterm.current = xterm;
        fitAddonRef.current = fitAddon;

        //Handle terminal data from backend
        socket.on('terminal:data',(data)=>{
            xterm.write(data);
        })
        //Handle user input
        xterm.onData((data)=>{
            socket.emit('terminal:write',data);
        })

        //Handle resize
        const handleResize = () =>{
            fitAddon.fit();
        };

        window.addEventListener('resize',handleResize);

        //Welcome Message
        xterm.writeln('Welcome to Cloud IDE Terminal!');
        xterm.writeln('Type commands and press Enter\r\n');

        //CleanUp
        return () => {
            window.removeEventListener('resize',handleResize);
            socket.off('terminal:data');
            xterm.dispose();
        }
    },[socket])

    //Fit terminal when component mounts or updates
    useEffect(()=>{
        if(fitAddonRef.current){
            const timer = setTimeout(()=>{
                fitAddonRef.current.fit();
            },100);
            return () => clearTimeout(timer);
        }
    },[]);

    return(
        <div className="terinal-component">
            <div className="terminal-header">
                <h3>TERMINAL</h3>
                <div className="terminal-actions">
                    <button  title='Clear Terminal'>Clear</button>
                    <button  title='Click here if terminal is not responding'>Focus</button>
                </div>
            </div>
            <div className="terminal-content" ref={terminalRef} ></div>
        </div>
    )
}

