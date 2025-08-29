import express from "express";
import { ENV } from "./config/env.js";
import { connectDB } from "./config/db.js";

const app = express();



app.get("/",(req,res)=>{
    res.send("<h1>Hello world!</h1>");
})


app.listen(ENV.PORT,()=>{
    console.log("Server started in port  " + ENV.PORT );
    connectDB();
})