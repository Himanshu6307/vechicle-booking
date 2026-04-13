"use client"
import useGetme from "@/hooks/useGetme";
import { useSession } from "next-auth/react";

function Getme() {
  const {status}=useSession();
    console.log(status)
    useGetme(status=="authenticated");
    return null
}

export default Getme