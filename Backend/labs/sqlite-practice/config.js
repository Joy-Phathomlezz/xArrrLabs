export const LAB_CONFIG = {
    name: 'sqlite-practice',
    image: 'lab-sqlite-practice:latest',
    maxDuration: 30 * 60 * 1000, // 30 minutes
    totalQuestions: 10,
    description: 'Practice SQL using sqlite3',
    dockerfilePath: './docker/images/sqlite-practice'
  }