import React, { useState } from "react";

export default function App() {
  const employees = [
    { name: "Aarav", department: "HR", salary: 45000 },
    { name: "Sneha", department: "IT", salary: 60000 },
    { name: "Rohan", department: "Finance", salary: 55000 },
  ];

  const [data, setData] = useState(employees);
  const [sort, setSort] = useState({ key: "", asc: true });

  const sortBy = (key) => {
    const asc = sort.key === key ? !sort.asc : true;
    const sorted = [...data].sort((a, b) =>
      a[key] > b[key] ? (asc ? 1 : -1) : a[key] < b[key] ? (asc ? -1 : 1) : 0
    );
    setData(sorted);
    setSort({ key, asc });
  };

  return (
    <table border="1" style={{ borderCollapse: "collapse", width: "60%", margin: "30px auto" }}>
      <thead style={{ background: "#cce6ff" }}>
        <tr>
          <th onClick={() => sortBy("name")}>Name</th>
          <th onClick={() => sortBy("department")}>Department</th>
          <th onClick={() => sortBy("salary")}>Salary</th>
        </tr>
      </thead>
      <tbody>
        {data.map((e, i) => (
          <tr key={i} style={{ background: i % 2 ? "#fff" : "#f2f2f2" }}>
            <td>{e.name}</td>
            <td>{e.department}</td>
            <td>₹{e.salary}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}