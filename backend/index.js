import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import Razorpay from 'razorpay';
import {connectDB} from './lib/db.js';

import authRoutes from './routes/auth.route.js'
import adminRoutes from './routes/admin.route.js';
import courseRoutes from './routes/course.route.js';
dotenv.config();

const app=express();
const port=process.env.PORT;

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true, // if you send cookies or auth headers
  })
);
app.get("/",(req,res)=>{
    res.send("Server is working");
})
export const instance=new Razorpay({
    key_id:process.env.Razorpay_Key,
    key_secret:process.env.Razorpay_Secret,

})

app.use("/uploads",express.static("uploads"));

app.use("/api",authRoutes);
app.use("/api",adminRoutes);
app.use("/api",courseRoutes);


app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
    connectDB();

})