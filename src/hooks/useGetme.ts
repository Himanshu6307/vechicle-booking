"use client"

import { setUserData } from "@/store/slices/userSlice"
import { AppDispatch } from "@/store/store"
import axios from "axios"
import { useEffect } from "react"
import { useDispatch } from "react-redux"

const useGetme = (enabled: boolean) => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (!enabled) {
      console.log("user not authenticated");
      return;
    }

    const getUser = async () => {
      try {
        const res = await axios.get("/api/user/me",{withCredentials:true});
        dispatch(setUserData(res.data));
      } catch (error) {
        console.log("error in useGetme", error);
      }
    };

    getUser();
  }, [enabled, dispatch]); 
};

export default useGetme