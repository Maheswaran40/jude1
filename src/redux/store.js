import { configureStore } from "@reduxjs/toolkit";
import cartSlidereduer from "./cartSlice"

export const store = configureStore({
   reducer:{
     cartt : cartSlidereduer 
   }
})