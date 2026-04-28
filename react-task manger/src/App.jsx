import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

function App() {
  return (
    <div className="app-container">
      <h1>React Task Manager</h1>

      <section className="input-section">
        <TaskInput />
      </section>

      <hr />

      <section className="list-section">
        <h2>Your Tasks</h2>
        <TaskList />
      </section>
    </div>
  );
}

export default App;
