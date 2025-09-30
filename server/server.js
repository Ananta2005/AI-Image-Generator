import express from 'express'
import cors from 'cors'
import pool from './config/db.js'
import 'dotenv/config'
import userRouter from './routes/userRoutes.js'
import imageRouter from './routes/imageRoutes.js'



const PORT = process.env.PORT || 4000
const app = express()


app.use(express.json())
app.use(cors())

app.use('/api/user', userRouter)
app.use('/api/image', imageRouter)
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.get('/', (req, res)=> res.send("API Working fine"))

// app.get('/users', async(req, res)=> {
//     try{
//         const result = await pool.query("SELECT * FROM Users")
//         res.json(result.rows)
//     }
//     catch(err){
//         res.status(500).json({error: err.message})
//     }
// })

app.listen(PORT, ()=>console.log('Server running port ' + PORT))