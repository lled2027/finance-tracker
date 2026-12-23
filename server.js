import http from 'node:http'
import app from './src/app.js'
import { PORT } from './src/config/index.js'

let server = http.createServer(app)

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});