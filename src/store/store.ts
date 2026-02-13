import { configureStore } from "@reduxjs/toolkit";
import { toDoReduser } from "./reduser";
import { loadToDoState } from "lib/hooks";

const savedToDoState = loadToDoState();

const preloadedState = savedToDoState 
  ? { toDo: savedToDoState }
  : undefined;

export const store = configureStore({
  reducer: {
    toDo: toDoReduser,
  },
  preloadedState
})

// 👇 Правильный RootState
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;