import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js"


dotenv.config()

const port = process.env.PORT

const app = express()
app.use(express.json())



app.use("/", (req,res)=> {
    res.json({message: "Hello from agent service"})
})

app.listen(port, ()=> {
    console.log(`Agent service started at: ${port}`)
    connectDb()
})