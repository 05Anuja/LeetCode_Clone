import express from 'express'
import dotenv from 'dotenv'
dotenv.config();
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js'

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use('/api/auth', authRoutes)


connectDB()

app.listen(process.env.PORT, () => {
    console.log(`Server started at PORT ${process.env.PORT}`)
})