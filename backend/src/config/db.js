import mongoose from "mongoose";
import { ENV } from "./env.js";


export const connectDB = async () =>{
    try{
        await mongoose.connect(ENV.MONGO_URI);
        console.log("Successfully connected to database(MONGO_DB).");
    }catch(error){
        console.log("Error occured while connecting to database(MONGO_DB).",error);
    }
}