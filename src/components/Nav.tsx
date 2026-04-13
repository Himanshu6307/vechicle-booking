'use client'
import React, { useState } from 'react'
import { AnimatePresence, motion } from "motion/react"
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { Bike, Bus, CircleUser, CrossIcon, Menu, Truck, User, X } from 'lucide-react'
import { signOut } from 'next-auth/react'
import { setUserData } from '@/store/slices/userSlice'
import { TailSpin } from 'react-loader-spinner'
import { div } from 'motion/react-client'

function Nav({ onOpen }: { onOpen: () => void }) {

    const Links = ["Home", "Bookings", "Fleet", "FAQ", "Contact"]
    const pathname = usePathname();
    const { userData } = useSelector((state: RootState) => state.user)
    const [openDeatail, setopenDetail] = useState<boolean>(false)
    const [openHam, setopenHam] = useState<boolean>(false)
    const [loading, setLoading] = useState<boolean>(false)
    const dispatch = useDispatch<AppDispatch>()
    //   console.log("userData is",userData?.user?.name)


    const handleLogout = async () => {
        setLoading(true)
        const res = signOut();
        setopenDetail(false)
        dispatch(setUserData(null))
        setLoading(false)
    }

    return (
        <>
            <div className='fixed top-2 left-0 right-0 z-50'>
                <AnimatePresence>
                    {openHam && <>
                        <motion.div
                            initial={{ opacity: 0, y: "100%" }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: "-100%" }}
                            className='absolute h-screen w-screen inset-0 z-[9999] bg-black/50'>
                            <div className='w-full h-full relative  py-40'>
                                <X onClick={() => { setopenHam(false) }} size={30} color='white' className='absolute top-2.5 right-2.5' />
                                <div className=' w-full flex flex-col justify-center px-2 gap-2'>
                                    <AnimatePresence>
                                        {Links.map((i, index) => {
                                        let path: string;
                                        if (i === "Home") {
                                            path = "/"
                                        } else {
                                            path = "/" + i;
                                        }
                                        let active = false;
                                        if (pathname === path) {
                                            active = true;
                                        }
                                        return (
                                        <motion.div
                                             key={index}
                                            initial={{ opacity: 0, x: -200 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -200 }}
                                            transition={{ delay: index * 0.1 }}
                                            className={`w-full hover:bg-gray-200 box-border px-3 py-2 ${active ? "bg-gray-200" : "bg-gray-500"}`}>
                                            <Link  className={`text-[25px]  block w-full font-normal `} href={`${path}`}>
                                                {i}
                                            </Link>
                                        </motion.div>
                                        )
                                    })}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </motion.div>
                    </>}
                </AnimatePresence>
                <motion.div
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="py-2 px-4 w-[90%] max-w-7xl mx-auto rounded-4xl bg-zinc-800 flex justify-between items-center  ">
                    <Image
                        src="/logo.jpeg"
                        alt="Car Image"
                        width={70}
                        height={50}
                    />

                    <div className='sm:flex hidden justify-between items-center gap-3 md:gap-6'>
                        {Links.map((i, index) => {
                            let path: string;
                            if (i === "Home") {
                                path = "/"
                            } else {
                                path = "/" + i;
                            }
                            let active = false;
                            if (pathname === path) {
                                active = true;
                            }
                            return (<Link key={index} className={`text-[10px] md:text-[13px] font-light ${active ? "text-white" : "text-gray-400"}`} href={`${path}`}>
                                {i}
                            </Link>)
                        })}
                    </div>

                    {!userData ?
                        <div className='flex gap-2 justify-center items-center'>
                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                className='rounded-3xl hidden sm:block bg-black px-3 py-1 text-[10px] md:px-6 md:py-2 md:text-[15px] font-medium border-1 border-white' onClick={onOpen}>Login</motion.button>

                            <motion.button
                                whileTap={{ scale: 0.95 }}
                                className='rounded-3xl hidden sm:block bg-black px-3 py-1 text-[10px] md:px-6 md:py-2 md:text-[15px] font-medium border-1 border-white' onClick={onOpen}>Login</motion.button>
                        </div> :
                        <>

                            <div className='flex gap-2 justify-center items-center'>
                                <button onClick={() => { setopenDetail((prev) => !prev) }} className='w-10 font-extrabold h-10 rounded-full text-red-600 bg-black/50'>{userData?.user.name.charAt(0).toUpperCase()}</button>
                                <div className='flex sm:hidden '>
                                    <Menu onClick={() => { setopenHam((prev) => !prev) }} size={30} color='white' className='' />
                                </div>
                            </div>

                        </>}



                </motion.div>

                <AnimatePresence>
                    {openDeatail && <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className='absolute z-50 top-14 right-0 w-[300px] rounded-2xl shadow-xl border bg-white flex justify-center items-center'>

                        <div className='w-full relative p-4 flex flex-col gap-1'>
                            <X onClick={() => { setopenDetail(false) }} size={30} color='black' className='absolute top-2 right-2 ' />
                            <p className='font-semibold text-lg'>{userData?.user.name}</p>
                            <p className=' text-gray-400 uppercase text-xs'>{userData?.user.role}</p>
                            {userData?.user.role == "user" && <>
                                <div className='flex justify-center items-center  bg-white rounded-4xl'>
                                    <div className='flex justify-center items-center px-1'>
                                        <Truck size={30} color='white' className='bg-black rounded-full -mr-3 p-1' />
                                        <Bus size={28} color='white' className='bg-black rounded-full -mr-3 p-1' />
                                        <Bike size={26} color='white' className='bg-black rounded-full  p-1' />
                                    </div>
                                    <button className='px-6 w-full bg-black py-2 text-white rounded-4xl'>Add as a Partener</button>
                                </div>
                            </>}

                            <button disabled={loading} onClick={handleLogout} className='bg-black py-2 text-white rounded-4xl'>{loading ? (
                                <TailSpin height="30" width="30" color="white" />
                            ) : (
                                "Logout"
                            )}</button>
                        </div>

                        {/* <X onClick={()=>{setopenDetail(false)}} className='absolute top-1.5 right-2' size={30}/>
                      <div className='bg-black/50 rounded-4xl w-full px-12 py-1 text-white'>{userData?.user.name}</div>
                      <div className='bg-black/50 rounded-4xl w-full px-12 py-1 text-white'>{userData?.user.email}</div>

                      <button className='bg-black/50 rounded-4xl py-2 text-white'>Logout</button> */}

                    </motion.div>}
                </AnimatePresence>
            </div>
        </>
    )
}

export default Nav