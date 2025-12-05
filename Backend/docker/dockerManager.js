import Docker from 'dockerode'
import fs from 'fs/promises'
import path from 'path'
import tar from 'tar-stream'

const docker = new Docker({ socketPath: '/var/run/docker.sock' })

class DockerManager {
  constructor() {
    this.sessionContainers = new Map()
  }

  async buildImageFromDockerfileContent(imageName, dockerfileContent) {
    return new Promise((resolve, reject) => {
      const pack = tar.pack()
      pack.entry({ name: 'Dockerfile' }, dockerfileContent)
      pack.finalize()

      docker.buildImage(
        pack,
        { t: imageName },
        (err, output) => {
          if (err) return reject(err)
          output.on('data', (d) => {
            // Optionally log build progress here
            // console.log(d.toString())
          })
          output.on('end', () => resolve())
          output.on('error', reject)
        }
      )
    })
  }

  async createLabContainer(sessionId, labName, socket) {
    const imageName = `lab-${labName}:latest`
    const containerName = `${labName}-${sessionId.substring(0, 8)}-${Date.now()}`

    try {
      console.log(`Creating container for session: ${sessionId} using image: ${imageName}`)

      const container = await docker.createContainer({
        Image: imageName,
        name: containerName,
        Tty: true,
        OpenStdin: true,
        AttachStdin: true,
        AttachStdout: true,
        AttachStderr: true,
        Cmd: ['/bin/bash'],
        HostConfig: {
          Memory: 512 * 1024 * 1024,
          CpuShares: 512,
          AutoRemove: false
        },
        Env: [
          `SESSION_ID=${sessionId}`,
          `LAB_NAME=${labName}`
        ]
      })

      await container.start()

      const stream = await container.attach({
        stream: true,
        stdin: true,
        stdout: true,
        stderr: true
      })

      stream.on('data', chunk => {
        const data = chunk.toString('utf8')
        socket.emit('terminal:data', data)

        const session = this.sessionContainers.get(sessionId)
        if (session) {
          session.outputBuffer.push(data)
          if (session.outputBuffer.length > 100) session.outputBuffer.shift()
        }
      })

      stream.on('end', () => {
        console.log(`Stream ended for session ${sessionId}`)
        socket.emit('terminal:data', '\r\n\x1b[31mContainer session ended.\x1b[0m\r\n')
      })

      stream.on('error', error => {
        console.error(`Stream error for session ${sessionId}:`, error)
      })

      this.sessionContainers.set(sessionId, {
        container,
        stream,
        labName,
        containerId: container.id,
        containerName,
        outputBuffer: [],
        createdAt: new Date()
      })

      console.log(` Container created for session ${sessionId}`)
      return { containerId: container.id, containerName }

    } catch (error) {
      if (error.message.includes('No such image') || error.message.includes('not found')) {
        console.log(`Image ${imageName} not found, building image...`)

        try {
          // Path to Dockerfile is relative to backend folder as per your structure
          const dockerfilePath = path.resolve(process.cwd(), `labs/${labName}/Dockerfile`)
          const dockerfileContent = await fs.readFile(dockerfilePath, 'utf-8')
          await this.buildImageFromDockerfileContent(imageName, dockerfileContent)

          console.log(`Image ${imageName} built successfully, retrying container creation...`)

          // Retry one more time recursively
          return this.createLabContainer(sessionId, labName, socket)
        } catch (buildErr) {
          console.error(`Failed to build image for lab ${labName}:`, buildErr)
          throw buildErr
        }
      } else {
        console.error(`Error creating container for session ${sessionId}:`, error)
        throw error // Make sure to throw error here to avoid unreachable code issues
      }
    }
  }

  
  async writeToContainer(sessionId, data) {
    const session = this.sessionContainers.get(sessionId)
    if (!session || !session.stream) {
      throw new Error(`No active container stream for session ${sessionId}`)
    }

    session.stream.write(data)
  }

  

  async executeCommand(sessionId, command) {
  const session = this.sessionContainers.get(sessionId)
  if (!session) {
    throw new Error(`No container found for session ${sessionId}`)
  }

  // Use TTY: false for proper demux!
  const exec = await session.container.exec({
    Cmd: ['/bin/bash', '-c', command],
    AttachStdout: true,
    AttachStderr: true,
    Tty: false
  })

  const stream = await exec.start({ Detach: false, Tty: false })

  return new Promise((resolve, reject) => {
    let stdout = ''
    let stderr = ''
    // Demultiplex stream using Dockerode's modem
    if (typeof docker.modem.demuxStream === 'function') {
      docker.modem.demuxStream(
        stream,
        {
          write: (chunk) => { stdout += chunk.toString('utf8') }
        },
        {
          write: (chunk) => { stderr += chunk.toString('utf8') }
        }
      )
      stream.on('end', () => resolve(stdout))
      stream.on('error', reject)
    } else {
      // Manual fallback (shouldn't be needed with recent Dockerode)
      stream.on('data', (chunk) => {
        stdout += chunk.toString('utf8')
      })
      stream.on('end', () => resolve(stdout))
      stream.on('error', reject)
    }
  })
}

async resizeContainer(sessionId, cols, rows) {
    const session = this.sessionContainers.get(sessionId)
    if (!session) {
      console.warn(`No container found for session ${sessionId}`)
      return
    }

    try {
      await session.container.resize({ h: rows, w: cols })
    } catch (error) {
      console.error(`Resize error for session ${sessionId}:`, error)
    }
  }

  async stopLabContainer(sessionId, socket) {
    const session = this.sessionContainers.get(sessionId)
    if (!session) {
      console.log(`No container to stop for session ${sessionId}`)
      return
    }

    try {
      console.log(`Stopping container for session ${sessionId}`)
      
      if (session.stream) {
        session.stream.end()
      }
      
      try {
        await session.container.stop({ t: 5 })
      } catch (stopErr) {
        console.warn(`Warning stopping container for ${sessionId}:`, stopErr.message || stopErr)
      }

      try {
        await session.container.remove()
        console.log(` Container removed for session ${sessionId}`)
      } catch (removeErr) {
        // Docker may return HTTP 409 if removal is already in progress.
        const msg = (removeErr && removeErr.message) ? removeErr.message : ''
        const status = removeErr && removeErr.statusCode
        if (status === 409 || /already in progress/i.test(msg) || /removal of container/i.test(msg)) {
          console.warn(`Removal already in progress for session ${sessionId}: ${msg}`)
          // fall through to cleanup
        } else {
          // Other errors should be logged but we still attempt to cleanup
          console.error(`Error removing container for session ${sessionId}:`, removeErr)
        }
      }

      // Ensure we remove the session from our map even if Docker is mid-removal
      this.sessionContainers.delete(sessionId)
      console.log(` Container stopped for session ${sessionId}`)
    } catch (error) {
      console.error(`Error stopping container for session ${sessionId}:`, error)
      // Ensure our in-memory state is cleaned up to avoid leaks. The
      // container may still be being removed by Docker; don't rethrow.
      this.sessionContainers.delete(sessionId)
    }
  }

  getContainerInfo(sessionId) {
    return this.sessionContainers.get(sessionId)
  }

  getOutputBuffer(sessionId) {
    const session = this.sessionContainers.get(sessionId)
    return session ? session.outputBuffer : []
  }

  hasActiveContainer(sessionId) {
    return this.sessionContainers.has(sessionId)
  }

  getActiveSessions() {
    return Array.from(this.sessionContainers.keys())
  }

  getContainerCount() {
    return this.sessionContainers.size
  }
}

export default new DockerManager()
