import mongoose, { Document } from "mongoose"

export interface IUser extends Document {
    name: string,
    email: string,
    password: string,
    image?: string,
    role:"user" | "admin" | "partner",
    isVerified?:boolean,
    otp?:string,
    expiresAt?:Date
}

const userSchema = new mongoose.Schema<IUser>({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique:true
    },
    role:{
        type:String,
        default:"user",
        enum:["user","admin","partner"]
    },
    password: {
        type: String,
    },
    image: {
        type: String
    },
    isVerified:{
        type:Boolean,
        default:false
    },
    otp:{
        type:String
    },
    expiresAt:{
        type:Date
    }
}, { timestamps: true })

const userModel = mongoose.models.User || mongoose.model("User", userSchema)
export default userModel