'use client'
import React, { useState } from 'react'
import { Lock, Mail, UserRoundPen, X } from "lucide-react"
import { motion, AnimatePresence, easeOut } from "framer-motion"
import Image from 'next/image'
import axios from 'axios'
import { TailSpin } from 'react-loader-spinner'
import { signIn, useSession } from 'next-auth/react'

type Open = {
    open: boolean,
    onClose: () => void
}
type Otp = "SignUp" | "Login" | "Otp"

function AuthModel({ open, onClose }: Open) {

    const [auth, setAuth] = useState<Otp>("Login")
    const [loading, setLoading] = useState(false)
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState(false)
    const { data, status } = useSession()
    const [otp, setOtp] = useState(["", "", "", "", "", ""])

    const Register = async () => {
        if (name == "" || email == "" || password == "") {
            setError(true);
            setTimeout(() => setError(false), 2000)
            return
        }
        try {
            setLoading(true);
            const res = await axios.post("/api/auth/register", { name, email, password });
            setAuth("Otp")
            setLoading(false);
        } catch (error) {
            setLoading(false);
        }
    }

    const Login = async () => {
        setLoading(true)
        const res = await signIn("credentials", {
            redirect: false,
            email,
            password,
        })

         console.log(data)
        if(status==="authenticated"){
            setLoading(false)
            onClose()
        }
        else if (res?.ok) {
            setLoading(false)
            onClose()
        } else {
            setLoading(false)
        }
    }

    const Google = async () => {
        await signIn("google")
    }

    const changeOtp = (i: number, value: string): void => {

    if (!/^[0-9]?$/.test(value)) return;

    let updated = [...otp];
    updated[i] = value;
    setOtp(updated);

    let element = document.getElementById(`otp-${i + 1}`) as HTMLInputElement | null;

    if (value && i < otp.length - 1) {
        element?.focus();
    }

    if (!value && i > 0) {
        (document.getElementById(`otp-${i-1}`) as HTMLInputElement | null)?.focus();
    }
}

 const handleVerify=async()=>{
    setLoading(true);
    const bool=otp.some((items)=>{return items==""})
    if(bool){
        console.log("All fields of otp is required")
        return 
    }
    try {
      const res = await axios.post("/api/auth/verify",{otp:otp.join(""),email});
    console.log(res.data)
    setLoading(false)
    setAuth("Login")
    } catch (error) {
        setLoading(false)
    }
 }

 

    return (
        <AnimatePresence>
            {open && (
                <div className='absolute px-4 inset-0 w-full h-screen flex justify-center items-center bg-black/80 backdrop-blur-[5px] z-[100]'>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 40 }}
                        transition={{ duration: 0.1, ease: easeOut }}
                        className={`relative ${error ? "border-3 border-red-700" : ""} w-full max-w-[400px] bg-white rounded-3xl px-4 py-6 flex flex-col gap-2 justify-center items-center overflow-hidden`}>

                        <div className='flex flex-col justify-center items-center'>
                            <h1 className='font-extrabold text-black text-3xl'>RYDEX</h1>
                            <p className='text-gray-400 text-[13px]'>Premium Vehicle Booking</p>
                        </div>

                        <div onClick={Google} className='w-full rounded-2xl border border-black flex justify-center py-2 items-center text-sm font-bold text-black gap-2'>
                            <Image src="/google.png" alt="Google Image" width={24} height={24} />
                            Continue With Google
                        </div>

                        {error ? (
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.2, ease: easeOut }}
                                className='text-black mt-2 text-[14px] text-red-700'>
                                All fields are required
                            </motion.p>
                        ) : (
                            <div className='mt-4 flex justify-center items-center gap-1 w-full text-black'>
                                <div className='w-[45%] h-[1px] bg-black'></div>
                                OR
                                <div className='w-[45%] h-[1px] bg-black'></div>
                            </div>
                        )}

                        <X className={`absolute ${error ? "bg-red-700" : "bg-black"} rounded-full p-2 top-1 right-3`} size={30} color="white" onClick={onClose} />

                        {auth === "SignUp" && (
                            <motion.div
                                key="signup"
                                initial={{ x: -100 }}
                                animate={{ x: 0 }}
                                transition={{ duration: 0.2, ease: easeOut }}
                                className='relative w-full bg-white px-4 py-6 flex flex-col gap-2 justify-center items-center'>

                                <div className='flex items-center w-full gap-3 border border-black rounded-2xl px-4 py-2 mt-2'>
                                    <UserRoundPen size={18} color="black" />
                                    <input value={name} onChange={(e) => setName(e.target.value)} className='outline-none border-none text-black placeholder-black' type="text" placeholder='Enter Name' />
                                </div>

                                <div className='mt-2 flex items-center w-full gap-3 border text-black border-black rounded-2xl px-4 py-2'>
                                    <Mail size={18} color="black" />
                                    <input value={email} onChange={(e) => setEmail(e.target.value)} className='outline-none border-none text-black placeholder-black' type="email" placeholder='Enter Email' />
                                </div>

                                <div className='mt-2 flex items-center w-full gap-3 border border-black rounded-2xl px-4 py-2'>
                                    <Lock size={18} color="black" />
                                    <input value={password} onChange={(e) => setPassword(e.target.value)} className='outline-none border-none text-black placeholder-black' type="password" placeholder='Enter Password' />
                                </div>

                                <p onClick={() => setAuth("Login")} className='cursor-pointer underline text-black text-[14px]'>Already have an account</p>

                                <motion.button onClick={Register} disabled={loading} whileTap={{ scale: 0.9 }} className='w-full bg-black text-white py-2 flex items-center justify-center text-lg font-medium rounded-2xl'>
                                    {loading ? <TailSpin height="30" width="30" color="white" /> : "Verify Email"}
                                </motion.button>

                            </motion.div>
                        )}

                        {auth === "Login" && (
                            <motion.div
                                key="login"
                                initial={{ x: 100 }}
                                animate={{ x: 0 }}
                                transition={{ duration: 0.2, ease: easeOut }}
                                className='relative w-full bg-white px-4 py-6 flex flex-col gap-2 justify-center items-center'>

                                <div className='mt-4 text-lg w-full font-semibold text-black flex justify-start items-center'>
                                    Welcome Back
                                </div>

                                <div className='mt-2 flex items-center w-full gap-3 border text-black border-black rounded-2xl px-4 py-2'>
                                    <Mail size={18} color="black" />
                                    <input value={email} onChange={(e) => setEmail(e.target.value)} className='outline-none border-none text-black placeholder-black' type="email" placeholder='Enter Email' />
                                </div>

                                <div className='mt-2 flex items-center w-full gap-3 border border-black rounded-2xl px-4 py-2'>
                                    <Lock size={18} color="black" />
                                    <input value={password} onChange={(e) => setPassword(e.target.value)} className='outline-none border-none text-black placeholder-black' type="password" placeholder='Enter Password' />
                                </div>

                                <p onClick={() => setAuth("SignUp")} className='cursor-pointer underline text-black text-[14px]'>Don't have an account</p>

                                <motion.button onClick={Login} whileTap={{ scale: 0.9 }} className='w-full bg-black text-white py-2 flex items-center justify-center text-lg font-medium rounded-2xl'>
                                    {loading ? <TailSpin height="30" width="30" color="white" /> : "Login"}
                                </motion.button>

                            </motion.div>
                        )}

                        {auth === "Otp" && (
                            <motion.div
                                key="otp"
                                initial={{ x: 100 }}
                                animate={{ x: 0 }}
                                transition={{ duration: 0.2, ease: easeOut }}
                                className='relative w-full bg-white px-4 py-6 flex flex-col gap-4 justify-center items-center'>

                                <div className='flex gap-2 justify-center items-center w-full'>
                                    {otp.map((digit, i) => (
                                        <>
                                         <input
                                            key={i}
                                            id={`otp-${i}`}
                                            type="text"
                                            inputMode="numeric"
                                            maxLength={1}
                                            value={digit}
                                            onChange={(e) => changeOtp(i, e.target.value)}
                                            className='w-10 h-12 sm:w-12 sm:h-14 text-center text-black text-lg font-bold border border-black rounded-lg outline-none focus:border-blue-500'
                                        />
                                        </>
                                    ))}
                                </div>

                                <motion.button
                                  onClick={handleVerify}
                                  disabled={loading}
                                    whileTap={{ scale: 0.9 }}
                                    className='w-full bg-black text-white py-2 flex items-center justify-center text-lg font-medium rounded-2xl'
                                >
                                    {loading ? (
                                        <TailSpin height="30" width="30" color="white" />
                                    ) : (
                                        "Verify and Create Account"
                                    )}
                                </motion.button>

                            </motion.div>
                        )}

                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}

export default AuthModel