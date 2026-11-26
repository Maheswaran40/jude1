import { createSlice } from "@reduxjs/toolkit";


const cartSlice = createSlice({
    name : "cart",
    initialState : [],
    reducers:{
        addItems(state,action){
            state.push(action.payload)
        },
        removeItem(state,action){
            let newProduct = state.filter((v)=> v.id !== action.payload)
            return newProduct
        }
        
    }
})


export default cartSlice.reducer

export let {addItems,removeItem} = cartSlice.actions