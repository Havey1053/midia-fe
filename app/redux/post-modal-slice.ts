import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Post } from '~/lib/graphql-types'

interface PostModalState {
  isOpen: boolean
  selectedIndex: number
}

const initialState: PostModalState = {
  isOpen: false,
  selectedIndex: 0
}

export const postModalSlice = createSlice({
  name: 'postModal',
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<{ selectedIndex: number }>) => {
      state.isOpen = true
      state.selectedIndex = action.payload.selectedIndex
    },
    closeModal: (state) => {
      state.isOpen = false
    },
    setSelectedIndex: (state, action: PayloadAction<number>) => {
      state.selectedIndex = action.payload
    }
  }
})

export const { openModal, closeModal, setSelectedIndex } =
  postModalSlice.actions

export default postModalSlice.reducer
