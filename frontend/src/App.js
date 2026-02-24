import React, { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/data")
      .then(res => res.json())
      .then(data => {
        console.log(data);
        setData(data);
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>MERN Internship Task 1</h1>

      {data.map((item) => (
        <div key={item._id}>
          <h3>{item.name}</h3>
          <p>{item.message}</p>
        </div>
      ))}
    </div>
  );
}

export default App;