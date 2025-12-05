import { Terminal } from "@xterm/xterm"
import { FitAddon } from "@xterm/addon-fit"
import { io, Socket } from "socket.io-client"
import "@xterm/xterm/css/xterm.css"
import { useRef, useEffect, forwardRef, useImperativeHandle } from "react"

// Prefer env-based URL so we can change backend host/port per environment
const BACKEND_URL =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:8889"

export interface TerminalPaneHandle {
  disconnect: () => void;
}

interface TerminalPaneProps {
  socket?: Socket | null;
}

export const TerminalPane = forwardRef<TerminalPaneHandle, TerminalPaneProps>(
  ({ socket: providedSocket }, ref) => {
  const termRef = useRef<HTMLDivElement | null>(null)
  const terminalRef = useRef<Terminal | null>(null)
  const fitAddonRef = useRef<FitAddon | null>(null)
    const socketRef = useRef<Socket | null>(null)

  // Expose disconnect method to parent component
  useImperativeHandle(ref, () => ({
    disconnect: () => {
        if (socketRef.current) {
          socketRef.current.disconnect()
          console.log("Socket disconnected")
      }
      if (terminalRef.current) {
          terminalRef.current.writeln(
            "\r\n\x1b[31m[Lab Stopped - Connection Closed]\x1b[0m"
          )
      }
      },
    }))

  // Initialize terminal
  useEffect(() => {
    if (!termRef.current) return

      // Either use socket passed from parent (lab page) or create our own
      if (providedSocket) {
        socketRef.current = providedSocket
      } else if (!socketRef.current) {
        socketRef.current = io(BACKEND_URL, {
          transports: ["websocket"],
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
        })

        socketRef.current.on("connect", () => {
          console.log("Socket connected:", socketRef.current?.id)
        })

        socketRef.current.on("connect_error", (error) => {
          console.error("Socket connection error:", error)
        })

        socketRef.current.on("disconnect", (reason) => {
          console.log("Socket disconnected:", reason)
        })
    }

    const term = new Terminal({
      cursorBlink: true,
      fontSize: 14,
      theme: { 
          background: "#1e1e1e",
          foreground: "#d4d4d4",
      },
    })

    const fitAddon = new FitAddon()
    term.loadAddon(fitAddon)
    
    term.open(termRef.current)
    
    terminalRef.current = term
    fitAddonRef.current = fitAddon
    
    fitAddon.fit()

      const activeSocket = socketRef.current

    // Socket.io event listeners with null checks
    const handleTerminalData = (data: string) => {
      term.write(data)
      }

      activeSocket?.on("terminal:data", handleTerminalData)

      // Handle terminal input
    term.onData((data) => {
        if (activeSocket && activeSocket.connected) {
          activeSocket.emit("terminal:write", data)
      }
      })

      // Handle terminal resize
    term.onResize(({ cols, rows }) => {
        if (activeSocket && activeSocket.connected) {
          activeSocket.emit("terminal:resize", { cols, rows })
      }
      })

    // Use ResizeObserver for dynamic container resizing
    const resizeObserver = new ResizeObserver(() => {
      try {
          fitAddon.fit()
      } catch (err) {
          console.error("Fit error:", err)
      }
      })

    if (termRef.current) {
        resizeObserver.observe(termRef.current)
    }

    // Cleanup
    return () => {
        resizeObserver.disconnect()
        term.dispose()
        activeSocket?.off("terminal:data", handleTerminalData)
      }
    }, [providedSocket])

  return (
    <div 
      ref={termRef} 
      className="h-full w-full"
      style={{ minHeight: 0 }}
    />
    )
  }
)

TerminalPane.displayName = "TerminalPane";
