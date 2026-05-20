import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchProducts = createAsyncThunk("products/fetchProducts",async()=> {
    const result = await axios.get('https://dummyjson.com/products?limit=40')

    //to send data to view page so that we don't have to do the api calling again over there
    localStorage.setItem("allProducts",JSON.stringify(result.data.products))
    return result.data.products
})

const productSlice = createSlice({
    name: "products",
    initialState: {
        allProducts: [],
        allDummyProducts: [],
        loading: false,
        error:""
    },
    reducers:{
        searchProducts:(state,action)=>{
            state.allProducts= state.allDummyProducts.filter(item=>item.title.toLowerCase().includes(action.payload))
        }

    },
    //To handle the asyncThunk we need extraReducers
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.fulfilled, (state,action)=>{
            state.allProducts = action.payload
            state.allDummyProducts = action.payload
            state.loading = false
            state.error = ""
        })
        builder.addCase(fetchProducts.pending, (state,action)=>{
            state.allProducts = action.payload
            state.loading = true
            state.error = ""
        })
        builder.addCase(fetchProducts.rejected, (state,action)=>{
            state.allProducts = action.payload
            state.loading = false
            state.error = "Api Failed"
        })
    }
})

export const{searchProducts} = productSlice.actions
export default productSlice.reducer 