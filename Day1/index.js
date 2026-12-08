require('dotenv').config()
const express = require('express')
const app = express()
const port = 3000

app.get('/',(req,res)=>{
    res.send("Hello World!!")
})

app.get('/hello',(req,res)=>{
    res.send("Hello guyssss");
})

app.get("/heyy",(req,res)=>{
    res.send("<h1>What are you finding , an error :(<h1>");
})
app.listen(process.env.port,()=>{
    console.log(`App is listening on port ${process.env.port}`)
})