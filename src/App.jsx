// import { useEffect, useState } from "react";

// function App() {
//   const [name, setName] = useState("");

//   useEffect(() => {
//     const savedName = localStorage.getItem("name");

//     if (savedName) {
//       setName(savedName);
//     }
//   }, []);

//   const saveName = () => {
//     localStorage.setItem("name", name);
//     alert("Saved in LS");
//   };

//   const clearName = () => {
//     localStorage.removeItem("name");
//     setName("");
//   };
//   return (
//     <div>
//       <h2>Local/Session Storage Data</h2>
//       <input
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         placeholder="Enter Name"
//       />
//       <button onClick={saveName}>Save</button>
//       <button onClick={clearName}>Clear Name</button>
//     </div>
//   );
// }
// export default App;



import { useEffect, useState } from "react";

function App() {
  const [name, setName] = useState("");

  useEffect(() => {
    const savedName = sessionStorage.getItem("name");

    if (savedName) {
      setName(savedName);
    }
  }, []);

  const saveName = () => {
    sessionStorage.setItem("name", name);
    alert("Saved in SS");
  };

  const clearName = () => {
    sessionStorage.removeItem("name");
    setName("");
  };

  return (
    <div>
      <h2>Session Storage Data</h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter Name"
      />

      <button onClick={saveName}>Save</button>
      <button onClick={clearName}>Clear Name</button>
    </div>
  );
}

export default App;

