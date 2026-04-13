import { IUser } from "@/models/user.models";
import { createSlice } from "@reduxjs/toolkit";

interface Iuser{
    userData:IUser | null
}

let initialState:Iuser= {userData:null}

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserData: (state,action) => {
      state.userData=action.payload;
    },
  
  },
});

export const { setUserData} = userSlice.actions;
export default userSlice.reducer;