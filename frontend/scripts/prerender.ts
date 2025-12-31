import { promises as fs } from 'fs'
import path from 'path'

const routes = [
  '/',
  '/mode/ecommerce',
  '/mode/corporate',
  '/mode/realestate',
  '/mode/saas',
  '/mode/blog',
  '/mode/onepage',
  '/mode/catalog',
  '/mode/healthcare',
  '/mode/education',
  '/mode/restaurant',
  '/404'
]

const run = async () => {
  const distDir = path.resolve('dist')
  const indexPath = path.join(distDir, 'index.html')
  const html = await fs.readFile(indexPath, 'utf-8')

  await Promise.all(
    routes.map(async (route) => {
      const routePath = route === '/' ? '' : route
      const targetDir = path.join(distDir, routePath)
      await fs.mkdir(targetDir, { recursive: true })
      const targetFile = route === '/404' ? path.join(distDir, '404.html') : path.join(targetDir, 'index.html')
      await fs.writeFile(targetFile, html)
    })
  )
}

run()
