import express from "express"
import cors from "cors"
import authRouter from "./routes/auth.js"
import connectDb from "./db/db.js"

connectDb()
const app=express();
const port=5000;

app.use(cors());
app.use(express.json());
app.use('/api/auth',authRouter)

app.listen(port,()=>console.log("working"))