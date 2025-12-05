export const QUESTIONS = [
  {
    id: 1,
    title: 'List Files',
    description: 'List all files in the current directory using ls command',
    hint: 'Type: ls and press Enter',
    verify: async (command, output, dockerManager, sessionId) => {
      // Inspect the container filesystem directly instead of relying on
      // captured terminal output.
      try {
        const lsOutput = await dockerManager.executeCommand(sessionId, 'ls -A')
        const outputMatch = /\S/.test(lsOutput)

        return {
          commandMatch: true, // we no longer depend on a captured command
          outputMatch,
          successMessage: '✓ Correct! Files are present in the working directory.',
          errorMessage: '✗ No files found in the current directory. Try creating or listing files with ls.'
        }
      } catch (error) {
        console.error('Verification error (List Files):', error)
        return {
          commandMatch: false,
          outputMatch: false,
          successMessage: '',
          errorMessage: '✗ Error checking container filesystem.'
        }
      }
    }
  },
  {
    id: 2,
    title: 'Print Working Directory',
    description: 'Print the current working directory using pwd command',
    hint: 'Type: pwd and press Enter',
    verify: async (command, output, dockerManager, sessionId) => {
      try {
        // Try primary pwd command
        let pwdOutput = await dockerManager.executeCommand(sessionId, 'pwd')

        // Helper to strip ANSI escape sequences and whitespace
        const stripAnsi = (s = '') => String(s).replace(/\x1b\[[0-9;]*m/g, '').trim()
        let cleaned = stripAnsi(pwdOutput)

        // If primary check fails or is empty, try some fallbacks
        if (!cleaned) {
          const alt1 = await dockerManager.executeCommand(sessionId, 'pwd -P 2>/dev/null || true')
          cleaned = stripAnsi(alt1)
        }

        if (!cleaned) {
          const alt2 = await dockerManager.executeCommand(sessionId, 'echo "$PWD" 2>/dev/null || true')
          cleaned = stripAnsi(alt2)
        }

        if (!cleaned) {
          const alt3 = await dockerManager.executeCommand(sessionId, 'readlink -f . 2>/dev/null || true')
          cleaned = stripAnsi(alt3)
        }

        // Final check: path should start with '/'
        const outputMatch = /^\//.test(cleaned)

        if (!outputMatch) {
          console.log(`PWD verification - session ${sessionId} outputs:`, {
            raw: pwdOutput,
            cleaned
          })
        }

        return {
          commandMatch: true,
          outputMatch,
          successMessage: '✓ Perfect! The container has a valid working directory.',
          errorMessage: '✗ Could not determine the working directory from the container.'
        }
      } catch (error) {
        console.error('Verification error (PWD):', error)
        return {
          commandMatch: false,
          outputMatch: false,
          successMessage: '',
          errorMessage: '✗ Error checking working directory inside container.'
        }
      }
    }
  },
  {
  id: 3,
  title: 'Store echo output in file',
  description: 'Print "Hello World" into hello.txt using echo command',
  hint: 'Type: echo "Hello World" > hello.txt and press Enter',
  verify: async (command, output, dockerManager, sessionId) => {
    const fileExists = await dockerManager.executeCommand(sessionId, 'test -e hello.txt && echo EXISTS || echo MISSING')
    if (!fileExists.includes('EXISTS')) {
      return {
        commandMatch: true,
        outputMatch: false,
        successMessage: '',
        errorMessage: '✗ hello.txt not found. Make sure to run: echo "Hello World" > hello.txt'
      }
    }

    const content = await dockerManager.executeCommand(sessionId, 'cat hello.txt')
    const outputMatch = content.includes('Hello World')

    return {
      commandMatch: true,
      outputMatch,
      successMessage: outputMatch ? '✓ Correct! hello.txt contains Hello, World!' : '✗ hello.txt found but content mismatch',
      errorMessage: '✗ hello.txt found but content mismatch'
    }
  }
},
{
  id: 4,
  title: 'Create File',
  description: 'Create a new file named test.txt using touch command',
  hint: 'Type: touch test.txt and press Enter',
  verify: async (command, output, dockerManager, sessionId) => {
    try {
      const lsOutput = await dockerManager.executeCommand(sessionId, 'ls -A')
      const fileExists = /test\.txt/.test(lsOutput)

      if (fileExists) {
        // Setup new clean environment as background preparation for Q5
        await dockerManager.executeCommand(sessionId, 'rm -rf *') // Remove all files
        await dockerManager.executeCommand(sessionId, 'echo "Happy Coding" > xarr.txt') // Create new file

        return {
          commandMatch: true,
          outputMatch: true,
          successMessage: '✓ Great! File test.txt created, environment reset for next question.',
          errorMessage: ''
        }
      } else {
        return {
          commandMatch: true,
          outputMatch: false,
          successMessage: '',
          errorMessage: '✗ The file was not created. Try: touch test.txt'
        }
      }
    } catch (error) {
      console.error('Verification error (Create File):', error)
      return {
        commandMatch: false,
        outputMatch: false,
        successMessage: '',
        errorMessage: '✗ Error verifying file creation inside container.'
      }
    }
  }
},
{
  id: 5,
  title: 'View File Contents',
  description: 'View the contents of xarr.txt using cat command',
  hint: 'Type: cat xarr.txt and press Enter',
  verify: async (command, output, dockerManager, sessionId) => {
    try {
      const catOutput = await dockerManager.executeCommand(sessionId, 'cat xarr.txt 2>/dev/null || echo "FILE_MISSING"')
      const outputMatch = /\S/.test(catOutput) && !catOutput.includes('FILE_MISSING')
             && catOutput.includes('Happy Coding')

      return {
        commandMatch: true,
        outputMatch,
        successMessage: '✓ Perfect! You viewed the file contents of xarr.txt.',
        errorMessage: '✗ Could not find or read xarr.txt. Ensure the file exists and try again.'
      }
    } catch (error) {
      console.error('Verification error (View File):', error)
      return {
        commandMatch: false,
        outputMatch: false,
        successMessage: '',
        errorMessage: '✗ Error verifying file contents inside container.'
      }
    }
  }
},
{
  id: 6,
  title: 'Create Directory',
  description: 'Create a new directory named mydir using mkdir command',
  hint: 'Type: mkdir mydir and press Enter',
  verify: async (command, output, dockerManager, sessionId) => {
    try {
      const lsOutput = await dockerManager.executeCommand(sessionId, 'ls -d mydir 2>/dev/null || echo "MISSING"')
      const dirExists = lsOutput.trim() === 'mydir'

      return {
        commandMatch: true,
        outputMatch: dirExists,
        successMessage: '✓ Well done! Directory "mydir" created successfully.',
        errorMessage: '✗ Directory "mydir" was not found. Use mkdir mydir to create it.'
      }
    } catch (error) {
      console.error('Verification error (Create Directory):', error)
      return {
        commandMatch: false,
        outputMatch: false,
        successMessage: '',
        errorMessage: '✗ Error verifying directory creation inside container.'
      }
    }
  }
},

{
  id: 7,
  title: 'Remove File',
  description: 'Remove the file named test.txt using rm command',
  hint: 'Type: rm test.txt and press Enter',
  verify: async (command, output, dockerManager, sessionId) => {
    try {
      const lsOutput = await dockerManager.executeCommand(sessionId, 'ls test.txt 2>/dev/null || echo "MISSING"')
      const fileRemoved = lsOutput.includes('MISSING')

      return {
        commandMatch: true,
        outputMatch: fileRemoved,
        successMessage: '✓ Great! File "test.txt" removed successfully.',
        errorMessage: '✗ File "test.txt" still exists. Use rm test.txt to remove it.'
      }
    } catch (error) {
      console.error('Verification error (Remove File):', error)
      return {
        commandMatch: false,
        outputMatch: false,
        successMessage: '',
        errorMessage: '✗ Error verifying file removal inside container.'
      }
    }
  }
},

{
  id: 8,
  title: 'Copy File',
  description: 'Copy the file test.txt to test-copy.txt using cp command',
  hint: 'Type: cp test.txt test-copy.txt and press Enter',
  verify: async (command, output, dockerManager, sessionId) => {
    try {
      const originalExists = await dockerManager.executeCommand(sessionId, 'ls test.txt 2>/dev/null || echo "MISSING"')
      const copyExists = await dockerManager.executeCommand(sessionId, 'ls test-copy.txt 2>/dev/null || echo "MISSING"')

      const originalPresent = !originalExists.includes('MISSING')
      const copyPresent = !copyExists.includes('MISSING')

      return {
        commandMatch: true,
        outputMatch: originalPresent && copyPresent,
        successMessage: '✓ File copied successfully to test-copy.txt.',
        errorMessage: '✗ Copy failed. Ensure test.txt exists and run: cp test.txt test-copy.txt'
      }
    } catch (error) {
      console.error('Verification error (Copy File):', error)
      return {
        commandMatch: false,
        outputMatch: false,
        successMessage: '',
        errorMessage: '✗ Error verifying file copy inside container.'
      }
    }
  }
},

{
  id: 9,
  title: 'Move/Rename File',
  description: 'Move or rename test-copy.txt to moved.txt using mv command',
  hint: 'Type: mv test-copy.txt moved.txt and press Enter',
  verify: async (command, output, dockerManager, sessionId) => {
    try {
      const preMoveExists = await dockerManager.executeCommand(sessionId, 'ls test-copy.txt 2>/dev/null || echo "MISSING"')
      const postMoveExists = await dockerManager.executeCommand(sessionId, 'ls moved.txt 2>/dev/null || echo "MISSING"')

      const movedCorrectly = preMoveExists.includes('MISSING') && !postMoveExists.includes('MISSING')

      return {
        commandMatch: true,
        outputMatch: movedCorrectly,
        successMessage: '✓ File moved/renamed successfully to moved.txt.',
        errorMessage: '✗ Move failed. Ensure test-copy.txt exists and run: mv test-copy.txt moved.txt'
      }
    } catch (error) {
      console.error('Verification error (Move/Rename File):', error)
      return {
        commandMatch: false,
        outputMatch: false,
        successMessage: '',
        errorMessage: '✗ Error verifying file move/rename inside container.'
      }
    }
  }
},

{
  id: 10,
  title: 'Find Files',
  description: 'Use find command to locate files named test.txt inside the workspace',
  hint: 'Type: find . -name test.txt and press Enter',
  verify: async (command, output, dockerManager, sessionId) => {
    try {
      const findOutput = await dockerManager.executeCommand(sessionId, 'find . -name test.txt 2>/dev/null || echo "NOTFOUND"')
      const fileFound = !findOutput.includes('NOTFOUND') && findOutput.trim().length > 0

      return {
        commandMatch: true,
        outputMatch: fileFound,
        successMessage: '✓ Well done! Found test.txt using find command.',
        errorMessage: '✗ Could not find test.txt. Use: find . -name test.txt'
      }
    } catch (error) {
      console.error('Verification error (Find Files):', error)
      return {
        commandMatch: false,
        outputMatch: false,
        successMessage: '',
        errorMessage: '✗ Error verifying file find inside container.'
      }
    }
  }
}


  
]

export async function verifyQuestion(questionId, command, output, dockerManager, sessionId) {
  const question = QUESTIONS.find(q => q.id === questionId)
  if (!question) {
    return { success: false, message: 'Question not found' }
  }

  // The verification functions now perform container-side inspection and
  // may be asynchronous. Call them and normalize the result.
  try {
    const result = await question.verify(command, output, dockerManager, sessionId)
    return {
      success: !!(result && result.commandMatch && result.outputMatch),
      message: result && result.commandMatch && result.outputMatch ? result.successMessage : result.errorMessage
    }
  } catch (error) {
    console.error('verifyQuestion caught error:', error)
    return { success: false, message: 'Verification failed due to internal error.' }
  }
}
