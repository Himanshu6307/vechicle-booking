'use client'
import Footer from '@/components/Footer'
// import Nav from '@/components/Nav'
import PublicHome from '@/components/PublicHome'
import React, { useState } from 'react'

function page() {
  return (
    <div className='min-h-screen bg-black width-full'>
       {/* <Nav/> */}
        
       <PublicHome/>
       <Footer/>
    </div>
  )
}

export default page