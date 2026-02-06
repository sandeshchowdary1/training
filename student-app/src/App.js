// // function App() {

// // const studentName = "SANDESH";

// // const marks = 85;

// // return (

// // <div>

// // <h1>Student Details</h1>

// // <p>Name: {studentName}</p>

// // <p>Marks: {marks}</p>

// // <p>Status: {marks >= 50? "Pass": "Fail"}</p>

// // </div>
// // );
// // }
// // export default App;

// import React from 'react';

// // Using Arrow Functions for a cleaner look
// const Student = ({ name, marks }) => {
//   return (
//     <div>
//       <p>Name: {name}</p>
//       <p>Marks: {marks}</p>
//       <p>Status: {marks >= 50 ? "Pass" : "Fail"}</p>
//     </div>
//   );
// };

// const Parent = () => {
//   return <Student name="Sandesh" marks={85} />;
// };

// const App = () => {
//   return (
//     <div>
//       <h1>Parent Component</h1>
//       <Parent />
//     </div>
//   );
// };

// export default App;
// import { useState } from "react";
// function App() {
//   const [Name] = useState("Nandasai");
//   const [Age] = useState(21);
//   const [Course] = useState("B.Tech-CSE-DS");
//   const [Batch] = useState("2023-2027");
//   return (
//     <div className="App">
//       <h1>Student Details</h1>
//       <p>Name: {Name}</p>
//       <p>Age: {Age}</p>
//       <p>Course: {Course}</p>
//       <p>Batch: {Batch}</p>
//     </div>
//   );
// }
// export default App;

// function App() {
//   function handleClick() {
//     alert("Button was clicked!");
//   }

//   return (
//     <div>
//       <h1>React Events Example</h1>
//       <button onClick={handleClick}>
//         Click me
//       </button>
//     </div>
//   );
// }

// export default App;
function App() {
  function handleChange(event) {
    console.log("Typed:", event.target.value);
  }

  return (
    <div>
      <h1>onChange Event</h1>
      <input
        type="text"
        placeholder="Type something"
        onChange={handleChange}
      />
    </div>
  );
}

export default App;