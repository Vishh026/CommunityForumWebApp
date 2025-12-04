import {configureStore} from "@reduxjs/toolkit"
import postSlice from "./reducers/PostsSlice"

const store = configureStore({
    reducer: {
        post: postSlice
    }
})

export default store;