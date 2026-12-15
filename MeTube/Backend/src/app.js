import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import { User } from "./models/user.model.js"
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

app.get('/',(req,res)=>{
    res.send("Hello, Serverr this side !!")
})

// can't write like above anymore bcos now we have made router explicitly and not like in the app.js only soo we will be introducing the middleware here
// app.get() X
// app.use() 👍

app.use("/api/v1/users",userRouter)

app.get('/api/users', async (req, res) => {
  try {
    // Use .find({}) for all users, or .findOne({ email: "..." }) for one user
    const users = await User.find({}); 
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch users', error: error.message });
  }
});


export { app }