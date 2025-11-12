import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import connectDb from './config/db.js';
import { createClient } from 'redis'
import cookieParser from 'cookie-parser'

import userRoutes from './routes/user.js'

const app = express();

app.use(express.json())
app.use(cors())
app.use(cookieParser())

await connectDb()

const redisUrl = process.env.REDIS_URL;
if (!redisUrl) {
    console.log('Missing Redis URL');
    process.exit(1)
}

export const redisClient = createClient({
    url: redisUrl,
})

redisClient.connect()
    .then(() => console.log("Connected to Redis"))
    .catch((error) => console.error({ error }))



app.use('/api/v1/', userRoutes)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port : ${PORT}`)
})