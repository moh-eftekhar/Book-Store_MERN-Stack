import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import bookRoutes from "./routes/bookRoutes.js"


dotenv.config();


const app = express();
const PORT = process.env.PORT || 5555;


app.use("/api/books", bookRoutes);



connectDB().then(() =>{
    app.listen (PORT, () =>{
    console.log(`App is starting at port ${PORT}`);
    });
});