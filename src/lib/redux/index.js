import { configureStore } from "@reduxjs/toolkit";
import userSetting from "./userSetting";
import userSlice from "./userSetting";
export default configureStore({
    reducer:{
        userSlice,
        userSetting
    }
});