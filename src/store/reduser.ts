import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { IToDoItem } from 'shared/types'

interface InitialState {
    list: IToDoItem[]
}

const initialState:InitialState = {
    list: []
}

const toDoSlice = createSlice({
  name: 'toDo',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<IToDoItem>) {
        state.list.push(action.payload)
    },
    deleteItem(state, action: PayloadAction<Pick<IToDoItem, "id">>) {
        state.list = state.list.filter(item => item.id !== action.payload.id)
    },
  },
})

export const { addItem, deleteItem } = toDoSlice.actions
export const toDoReduser = toDoSlice.reducer
