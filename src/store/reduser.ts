import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { IToDoItem } from 'shared/types'

interface InitialState {
    list: IToDoItem[];
    deletedIdList: number[];
}

const initialState: InitialState = {
    list: [],
    deletedIdList: []
}

export const toDoSlice = createSlice({
  name: 'toDo',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<Pick<IToDoItem, "content">>) {
        state.list.push({
            content: action.payload.content,
            id: state.deletedIdList.length !== 0 ? state.deletedIdList.pop()! : state.list.length,
            checked: false,
        })
    },
    deleteItem(state, action: PayloadAction<Pick<IToDoItem, "id">>) {
        state.deletedIdList.push(action.payload.id)
        state.list = state.list.filter(item => item.id !== action.payload.id)
    },
    editContent(state, action: PayloadAction<IToDoItem>) {
        const changingTask = state.list.find(item => item.id === action.payload.id)
        if (changingTask) {
            changingTask.content = action.payload.content
            changingTask.checked = action.payload.checked

        }
    },
  },
})

export const { addItem, deleteItem, editContent } = toDoSlice.actions
export const toDoReduser = toDoSlice.reducer
export type ToDoState = ReturnType<typeof toDoReduser>
export type ToDoActions = ReturnType<typeof toDoSlice.actions[keyof typeof toDoSlice.actions]>;