import express from "express"
import dotenv from "dotenv"
import proxy from "express-http-proxy"
import morgan from "morgan"

dotenv.config()

const port= process.env.PORT

const app = express()

app.use(morgan('dev'))
app.use("/auth",proxy(process.env.AUTH_SERVICE))

app.get("/",(req,res)=> {
    res.json({message: "Hello from gateway service"})
})
app.listen(port, ()=>{
    console.log(`gateway started at ${port}`)
})