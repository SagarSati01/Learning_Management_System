
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import TryCatch from '../lib/TryCatch.js'
import sendMail, { sendForgotMail } from '../lib/sendMail.js';
import {sendVerifyMail} from '../lib/sendMail.js';
import User from '../models/user.model.js';
import Payment from '../models/payment.model.js';
import Progress from '../models/progress.model.js';
import Courses from '../models/courses.model.js';

import { htmlToText } from "html-to-text";

export const register=TryCatch(async(req,res)=>{
    const {email,name,password}=req.body;
    let user=await User.findOne({email});
    if(user) 
        return res.status(400).json({
            message:"User Already exists",
        });
    const hashPassword=await bcrypt.hash(password,10);
    user={
        name,
        email,
        password:hashPassword,
    };
    const otp=Math.floor(Math.random()*1000000);
    const activationToken=jwt.sign({user,otp,},
        process.env.Activation_Secret,
        {
            expiresIn:"5m",
        }
    );
    const data={name,otp,};
    await sendMail(email,"SS LEARNX - Your One-Time Password (OTP)",data);
    res.status(200).json({
        message:"OTP send to your email",
        activationToken,
    });
});

export const verifyUser=TryCatch(async(req,res)=>{
    const {otp,activationToken}=req.body;
    if(!otp || !activationToken) 
        return res.status(400).json({
            message:"OTP and token are required",
        });
    let decoded;
    try{
        decoded=jwt.verify(activationToken,process.env.Activation_Secret);
    }catch(error){
        return res.status(400).json({
            message:"Invalid or expired token",
        })
    }
    if(String(decoded.otp)!==String(otp)){
        return res.status(400).json({
            message:"Wrong OTP",
        });
    }

    const newUser=await User.create({
        name:decoded.user.name,
        email:decoded.user.email,
        password:decoded.user.password,
    });

    
    const data={name:newUser.name,
        email:newUser.email
    };
    await sendVerifyMail(
      newUser.email,
      "SS LEARNX - Registration Successful 🎉",
      data,
    );
    res.status(201).json({
        message:"User Registered Successfully",
        user:{
            id:newUser._id,
            name:newUser.name,
            email:newUser.email,
            role:newUser.role,
        }
    });
});

export const loginUser=TryCatch(async(req,res)=>{
    const {email,password}=req.body;
    const user=await User.findOne({email});
    if(!user)
        return res.status(400).json({
            message:"No User with this email",
        });
    const isPasswordCorrect=await bcrypt.compare(password,user.password);
    if(!isPasswordCorrect)
        return res.status(400).json({
            message:"Wrong Password",
        });

    const token=jwt.sign({_id:user._id,role:user.role},process.env.Jwt_Secret,{
        expiresIn:"15d",
    });

    const { password: _, ...safeUser } = user._doc;

  // Send token in cookie
  res
    .cookie("token", token, {
      httpOnly: true, // secure against XSS
      secure: process.env.NODE_ENV !== "development", // only https in prod
      sameSite: "strict", // CSRF protection
      maxAge: 15 * 24 * 60 * 60 * 1000, // 15 days
    })
    .json({
      message: `Welcome back ${user.name}`,
      user: safeUser, // send safe data only
      token,
    });
})

export const myProfile = TryCatch(async (req, res) => {
  const user = await User.findById(req.user._id)
    .select(
      "name email role avatar subscription emailVerified status createdAt updatedAt"
    )
    .populate("subscription.course", "title") // only fetch course title, not full doc
    .populate("subscription.payment", "amount status") // fetch minimal payment info
    .populate("subscription.progress", "completed percentage"); // progress summary

  res.json({ user });
});

export const logoutUser=TryCatch(async(req,res)=>{
    res
       .status(200)
       .cookie("token","",{
          maxAge: 0,
          httpOnly:true,
          sameSite:"strict",
          secure:process.env.NODE_ENV!=="development",
       })
       .json({
          success:true,
          message:"Logged out successfully",
       })
})


export const forgotPassword=TryCatch(async(req,res)=>{
    const {email}=req.body;

    const user=await User.findOne({email});
    if(!user) return res.status(404).json({
        message:"No user with this email",
    });

    const token=jwt.sign({id:user._id},process.env.Forgot_Secret,{
        expiresIn:"5m",
    });
    const data={email,token};
    await sendForgotMail("SS LEARNX - Reset your password ",data);

    user.resetPasswordExpire=Date.now() + 5*60*1000;
    await user.save();
    res.json({
        message:"Reset Password Link is sent to your mail",
    })
});

export const resetPassword=TryCatch(async(req,res)=>{
    const decodedData=jwt.verify(req.query.token,process.env.Forgot_Secret);
    const user=await User.findById(decodedData.id);
    if(!user) return res.status(404).json({
        message:"No user with this email",
    });

    if(!user.resetPasswordExpire || user.resetPasswordExpire< Date.now())
        return res.status(400).json({
            message:"Token expired or invalid",
        })
    const hashedPassword=await bcrypt.hash(req.body.password,10);
    user.password=hashedPassword;
    user.resetPasswordExpire=null;
    await user.save();
    res.json({message:"Password Reset"})


});

