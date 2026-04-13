'use client'
import React from 'react'
import { motion } from "motion/react"
import { BikeIcon, BusIcon, CarIcon, TrainIcon } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

function HeroSection({onOpen}:{onOpen:()=>void}) {
  const {status,data}=useSession()
  const router=useRouter()
  const {userData}=useSelector((state:RootState)=>state.user)

  const handleBook=()=>{
     if(userData){
        router.push("/bookVehicle")
     }else{
        onOpen()
     }
  }


    return (
        <div className='relative min-h-screen'>
             
            <div className='absolute inset-0 bg-cover bg-center ' style={{ backgroundImage: "url('/heroImage.jpg')" }} />
            <div className='absolute inset-0 bg-black/50 ' />
            <div className='relative z-10 h-screen w-full flex gap-2  flex-col justify-center items-center'>
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className='font-bold text-center text-4xl md:text-6xl tracking-tight text-white '>Book Any Vehicle</motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className='font-medium text-center text-[15px] md:text-[16px]  text-gray-300 '>From daily rides to heavy transport - all in one platform</motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}

                    className="flex gap-8 px-3">
                    <BikeIcon size={37} color='white' />
                    <CarIcon size={37} color='white' />
                    <BusIcon size={37} color='white' />
                    <TrainIcon size={37} color='white' />
                </motion.div>

                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className='rounded-3xl text-black bg-white px-6 py-2 text-[15px] font-semibold border-1 border-black mt-3' onClick={handleBook}>Book Now</motion.button>
            </div>

         
        </div>
    )
}

export default HeroSection