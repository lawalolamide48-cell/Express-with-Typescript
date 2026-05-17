import express, { Request, Response} from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import BlogRoute from "./Routes/BlogRoute"

dotenv.config()
const app = express()
//middlewares
app.use(express.json());


//Routes
app.get("/", (req : Request, res : Response)=>{
     res.status(200).send("HomePage");
})
app.use("/api/blogs", BlogRoute);


const startServer = async () => {
    try {
        const dbURL : string | undefined = process.env.DB_CONNECTIONSTRING;
        if (!dbURL) {
         throw new Error("DB_CONNECTIONSTRING is not defined in .env");
        }
        await mongoose.connect(dbURL)
        console.log("DB CONNECTED");
        
        app.listen(5000, ()=>{
            console.log(`Express App Running : http://localhost:5000`);
        })
    } catch (error) {
        console.log(error);
    }
}

startServer();