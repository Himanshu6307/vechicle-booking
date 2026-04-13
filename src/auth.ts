import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import connectDB from "./lib/db";
import bcrypt from "bcryptjs";
import userModel from "./models/user.models";
import Google from "next-auth/providers/google";

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                name: {
                    type: "string",
                    label: "Name",
                    placeholder: "Himanshu",
                },
                email: {
                    type: "email",
                    label: "Email",
                    placeholder: "johndoe@gmail.com",
                },
                password: {
                    type: "password",
                    label: "Password",
                    placeholder: "*****",
                },
            },

            authorize: async (credentials) => {
                try {
                    if (!credentials?.email || !credentials?.password) {
                        throw new Error("all field is required");
                    }
                    await connectDB();
                    const user = await userModel.findOne({ email: credentials.email });
                    if (!user) {
                        throw new Error("user oes not Exist");
                    }

                    const pass = await bcrypt.compare(credentials.password as string, user.password)
                    if (!pass) {
                        throw new Error("Invalid Credentials");
                    }
                    return {
                        id: user._id.toString(),
                        name: user.name,
                        email: user.email,
                        role: user.role
                    }
                } catch (error) {
                    throw new Error("internal server error")
                }
            }
        }),
        Google({
            clientId: process.env.AUTH_GOOGLE_ID!,
            clientSecret: process.env.AUTH_GOOGLE_SECRET!,
        })
    ],
   callbacks: {
     async signIn({user,account}){
        let dbUser;
        try {
            if(account?.provider==="google"){
                await connectDB();
                dbUser= await userModel.findOne({email:user.email});
                if(!dbUser){
                    dbUser=await userModel.create({
                        name:user.name,
                        email:user.email,
                        image:user.image
                    })
                }
                user.id=dbUser._id.toString();
                user.role=dbUser.role;
            }
            return true;
        } catch (error) {
            throw new Error("Internal server Error in google authentication");
        }
     },
    async jwt({ token, user }) {
        if (user) {
            token.name = user.name;
            token.email = user.email;
            token.role = user.role;
            token.id = user.id?.toString();
        }
        return token;
    },
    async session({ session, token }) {
      if (session.user) {
            session.user.id = token.id as string;
            session.user.name = token.name as string;
            session.user.email = token.email as string;
            session.user.role = token.role as string;
        }
        return session;
    },
},
pages:{
    signIn:"/auth/signin",
    error:"/auth/signin"
},
session:{
    strategy:"jwt",
    maxAge:7*24*60*60
},
secret:process.env.AUTH_SECRET
})