import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended: true, limit:"16kb"}))
app.use(express.static("public"))
app.use(cookieParser())

// routes import
import userRouter from './routes/user.routes.js'


// routes declaration

// app.get('/',(req,res)=>{
//     res.send("Hello, this side serverr !!!")
// })

// can't write like above anymore bcos now we have made router explicitly and not like in the app.js only soo we will be introducing the middleware here
// app.get() X
// app.use() 👍

app.use("/api/v1/users",userRouter)

export { app }