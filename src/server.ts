import app from './app.ts'
import { Config } from './config/index.js'

const startServer = () => {
    try {
        app.listen(Config.PORT, () => {
            console.log(`App is listening to PORT: ${Config.PORT}`)
        })
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}

startServer()
