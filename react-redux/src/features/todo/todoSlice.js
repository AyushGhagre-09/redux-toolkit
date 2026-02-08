import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos: [{ id: 1, text: "hello world" }]
}


export const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const newTodo = { id: nanoid(), text: action.payload };
            state.todos.push(newTodo);
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload);
        },
        editTodo: (state, action) => {
            const { id, text } = action.payload;
            const todo = state.todos.find((t) => t.id === id);
            if (todo) {
                todo.text = text;
            }
        }

    }
})

export const { addTodo, removeTodo,editTodo } = todoSlice.actions;

export default todoSlice.reducer;