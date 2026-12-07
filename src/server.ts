import app from './app.ts'
import { Config } from './config/index.js'
import logger from './config/logger.ts'

const startServer = () => {
    try {
        app.listen(Config.PORT, () => {
            logger.info('Server listening on port', { port: Config.PORT })
        })
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}

startServer()
