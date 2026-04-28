import { createSlice } from "@reduxjs/toolkit";
const savedTask = JSON.parse(localStorage.getItem("tasks")) || [];
export const taskSlice = createSlice({
  name: "tasks",
  initialState: { items: savedTask, filter: "All" },
  reducers: {
    addTask: (state, action) => {
      state.items.push(action.payload);
      localStorage.setItem("tasks", JSON.stringify(state.items));
    },
    deleteTask: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      localStorage.setItem("tasks", JSON.stringify(state.items));
    },
    toggleComplete: (state, action) => {
      const task = state.items.find((t) => t.id === action.payload);
      if (task) task.completed = !task.completed;
      localStorage.setItem("tasks", JSON.stringify(state.items));
    },
    editTask: (state, action) => {
      const index = state.items.findIndex((t) => t.id === action.payload);
      localStorage.setItem("tasks", JSON.stringify(state.items));
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});
export const { addTask, deleteTask, toggleComplete, editTask, setFilter } =
  taskSlice.actions;
export default taskSlice.reducer;
