import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: 0,
}

export const PostsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    
  },
})

// Action creators are generated for each case reducer function
export const {  } = PostsSlice.actions

export default PostsSlice.reducer