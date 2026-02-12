import { configureStore } from "@reduxjs/toolkit";
import { toDoReduser } from "./reduser";

const store = configureStore({
    reducer: toDoReduser,

})
export type RootState = ReturnType<typeof store.getState>;
export default store