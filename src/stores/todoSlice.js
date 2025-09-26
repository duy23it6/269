import { createSlice } from "@reduxjs/toolkit";

const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];

let id = savedTodos.length ? Math.max(...savedTodos.map(t => t.id)) + 1 : 1;

const todoSlice = createSlice({
  name: "todos",
  initialState: savedTodos,
  reducers: {
    addTodo: {
      reducer: (state, action) => {
        state.push(action.payload);
        localStorage.setItem("todos", JSON.stringify(state));
      },
      prepare: (title, content, email) => ({
        payload: {
          id: id++,
          title,
          content,
          status: false,
          owner: email, 
        },
      }),
    },
    toggleStatus: (state, action) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) {
        todo.status = !todo.status;
        localStorage.setItem("todos", JSON.stringify(state));
      }
    },
    deleteTodo: (state, action) => {
      const newState = state.filter((t) => t.id !== action.payload);
      localStorage.setItem("todos", JSON.stringify(newState));
      return newState;
    },
  },
});

export const { addTodo, toggleStatus, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;
