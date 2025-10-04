import { configureStore } from "@reduxjs/toolkit";
import counterReducer from '../features/counter/counterSlice'
import usersReducer from '../features/users/UsersSlice'
import todosReducer from '../features/todos/todosSlice';



export const store = configureStore({
    reducer: {
        counterReducer,
        usersReducer,
        todosReducer
    }   
})