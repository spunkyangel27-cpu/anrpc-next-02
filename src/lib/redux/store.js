import { configureStore } from "@reduxjs/toolkit";
import cartReducer from './cartReducer';


configureStore({
    reducer:{
        cartReducer,
    }
})