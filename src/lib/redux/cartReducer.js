import { createSlice } from "@reduxjs/toolkit";

const cartReducer = createSlice({
    name: 'cartReducer',
    intialState: {
        items: [],
        checkedOut: false
    },
    reducers: {
        addItem: function (state, action) { }
    }
});
export default cartReducer.reducer;