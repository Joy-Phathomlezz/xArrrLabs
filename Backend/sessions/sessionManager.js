import dockerManager from '../docker/dockerManager.js'

class SessionManager {
  constructor() {
    this.sessions = new Map()
    this.io = null
  }

  /**
   * Attach Socket.IO server so SessionManager can emit events
   * (used for automatic expiry timers).
   */
  setIo(io) {
    this.io = io
  }

  // sessionExpiry should be a timestamp (ms since epoch). If omitted,
  // the session will not auto-expire.
  createSession(sessionId, userId, labName, containerId, sessionExpiry = null) {
    const sessionData = {
      sessionId,
      userId,
      labName,
      containerId,
      currentQuestion: 1,
      completedQuestions: [],
      commandHistory: [],
      outputBuffer: [],
      startTime: new Date(),
      lastActivity: new Date(),
      sessionExpiry: sessionExpiry
    }

    // If an expiry time is provided, schedule a one-shot timer that
    // will end this session exactly at that timestamp.
    if (sessionExpiry && typeof sessionExpiry === 'number') {
      const delay = sessionExpiry - Date.now()
      if (delay > 0) {
        sessionData.expiryTimer = setTimeout(() => {
          // Use attached io instance if available so endSession can notify client.
          this.endSession(sessionId, { reason: 'expired', io: this.io })
        }, delay)
      }
    }

    this.sessions.set(sessionId, sessionData)
    console.log(` Session created: ${sessionId} (User: ${userId}, Lab: ${labName}) (expiry: ${sessionExpiry})`)
  }

  updateSession(sessionId, updates) {
    const session = this.sessions.get(sessionId)
    if (session) {
      Object.assign(session, updates)
      session.lastActivity = new Date()
    }
  }

  addCommand(sessionId, command) {
    const session = this.sessions.get(sessionId)
    if (!session) return

    if (command === '\r') {
      const lastCmd = session.commandHistory[session.commandHistory.length - 1]
      if (lastCmd && !lastCmd.completed) {
        lastCmd.completed = true
        lastCmd.completedAt = new Date()
      }
    } else {
      session.commandHistory.push({
        command,
        timestamp: new Date(),
        completed: false
      })
    }
    
    session.lastActivity = new Date()
  }

  addOutput(sessionId, output) {
    const session = this.sessions.get(sessionId)
    if (!session) return

    session.outputBuffer.push(output)
    if (session.outputBuffer.length > 100) {
      session.outputBuffer.shift()
    }
    
    session.lastActivity = new Date()
  }

  getSession(sessionId) {
    return this.sessions.get(sessionId)
  }

  deleteSession(sessionId) {
    const session = this.sessions.get(sessionId)
    if (session) {
      console.log(`  Deleting session: ${sessionId} (Lab: ${session.labName})`)
      this.sessions.delete(sessionId)
    }
  }

  getRecentCommands(sessionId, count = 5) {
    const session = this.sessions.get(sessionId)
    if (!session) return []
    
    const completedCommands = session.commandHistory
      .filter(cmd => cmd.completed)
      .map(cmd => cmd.command)
      .join('')
    
    return completedCommands
      .split('\r')
      .filter(cmd => cmd.trim())
      .slice(-count)
      .map(cmd => ({ command: cmd.trim() }))
  }

  getRecentOutput(sessionId) {
    const session = this.sessions.get(sessionId)
    return session ? session.outputBuffer.join('') : ''
  }

  getUserSessions(userId) {
    return Array.from(this.sessions.values())
      .filter(session => session.userId === userId)
  }

  getUserSessionCount(userId) {
    return this.getUserSessions(userId).length
  }

  getAllActiveSessions() {
    return Array.from(this.sessions.values())
  }

  /**
   * Centralized session termination helper.
   * Ensures container + in-memory session are cleaned up exactly once.
   *
   * @param {string} sessionId
   * @param {Object} options
   * @param {'user_stop'|'disconnect'|'expired'|'idle_timeout'} [options.reason]
   * @param {import('socket.io').Server} [options.io] - Socket.IO server (for broadcast events)
   * @param {import('socket.io').Socket} [options.socket] - Specific socket for this session
   */
  async endSession(sessionId, { reason = 'user_stop', io = null, socket = null } = {}) {
    const session = this.sessions.get(sessionId)

    // If we no longer track this session, ensure Docker state is also cleaned up and return.
    if (!session) {
      await dockerManager.stopLabContainer(sessionId, socket)
      return
    }

    console.log(` Ending session ${sessionId} (Lab: ${session.labName}, reason: ${reason})`)

    // Clear any scheduled expiry timer so it doesn't fire again.
    if (session.expiryTimer) {
      clearTimeout(session.expiryTimer)
      delete session.expiryTimer
    }

    // Notify client(s) depending on reason
    try {
      if (reason === 'user_stop' && socket) {
        socket.emit('lab:stopped', { success: true, labName: session.labName })
      } else if ((reason === 'expired' || reason === 'idle_timeout') && io) {
        io.to(sessionId).emit('lab:expired', {
          success: false,
          reason: reason === 'expired' ? 'Session expired' : 'Session idle timeout',
          labName: session.labName
        })
      }
    } catch (notifyErr) {
      console.error(`Error notifying session ${sessionId} about end (${reason}):`, notifyErr)
    }

    // Stop container (idempotent at DockerManager level)
    try {
      await dockerManager.stopLabContainer(sessionId, socket)
      console.log(` Container stopped for session ${sessionId}`)
    } catch (err) {
      console.error(`Error stopping container for session ${sessionId}:`, err)
    }

    // Finally remove from in-memory map
    this.deleteSession(sessionId)
  }

  /**
   * Forcefully terminates sessions that have been inactive (no commands/output)
   * for longer than the specified number of minutes.
   */
  async cleanupInactiveSessions(inactiveMinutes = 60, io = null) {
    const now = Date.now()
    const inactiveThreshold = inactiveMinutes * 60 * 1000

    for (const [sessionId, session] of this.sessions.entries()) {
      const inactiveTime = now - session.lastActivity.getTime()
      if (inactiveTime > inactiveThreshold) {
        console.log(` Cleaning up inactive session: ${sessionId}`)
        await this.endSession(sessionId, { reason: 'idle_timeout', io })
      }
    }
  }

  /**
   * Terminates sessions whose sessionExpiry has passed
   * (lab-config duration with global hard cap).
   */
  async cleanupExpiredSessions(io = null) {
    const now = Date.now()

    for (const [sessionId, session] of this.sessions.entries()) {
      if (session.sessionExpiry && now > session.sessionExpiry) {
        console.log(` Cleaning up expired session: ${sessionId}`)
        await this.endSession(sessionId, { reason: 'expired', io })
      }
    }
  }

}

export default new SessionManager()
