import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  toggleComplete,
  deleteTask,
  editTask,
  setFilter,
} from "../redux/taskSlice";

export default function TaskList() {
  const { items, filter } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const filteredTasks = items.filter((task) => {
    return filter === "All" ? true : task.priority === filter;
  });
  return (
    <div>
      <div>
        <button onClick={() => dispatch(setFilter("All"))}>All</button>
        <button onClick={() => dispatch(setFilter("High"))}>High</button>
        <button onClick={() => dispatch(setFilter("Medium"))}>Medium</button>
        <button onClick={() => dispatch(setFilter("Low"))}>Low</button>
      </div>

      <ul>
        {filteredTasks.map((task) => (
          <li key={task.id}>
            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              {task.title} ({task.priority})
            </span>
            <button onClick={() => dispatch(toggleComplete(task.id))}>
              Done
            </button>
            <button onClick={() => dispatch(deleteTask(task.id))}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
