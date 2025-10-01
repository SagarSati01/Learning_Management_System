import { createTransport } from "nodemailer";

const sendMail = async (email, subject, data) => {
    const transport = createTransport({
        host: "smtp.gmail.com",
        port: 465,
        auth: {
            user: process.env.Gmail,
            pass: process.env.Password,
        },
    })

    const html = `<!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>OTP Verification</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                margin: 0;
                padding: 0;
                display: flex;
                justify-content: center;
                align-items: center;
                
            }
            .container {
                background-color: #fff;
                padding: 20px;
                border-radius: 8px;
                box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                text-align: center;
            }
            h1 {
                color: red;
            }
            p {
                margin-bottom: 20px;
                color: #666;
            }
            .otp {
                font-size: 36px;
                color: #7b68ee; /* Purple text */
                margin-bottom: 30px;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>OTP Verification</h1>
            <p>Hello ${data.name} your (One-Time Password) for your account verification is.</p>
            <p class="otp">${data.otp}</p> 
        </div>

        <!-- Plain text section -->  
        <div class="plain-text">
            Hello ${data.name}, your OTP is: ${data.otp}
        </div>
    </body>
    </html>
    `;

    await transport.sendMail({
        from: process.env.Gmail,
        to: email,
        subject,
        text:`Hello ${data.name},your OTP for account verification is: ${data.otp}`,
        html,
    });
};

export default sendMail;

export const sendVerifyMail =async(email,subject,data)=>{
  const transport = createTransport({
        host: "smtp.gmail.com",
        port: 465,
        auth: {
            user: process.env.Gmail,
            pass: process.env.Password,
        },
    })
    const html = `
          <h2>Welcome to SS LEARNX 🎉</h2>
          <p>Hi <b>${data.name}</b>,</p>
          <p>Your account has been successfully registered and verified.</p>
          <p>You can now log in and start learning 🚀</p>
        `;
    await transport.sendMail({
        from:process.env.Gmail,
        to:data.email,
        subject,
        text:`hello ${data.name} , Welcome to SS LearnX - a Learning Management System`,
        html,
    })
};


export const sendForgotMail=async(subject,data)=>{
    const transport=createTransport({
        host:"smtp.gmail.com",
        port:465,
        auth:{
            user:process.env.Gmail,
            pass:process.env.Password,
        },
    });

    const resetLink = `${process.env.frontendurl}/reset-password/${data.token}`;

    const html = `<!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Reset Your Password (expires in 5 minutes) </title>
          <style>
            body {
              font-family: Arial, sans-serif;
              background-color: #f3f3f3;
              margin: 0;
              padding: 0;
            }
            .container {
              background-color: #ffffff;
              padding: 20px;
              margin: 20px auto;
              border-radius: 8px;
              box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
              max-width: 600px;
            }
            h1 {
              color: #5a2d82;
            }
            p {
              color: #666666;
            }
            .button {
              display: inline-block;
              padding: 15px 25px;
              margin: 20px 0;
              background-color: #5a2d82;
              color: #fff;
              text-decoration: none;
              border-radius: 4px;
              font-size: 16px;
            }
            .footer {
              margin-top: 20px;
              color: #999999;
              text-align: center;
            }
            .footer a {
              color: #5a2d82;
              text-decoration: none;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>Reset Your Password</h1>
            <p>Hello,</p>
            <p>You have requested to reset your password. Please click the button below to reset your password.</p>
            <a href="${process.env.frontendurl}/reset-password/${data.token}" >
               Reset Password
            </a>
            <p>If you did not request this, please ignore this email.</p>
            <div class="footer">
              <p>Thank you,<br>SS LEARNX </p>
              <p><a href="#">SS_LEARNX-LMS.com</a></p>
            </div>
          </div>
        </body>
        </html>
        `;

    const text=`Hello,
    You requested to reset your password.

    Click the link below to reset:
    ${resetLink}
    
    `;
    
    
    await transport.sendMail({
        from:process.env.Gmail,
        to:data.email,
        subject,
        text,
        html,
    })

}
