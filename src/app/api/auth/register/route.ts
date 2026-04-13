import connectDB from "@/lib/db";
import { sendEmail } from "@/lib/mail";
import userModel from "@/models/user.models";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const { name, email, password } = await req.json();

        if (!name || !email || !password) {
            return NextResponse.json(
                { error: "User already exists" },
                { status: 400 }
            );
        }

        

        await connectDB();

        let user = await userModel.findOne({ email });
        
        if (user && user.isVerified) {
            return NextResponse.json(
                { error: "User already exists" },
                { status: 400 }
            );
        }

        const hashedPass = await bcrypt.hash(password, 10);
        const otp=Math.floor(100000+Math.random()*900000).toString()
         
        if(user && !user.isVerified){
            user.email=email;
            user.password=hashedPass;
            user.otp=otp;
            user.expiresAt=Date.now()+10*60*60*1000
             await user.save()
        }else{
          user = await userModel.create({ name, email, password: hashedPass,otp:otp,expiresAt:new Date(Date.now()+10*60*1000)});
        }

        await sendEmail(email,"Your OTP For Verify Your EmailId",`<h2>Your Email Verification Otp is <strong>${otp}</strong></h2>`)


        return NextResponse.json({ user }, { status: 200 });


    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}