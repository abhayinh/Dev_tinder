import express from "express"
import dotenv from "dotenv"

const app=express()
dotenv.config()

app.use(express.json())
const PORT=process.env.PORT || 1000


app.use("/",(req,res)=>{
    res.send("server is live")
})


app.listen(PORT,()=>{
    console.log(`Server is listing on the port ${PORT}`)
})
