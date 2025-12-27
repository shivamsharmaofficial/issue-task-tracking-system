import React from "react";

function Dashboard() {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Task Dashboard</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Title</th>
            <th>Status</th>
            <th>Priority</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Fix Login Bug</td>
            <td>OPEN</td>
            <td>HIGH</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
