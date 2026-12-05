import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { copyFile, mkdir } from 'node:fs/promises'
import path from 'node:path'

const courseIds = JSON.parse(readFileSync(new URL('./data/courses.json', import.meta.url), 'utf8'))
  .map((course) => course.id)

const [repositoryOwner, repositoryName] = (process.env.GITHUB_REPOSITORY ?? '').split('/')
const isGitHubPagesProject = repositoryName && repositoryName !== `${repositoryOwner}.github.io`
const base = process.env.GITHUB_ACTIONS === 'true' && isGitHubPagesProject
  ? `/${repositoryName}/`
  : '/'

const staticAppRoutes = [
  'login',
  'blog',
  'resources',
  'teachers',
  'courses',
  'student-portal',
  'teacher-portal',
  'classroom/teens-t2',
  ...courseIds.map((courseId) => `courses/${courseId}`),
]

function staticRouteEntries() {
  let outputDirectory

  return {
    name: 'static-route-entries',
    apply: 'build',
    configResolved(config) {
      outputDirectory = path.resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const source = path.join(outputDirectory, 'index.html')
      await Promise.all(staticAppRoutes.map(async (route) => {
        const routeDirectory = path.join(outputDirectory, route)
        await mkdir(routeDirectory, { recursive: true })
        await copyFile(source, path.join(routeDirectory, 'index.html'))
      }))
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), staticRouteEntries()],
  server: { port: 5500, strictPort: true }
})