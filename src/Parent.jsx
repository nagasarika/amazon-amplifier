// import React, { useState } from "react";
// import Child from "./Child";

// export default function Parent() {
//   const [parentCount, setParentCount] = useState(0);

//   // ❌ This function is recreated every render
//   const increaseParent = () => {
//     setParentCount(parentCount + 1);
//   };

//   return (
//     <div>
//       <h2>Parent Count: {parentCount}</h2>
//       <button onClick={increaseParent}>Increase Parent</button>

//       <Child />
//     </div>
//   );
// }


// import React, { useState } from "react";
// import Class from "./Class";

// export default function Parent() {
//   const [parentCount, setParentCount] = useState(0);

//   const increaseParent = () => {
//     setParentCount((prev) => {
//       const next = prev + 1;
//       console.log("Parent count increased:", next);
//       return next;
//     });
//   };

//   console.log("Parent rendered");

//   return (
//     <div style={{ border: "2px solid blue", padding: "10px" }}>
//       <h2>Parent Count: {parentCount}</h2>
//       <button onClick={increaseParent}>Increase Parent</button>

//       {/* Pass parentCount as a prop so Child re-renders when parentCount changes */}
//       <Class parentCount={parentCount} />
//     </div>
//   );



import React, { useState, useCallback } from "react";
import Class from "./Class";

export default function Parent() {
  const [parentCount, setParentCount] = useState(0);

  const increaseParent = useCallback(() => {
    setParentCount((prev) => {
      const next = prev + 1;
      console.log("Parent count increased:", next);
      return next;
    });
  }, []);

  console.log("Parent rendered");

  return (
    <div style={{ border: "2px solid blue", padding: "10px" }}>
      <h2>Parent Count: {parentCount}</h2>
      <button onClick={increaseParent}>Increase Parent</button>

      <Class />
    </div>
  );
}
