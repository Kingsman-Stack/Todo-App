import { useState } from "react";

function TaskItem({ task, deleteTask, toggleTask, editTask }) {
  const [editing, setEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const saveEdit = () => {
    editTask(task.id, newText);
    setEditing(false);
  };

  return (
    <li className={`task ${task.completed ? "done" : ""}`}>
      {editing ? (
        <input
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <span onClick={() => toggleTask(task.id)}>{task.text}</span>
      )}

      <div className="actions">
        {editing ? (
          <button onClick={saveEdit}>Save</button>
        ) : (
          <button onClick={() => setEditing(true)}>Edit</button>
        )}
        <button onClick={() => deleteTask(task.id)}>Delete</button>
      </div>
    </li>
  );
}

export default TaskItem;
