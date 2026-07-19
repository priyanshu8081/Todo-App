import mongoose from "mongoose"

export const dbConnect=async()=>{
    const conn=await mongoose.connect('mongodb://localhost:27017/task1');
    if(conn) console.log("db connected successfully..");
    
}