import React, { useState } from "react";

function App() {
  // Sample student data (can be long)
  const students = [
    { name: "Keerthi",  roll: "101" },
    { name: "Nikitha ",    roll: "102" },
    { name: "Hari ",  roll: "103" },
    { name: "Priya ", roll: "104" },
    { name: "Hani",  roll: "105" },
    // add more students as needed...
  ];

  const [query, setQuery] = useState("");

  // filter students by name or roll (case-insensitive for name)
  const filtered = students.filter(stu => {
    const q = query.trim().toLowerCase();
    return (
      stu.roll.includes(q) ||
      stu.name.toLowerCase().includes(q)
    );
  });

  return (
    <div className="app-container">
      <h2>Student List – Live Search</h2>
      <input
        type="text"
        className="search-box"
        placeholder="Search by Name or Roll No"
        value={query}
        onChange={e => setQuery(e.target.value)}
      />

      <ul className="student-list">
        {filtered.map((stu, idx) => (
          <li key={stu.roll + "-" + idx}>
            {stu.roll} – {stu.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
