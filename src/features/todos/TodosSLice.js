import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const axiosTodos = createAsyncThunk(
    'todos/fetchTodos',
    async () => {
        const response = await axios.get('https://jsonplaceholder.typicode.com/todos?_limit=10');
        return response.data;
    }
);

const todosSlice = createSlice({
    name: 'todos',
    initialState: {
        todos: [],
        status: 'idle',
        error: null
    },
    reducers: {
        setTodo: (state, action) => {
            state.todos = action.payload;
        },
        toggleTodo: (state, action) => {
            const todo = state.todos.find(todo => todo.id === action.payload);
            if(todo){
                todo.completed = !todo.completed;
            }
        },
        addTodo: (state, action) => {
            const newTodo = {
                id: Date.now(),
                title: action.payload.title,
                completed: false,
                userId: 1,
            };
            state.todos.unshift(newTodo);
        },
    },
    extraReducers: builder => {
        builder
            .addCase(axiosTodos.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(axiosTodos.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.todos = action.payload;
            })
            .addCase(axiosTodos.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            });
    }
});

export const { addTodo,toggleTodo,setTodo } = todosSlice.actions;
export default todosSlice.reducer;
