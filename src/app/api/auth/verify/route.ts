import userModel from "@/models/user.models";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const { otp, email } = await req.json();
        if (!otp || !email) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            );
        }
        let user = await userModel.findOne({ email });
        if (!user) {
            return NextResponse.json(
                { error: "User not exist" },
                { status: 400 }
            );
        }
        if (user && user.isVerified) {
            return NextResponse.json(
                { error: "Email already verified" },
                { status: 400 }
            );
        }

        if (user.expiresAt < Date.now() || otp != user.otp) {
            return NextResponse.json(
                { error: "Otp expired send another" },
                { status: 400 }
            );
        }

        if (otp == user.otp) {
            user.isVerified = true;
            user.otp = undefined;
            user.expiresAt = undefined
            await user.save();
        }

        return NextResponse.json({ user }, { status: 200 });


    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });

    }
}