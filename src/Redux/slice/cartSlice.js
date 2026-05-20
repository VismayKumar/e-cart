import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: [],
    reducers:{
        addToCart:(state,action) => {
            const existingProduct = state.find(item=>item.id == action.payload.id);
            if(existingProduct){
                existingProduct.quantity++;
                existingProduct.totalPrice = existingProduct.price * existingProduct.quantity;
                state = [existingProduct]
            }else{
                state.push({...action.payload,quantity:1,totalPrice:action.payload.price})
            }
            
        },
        incrementCart:(state,action) => {
            const existingProduct = state.find(item=>item.id == action.payload.id);
            if(existingProduct){
                existingProduct.quantity++;
                existingProduct.totalPrice = existingProduct.price * existingProduct.quantity;
            }   
        },
        decrementCart:(state,action) => {
            const existingProduct = state.find(item=>item.id == action.payload);
            if(existingProduct && existingProduct.quantity>1){
                existingProduct.quantity--;
                existingProduct.totalPrice = existingProduct.price * existingProduct.quantity;
            }   
        },
        removeFromCart:(state,action) => {
            return state = state.filter(item=>item.id != action.payload.id)
        },
        emptyCart:(state) => {
            return state = [];
        }

    }
})

export const{addToCart,incrementCart,decrementCart,removeFromCart,emptyCart} = cartSlice.actions
export default cartSlice.reducer