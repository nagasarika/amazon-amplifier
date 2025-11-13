// import React, { useState } from "react";

// export default function Class({ parentCount }) {
//   const [childCount, setChildCount] = useState(0);

//   // This log runs on every render of the child
//   console.log("Child rendered — parentCount:", parentCount, " childCount:", childCount);

//   const increaseChild = () => {
//     setChildCount((prev) => {
//       const next = prev + 1;
//       console.log("Child count increased:", next);
//       return next;
//     });
//   };

//   return (
//     <div style={{ border: "2px solid green", padding: "10px", marginTop: "10px" }}>
//       <h3>Child Count: {childCount}</h3>
//       <p>Parent Count (from prop): {parentCount}</p>
//       <button onClick={increaseChild}>Increase Child</button>
//     </div>
//   );
// }


import React, { useState } from "react";

function Class() {
  const [childCount, setChildCount] = useState(0);

  const increaseChild = () => {
    setChildCount((prev) => {
      const next = prev + 1;
      console.log("Child count increased:", next);
      return next;
    });
  };

  console.log("Child rendered");

  return (
    <div style={{ border: "2px solid green", padding: "10px", marginTop: "10px" }}>
      <h3>Child Count: {childCount}</h3>
      <button onClick={increaseChild}>Increase Child</button>
    </div>
  );
}

export default React.memo(Class);
