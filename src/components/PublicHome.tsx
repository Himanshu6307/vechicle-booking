import React, { useState } from 'react'
import HeroSection from './HeroSection'
import VechicleSlider from './VechicleSlider'
import AuthModel from './AuthModel'
import Nav from './Nav'

function PublicHome() {

       const [open,setOpen]= useState<boolean>(false)

    return (

        <>
            <Nav onOpen={()=>setOpen(true)}/>
            <HeroSection onOpen={()=>setOpen(true)} />
            <VechicleSlider />
            <AuthModel open={open} onClose={()=>setOpen(false)} />
        </>

    )
}

export default PublicHome