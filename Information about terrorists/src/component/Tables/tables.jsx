import React from "react";
import "./tables.css";

function Tables() {
  return (
    <div className="table-qontainer">
      <table className="table1">
        <tr className="title">
          <div className="part1">
            <th>Name</th>
            <th>Organization</th>
            <th>Attacks</th>
          <th className="status">Status</th>
          <th className="summary">Summary</th>
          </div>
        </tr>
        <tr>
          <td>Alfreds Futterkiste</td>
          <td>Maria Anders</td>
          <td>Germany</td>
        </tr>
        <tr>
          <td>Centro comercial Moctezuma</td>
          <td>Francisco Chang</td>
          <td>Mexico</td>
        </tr>
      </table>
    </div>
  );
}

export default Tables;
