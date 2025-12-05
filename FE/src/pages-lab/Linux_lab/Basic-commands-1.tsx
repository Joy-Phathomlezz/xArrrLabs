import { useEffect, useRef, useState } from "react"
import { useSidebar } from "../../contexts/useSidebar"
import { ChevronLeft, ChevronRight, Clock, Square } from "lucide-react"
import { TerminalPane } from "../../components/TerminalPane"
import type { TerminalPaneHandle } from "../../components/TerminalPane"
import { useNavigate } from "react-router-dom"
import { io, Socket } from "socket.io-client"

interface Question {
  id: number
  title: string
  description: string
  hint: string
}

// Shared env-based backend URL, aligned with TerminalPane
const BACKEND_URL =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:8889"

function BasicCommands1() {
  const { isExpanded } = useSidebar()
  const navigate = useNavigate()

  const containerRef = useRef<HTMLDivElement | null>(null)
  const gutterRef = useRef<HTMLDivElement | null>(null)
  const terminalPaneRef = useRef<TerminalPaneHandle | null>(null)
  const socketRef = useRef<Socket | null>(null)

  const [socketInstance, setSocketInstance] = useState<Socket | null>(null)
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [completedQuestions, setCompletedQuestions] = useState<number[]>([])
  const [verificationMessage, setVerificationMessage] = useState("")
  const [verificationStatus, setVerificationStatus] = useState<
    "success" | "error" | null
  >(null)
  const [isVerifying, setIsVerifying] = useState(false)
  const [leftPanelWidth, setLeftPanelWidth] = useState(33)
  const [isDragging, setIsDragging] = useState(false)
  const [isDarkTheme, setIsDarkTheme] = useState(true)
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [sessionExpiry, setSessionExpiry] = useState<number | null>(null)
  const [labStarted, setLabStarted] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const currentQuestion = questions[currentQuestionIndex]

  // Socket + lab lifecycle (prototype logic)
  useEffect(() => {
    const socket = io(BACKEND_URL, {
      transports: ["websocket"],
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    })

    socketRef.current = socket
    setTimeout(() => setSocketInstance(socket), 0)

    socket.on("connect", () => {
      console.log("Connected to server, socket ID:", socket.id)
      const userId = `user_${Math.random().toString(36).substr(2, 9)}`

      socket.emit("start:lab", {
        userId,
        labName: "basic-commands-1",
      })
    })

    socket.on("lab:started", (data: { sessionExpiry: number }) => {
      console.log("Lab started:", data)
      setLabStarted(true)
      if (data.sessionExpiry) {
        setSessionExpiry(data.sessionExpiry)
        const remainingSeconds = Math.max(
          0,
          Math.floor((data.sessionExpiry - Date.now()) / 1000)
        )
        setTimeRemaining(remainingSeconds)
      }
      setIsLoading(false)
    })

    socket.on("lab:error", (data) => {
      console.error("Lab error:", data)
      setIsLoading(false)
      alert("Failed to start lab environment: " + data.message)
    })

    socket.on("lab:expired", (data: { reason: string; labName: string }) => {
      console.log("Lab expired:", data)
      // Best-effort cleanup of local state + terminal; then route to thank-you
      if (terminalPaneRef.current) {
        terminalPaneRef.current.disconnect()
      }
      alert("Your lab session has expired.")
      navigate("/thank-you")
    })

    return () => {
      socket.disconnect()
      setSocketInstance(null)
    }
  }, [])

  // Detect theme
  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)")
      .matches
    setTimeout(() => setIsDarkTheme(prefersDark), 0)
  }, [])

  // Timer effect
  useEffect(() => {
    if (!sessionExpiry) return

    const interval = setInterval(() => {
      const remaining = Math.max(
        0,
        Math.floor((sessionExpiry - Date.now()) / 1000)
      )
      setTimeRemaining(remaining)
      if (remaining <= 0) {
        clearInterval(interval)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [sessionExpiry])

  // Load questions from backend
  useEffect(() => {
    const controller = new AbortController()

    async function loadQuestions() {
      try {
        const resp = await fetch(
          `${BACKEND_URL}/labs/basic-commands-1/questions`,
          { signal: controller.signal }
        )
        if (!resp.ok) {
          throw new Error(`Failed to load questions: ${resp.status}`)
        }
        const data = await resp.json()
        setQuestions(data.questions || [])
      } catch (err) {
        // if (err.name === "AbortError") return
        console.error("Error loading questions:", err)
      }
    }

    loadQuestions()

    return () => controller.abort()
  }, [])

  // Handle gutter dragging
  useEffect(() => {
    const handleMouseDown = () => setIsDragging(true)
    const handleMouseUp = () => setIsDragging(false)

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !containerRef.current) return

      const containerRect = containerRef.current.getBoundingClientRect()
      const newWidth =
        ((e.clientX - containerRect.left) / containerRect.width) * 100

      if (newWidth > 20 && newWidth < 80) {
        setLeftPanelWidth(newWidth)
      }
    }

    const gutter = gutterRef.current
    if (gutter) {
      gutter.addEventListener("mousedown", handleMouseDown)
    }

    document.addEventListener("mouseup", handleMouseUp)
    document.addEventListener("mousemove", handleMouseMove)

    return () => {
      if (gutter) {
        gutter.removeEventListener("mousedown", handleMouseDown)
      }
      document.removeEventListener("mouseup", handleMouseUp)
      document.removeEventListener("mousemove", handleMouseMove)
    }
  }, [isDragging])

  const handleVerify = () => {
    if (!questions.length) return
    if (!socketRef.current || isVerifying) {
      console.log("Cannot verify - socket missing or already verifying")
      return
    }

    console.log(`Verifying question ${currentQuestion.id}`)
    setIsVerifying(true)
    setVerificationMessage("")
    setVerificationStatus(null)

    socketRef.current.emit(
      "verify:question",
      { questionId: currentQuestion.id },
      (response: { success: boolean; message: string }) => {
        console.log("Verification response:", response)
        setIsVerifying(false)

        if (response.success) {
          setVerificationMessage(response.message)
          setVerificationStatus("success")

          if (!completedQuestions.includes(currentQuestion.id)) {
            setCompletedQuestions([
              ...completedQuestions,
              currentQuestion.id,
            ])
          }

          setTimeout(() => {
            if (currentQuestionIndex < questions.length - 1) {
              handleNext()
            } else {
              console.log("All questions completed!")
            }
          }, 2000)
        } else {
          setVerificationMessage(response.message)
          setVerificationStatus("error")
        }
      }
    )
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setVerificationMessage("")
      setVerificationStatus(null)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
      setVerificationMessage("")
      setVerificationStatus(null)
    }
  }

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`
  }

  const handleStopLab = () => {
    if (socketRef.current) {
      socketRef.current.emit("stop:lab")
    }

    if (terminalPaneRef.current) {
      terminalPaneRef.current.disconnect()
    }

    navigate("/thank-you")
  }

  const isTimeWarning = timeRemaining < 300
  const isQuestionCompleted =
    !!currentQuestion && completedQuestions.includes(currentQuestion.id)

  const bgColor = isDarkTheme ? "bg-stone-950" : "bg-emerald-50"
  const textColor = isDarkTheme ? "text-stone-100" : "text-emerald-900"
  const borderColor = isDarkTheme ? "border-stone-800" : "border-emerald-200"
  const cardBg = isDarkTheme ? "bg-stone-900" : "bg-white"
  const secondaryBg = isDarkTheme ? "bg-stone-800" : "bg-emerald-100"
  const buttonColor = isDarkTheme
    ? "bg-stone-700 hover:bg-stone-600 text-stone-100"
    : "bg-emerald-300 hover:bg-emerald-400 text-emerald-900"
  const gutterColor = isDarkTheme
    ? "from-stone-700 to-stone-800"
    : "from-emerald-300 to-emerald-400"
  const gutterHoverColor = isDarkTheme
    ? "hover:from-stone-600 hover:to-stone-700"
    : "hover:from-emerald-400 hover:to-emerald-500"

  if (isLoading || !questions.length) {
    return (
      <div className={`fixed inset-0 flex items-center justify-center ${bgColor}`}>
        <div className={`text-center ${textColor}`}>
          <div className="text-xl mb-4"> Starting lab environment...</div>
          <div className="text-sm">Creating your isolated container</div>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={`fixed top-14 right-0 bottom-0 transition-all duration-300 ${
        isExpanded ? "left-64" : "left-0"
      } flex font-cli ${bgColor}`}
    >
      {/* Left Panel - Questions */}
      <div
        style={{ width: `${leftPanelWidth}%` }}
        className={`flex flex-col m-3 rounded-2xl overflow-hidden shadow-lg ${cardBg} ${borderColor} border`}
      >
        {/* Question Header */}
        <div className={`${secondaryBg} ${borderColor} border-b p-3`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
                className={`p-1.5 rounded-lg transition-all ${
                  currentQuestionIndex === 0
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : buttonColor
                }`}
              >
                <ChevronLeft size={16} />
              </button>

              <div>
                <h2 className={`text-sm font-bold ${textColor}`}>
                  Q{currentQuestionIndex + 1}/{questions.length}
                </h2>
              </div>

              <button
                onClick={handleNext}
                disabled={
                  !questions.length ||
                  currentQuestionIndex === questions.length - 1
                }
                className={`p-1.5 rounded-lg transition-all ${
                  currentQuestionIndex === questions.length - 1
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : buttonColor
                }`}
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Timer */}
            <div
              className={`flex items-center gap-1.5 px-2 py-1 rounded-lg ${
                isDarkTheme ? "bg-stone-700" : "bg-emerald-200"
              }`}
            >
              <Clock size={14} className={textColor} />
              <span
                className={`text-xs font-mono ${
                  isTimeWarning ? "text-red-500 font-bold" : textColor
                }`}
              >
                {formatTime(timeRemaining)}
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div
            className={`w-full ${
              isDarkTheme ? "bg-stone-700" : "bg-emerald-200"
            } rounded-full h-0.5`}
          >
            <div
              className="bg-green-500 h-0.5 rounded-full transition-all duration-300"
              style={{
                width: `${
                  questions.length
                    ? (completedQuestions.length / questions.length) * 100
                    : 0
                }%`,
              }}
            />
          </div>
        </div>

        {/* Question Content */}
        <div className={`flex-1 overflow-y-auto p-3 ${bgColor}`}>
          <h3 className={`text-xs font-semibold ${textColor} mb-2`}>
            {currentQuestion.title}
          </h3>
          <p
            className={`${
              isDarkTheme ? "text-stone-300" : "text-emerald-800"
            } leading-relaxed mb-4 text-xs`}
          >
            {currentQuestion.description}
          </p>

          {/* Verification Message */}
          {verificationMessage && (
            <div
              className={`p-2 rounded-lg mb-3 text-xs font-medium ${
                verificationStatus === "success"
                  ? isDarkTheme
                    ? "bg-green-900 text-green-100 border border-green-700"
                    : "bg-green-100 text-green-800 border border-green-300"
                  : isDarkTheme
                  ? "bg-red-900 text-red-100 border border-red-700"
                  : "bg-red-100 text-red-800 border border-red-300"
              }`}
            >
              {verificationMessage}
            </div>
          )}

          {/* Tips Section */}
          <div
            className={`${
              isDarkTheme
                ? "bg-stone-800 border-stone-700"
                : "bg-emerald-100 border-emerald-300"
            } border-l-4 ${
              isDarkTheme ? "border-stone-600" : "border-emerald-500"
            } p-2 rounded text-xs`}
          >
            <p
              className={`font-semibold ${
                isDarkTheme ? "text-stone-200" : "text-emerald-900"
              } mb-1`}
            >
              💡 Hint:
            </p>
            <p
              className={`${
                isDarkTheme ? "text-stone-300" : "text-emerald-800"
              }`}
            >
              {currentQuestion.hint}
            </p>
          </div>

          {/* Progress Indicator */}
          <div
            className={`mt-4 p-2 rounded-lg text-xs ${
              isDarkTheme ? "bg-stone-800" : "bg-emerald-100"
            }`}
          >
            <p
              className={
                isDarkTheme ? "text-stone-300" : "text-emerald-800"
              }
            >
              Completed: {completedQuestions.length}/{questions.length} questions
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div
          className={`${secondaryBg} ${borderColor} border-t p-3 flex justify-end`}
        >
          <button
            onClick={handleVerify}
            disabled={isQuestionCompleted || isVerifying}
            className={`py-1.5 px-4 rounded-lg font-medium transition-all text-xs ${
              isQuestionCompleted || isVerifying
                ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg"
            }`}
          >
            {isVerifying
              ? "⏳ Verifying..."
              : isQuestionCompleted
              ? "✓ Verified"
              : "Verify Answer"}
          </button>
        </div>
      </div>

      {/* Resizable Gutter */}
      <div
        ref={gutterRef}
        className={`w-3 bg-gradient-to-r ${gutterColor} ${gutterHoverColor} cursor-col-resize flex items-center justify-center transition-all duration-200`}
      >
        <div className="flex gap-0.5">
          <div
            className={`w-0.5 h-5 ${
              isDarkTheme ? "bg-stone-500" : "bg-emerald-600"
            } rounded-full opacity-70`}
          />
          <div
            className={`w-0.5 h-5 ${
              isDarkTheme ? "bg-stone-500" : "bg-emerald-600"
            } rounded-full opacity-70`}
          />
        </div>
      </div>

      {/* Right Panel - Terminal */}
      <div
        style={{ width: `${100 - leftPanelWidth}%` }}
        className="flex flex-col m-3"
      >
        <div
          className={`rounded-2xl overflow-hidden shadow-lg ${cardBg} ${borderColor} border flex flex-col h-full`}
        >
          {/* Terminal Header */}
          <div
            className={`${secondaryBg} ${borderColor} border-b p-2 flex items-center justify-between gap-2`}
          >
            <div className="flex items-center gap-1 flex-1">
              <div
                className={`px-2 py-1 rounded-t-lg text-xs font-medium ${cardBg} ${borderColor} border-b-0 border`}
              >
                Terminal - Session Active
              </div>
            </div>

            {/* Stop Lab Button */}
            <button
              onClick={handleStopLab}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white transition-all text-xs font-medium"
              title="Stop Lab and Close Connection"
            >
              <Square size={14} />
              <span>Stop Lab</span>
            </button>
          </div>

          {/* Terminal Container */}
          <div className="flex-1 overflow-hidden">
            {labStarted && socketInstance && (
              <TerminalPane
                ref={terminalPaneRef}
                socket={socketInstance}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default BasicCommands1
