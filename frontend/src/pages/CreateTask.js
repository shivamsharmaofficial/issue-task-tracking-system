import React from "react";

function CreateTask() {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Create Task</h2>

      <form>
        <div>
          <label>Title</label><br />
          <input type="text" />
        </div>

        <br />

        <div>
          <label>Status</label><br />
          <select>
            <option>OPEN</option>
            <option>IN_PROGRESS</option>
            <option>DONE</option>
          </select>
        </div>

        <br />

        <div>
          <label>Priority</label><br />
          <select>
            <option>LOW</option>
            <option>MEDIUM</option>
            <option>HIGH</option>
          </select>
        </div>

        <br />

        <button type="submit">Create</button>
      </form>
    </div>
  );
}

export default CreateTask;
