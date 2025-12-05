import http from 'http'
import express from 'express'
import { Server } from 'socket.io'
import cors from 'cors'
import dockerManager from './docker/dockerManager.js'
import sessionManager from './sessions/sessionManager.js'

const app = express()

// Allow configuring frontend origin via env for deployments
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173'

app.use(cors({
  origin: FRONTEND_ORIGIN,
  methods: ['GET', 'POST'],
  credentials: true
}))
app.use(express.json())

// Lab metadata endpoint: serves questions and hints from backend
app.get('/labs/:labName/questions', async (req, res) => {
  const { labName } = req.params

  try {
    const module = await import(`./labs/${labName}/verification.js`)
    const { QUESTIONS } = module

    const questions = QUESTIONS.map(q => ({
      id: q.id,
      title: q.title,
      description: q.description,
      hint: q.hint || ''
    }))

    res.json({ questions })
  } catch (error) {
    console.error(`Failed to load questions for lab: ${labName}`, error)
    res.status(500).json({ error: 'Failed to load lab questions' })
  }
})

const server = http.createServer(app)
const io = new Server(server, {
  cors: {
    origin: FRONTEND_ORIGIN,
    methods: ['GET', 'POST'],
    credentials: true
  }
})

// Allow SessionManager to emit Socket.IO events for automatic expiry
sessionManager.setIo(io)

async function loadLabVerification(labName) {
  try {
    const module = await import(`./labs/${labName}/verification.js`)
    return module
  } catch (error) {
    console.error(`Failed to load verification for lab: ${labName}`, error)
    throw error
  }
}

async function getLabConfig(labName) {
  try {
    const labConfigModule = await import(`./labs/${labName}/config.js`)
    // Source of truth for this lab type's lifetime (ms).
    const maxDuration = labConfigModule.LAB_CONFIG.maxDuration
    return typeof maxDuration === 'number' && maxDuration > 0
      ? maxDuration
      : 30 * 60 * 1000 // sensible default fallback if missing
  } catch (error) {
    console.error(`Failed to load config for lab: ${labName}`, error)
    throw error
  }
}

io.on('connection', (socket) => {
  const sessionId = socket.id
  
  console.log(` Socket connected: ${sessionId}`)

  socket.on('start:lab', async ({ userId, labName }) => {
    try {
      console.log(`Starting lab ${labName} for session ${sessionId} (user: ${userId})`)
      
      if (dockerManager.hasActiveContainer(sessionId)) {
        console.warn(`Session ${sessionId} already has an active container`)
        socket.emit('lab:error', {
          success: false,
          message: 'This session already has an active lab'
        })
        return
      }

      const containerInfo = await dockerManager.createLabContainer(
        sessionId,
        labName,
        socket
      )

      // Lab-level max duration (per config) – single source of truth
      const labMaxDurationMs = await getLabConfig(labName)
      const sessionExpiry = Date.now() + labMaxDurationMs

      sessionManager.createSession(
        sessionId,
        userId,
        labName,
        containerInfo.containerId,
        sessionExpiry
      )
      
      socket.emit('lab:started', {
        success: true,
        message: 'Lab environment ready! Terminal connected.',
        sessionId: sessionId,
        containerId: containerInfo.containerId,
        sessionExpiry,
        labMaxDurationMs
      })

      console.log(` Active containers: ${dockerManager.getContainerCount()}`)
      console.log(` Active sessions: ${sessionManager.getAllActiveSessions().length}`)
      
    } catch (error) {
      console.error('Lab start error:', error)
      socket.emit('lab:error', {
        success: false,
        message: error && error.message ? String(error.message) : 'Failed to start lab environment'
      })
    }
  })

  socket.on('terminal:write', async (data) => {
    const session = sessionManager.getSession(sessionId)
    if (!session) {
      console.log(`No session found for ${sessionId}`)
      return
    }

    try {
      await dockerManager.writeToContainer(sessionId, data)
      sessionManager.addCommand(sessionId, data)
    } catch (error) {
      console.error(`Terminal write error for session ${sessionId}:`, error)
    }
  })

  socket.on('terminal:resize', async ({ cols, rows }) => {
    const session = sessionManager.getSession(sessionId)
    if (!session) return

    try {
      await dockerManager.resizeContainer(sessionId, cols, rows)
    } catch (error) {
      console.error(`Terminal resize error for session ${sessionId}:`, error)
    }
  })

  socket.on('verify:question', async ({ questionId }, callback) => {
    const session = sessionManager.getSession(sessionId)
    if (!session) {
      return callback({
        success: false,
        message: 'No active session found'
      })
    }

    if (!dockerManager.hasActiveContainer(sessionId)) {
      return callback({
        success: false,
        message: 'Container not found for this session'
      })
    }

    try {
      console.log(` Verification for Q${questionId} (container-based check)`) 
      const labVerification = await loadLabVerification(session.labName)

      const result = await labVerification.verifyQuestion(
        questionId,
        '',
        '',
        dockerManager,
        sessionId
      )

      console.log(`   Result: ${result.success ? 'SUCCESS' : 'FAILED'}`)
      console.log(`   Message: ${result.message}`)

      if (result.success) {
        if (!session.completedQuestions.includes(questionId)) {
          const updatedCompleted = [...session.completedQuestions, questionId]
          sessionManager.updateSession(sessionId, {
            currentQuestion: questionId + 1,
            completedQuestions: updatedCompleted
          })
        }
      }

      callback(result)
      
    } catch (error) {
      console.error(`Verification error for session ${sessionId}:`, error)
      callback({
        success: false,
        message: 'Verification failed. Please try again.'
      })
    }
  })

  socket.on('stop:lab', async () => {
    const session = sessionManager.getSession(sessionId)
    if (session) {
      console.log(`User requested stop for session ${sessionId}`)
      await sessionManager.endSession(sessionId, { reason: 'user_stop', socket })
    }
  })

  socket.on('disconnect', async () => {
    console.log(` Socket disconnected: ${sessionId}`)
    
    const session = sessionManager.getSession(sessionId)
    if (session) {
      console.log(`Cleaning up session ${sessionId} (Lab: ${session.labName}) on disconnect`)
      await sessionManager.endSession(sessionId, { reason: 'disconnect', socket })
    }

    console.log(`Remaining containers: ${dockerManager.getContainerCount()}`)
    console.log(`Remaining sessions: ${sessionManager.getAllActiveSessions().length}`)
  })
})


const PORT = process.env.PORT || 8889
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
  // console.log(` Container lifecycle: managed per sessionId`)
  // console.log(` Isolation: each tab gets its own container`)
})
