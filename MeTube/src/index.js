import "dotenv/config";
import connectDB from "./db/index.js";
import { app } from "./app.js";
const port = process.env.PORT | 3000;

connectDB()
.then(()=>{

    app.listen(port,()=>{
        console.log(`Server is running at port ${port}`);
    })
})
.catch((err)=>{
    console.log("MongoDB connection Failedd !!!",err);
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