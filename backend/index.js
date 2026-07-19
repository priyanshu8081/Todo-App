import express from 'express';
import { dbConnect } from './db/dbConnect.js';
import cors from 'cors';
import { router } from './router/router.js';
import dotenv from 'dotenv';
dotenv.config();
const app=express();
const port=4002;
app.use(cors());
app.use(express.json())
app.use('/api',router);
dbConnect();
app.listen(port,()=>{
    console.log(`app start listing at port ${port}`);
    
})