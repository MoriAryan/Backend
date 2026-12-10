import "dotenv/config";
import mongoose from "mongoose";

import {DB_NAME} from "./constants.js";
import connectDB from "./db/index.js";


connectDB()



import express from "express";
const app = express();
app.listen(process.env.PORT, ()=>{
    console.log(`App is listening on port ${process.env.PORT}`);
})

// (
//     async ()=>{
//         try {
//             await  mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
//             app.on("error",()=>{
//                 console.log("Error: ",error);
//                 throw error; 
//             })

//             app.listen(process.env.PORT, ()=>{
//                 console.log(`App is listening on port ${process.env.PORT}`);
//             })
//         } catch (error) {
//             console.error("ERROR:", error);
//             throw error;
//         }
    
//     }
// )()

app.get("/", (req, res) => {
    res.send("MeTube API is running......!!!!!");
});