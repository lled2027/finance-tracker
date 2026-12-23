import e from 'express'
import helmet from 'helmet'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// import all files
import {NODE_ENV} from './config/index.js'

const app = e()
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(helmet())
app.use(e.json())
app.use(e.urlencoded({ extended: true }))
app.use(e.static(path.join(__dirname, '../frontend/public')))

app.disable('x-powered-by')

app.set('view engine', 'pug')
app.set('views', path.join(__dirname, '../frontend/views'))



// End of API
export default app