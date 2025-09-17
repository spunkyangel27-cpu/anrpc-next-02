import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name:'userSlice',
    intialStateL:{
        user: null,
        loggedin:false
    },
    reducers:{
        loginUser:function(state, action){
            console.log('')
        },
        logoutUser: function(){},
        updateUser: function(){}
    }
});
export default userSlice.reducer;
export const { loginUser, logoutUser, updateUser}= userSlice.actions;