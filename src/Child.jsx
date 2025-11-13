import React, { useState } from "react";

export default function Child() {
  const [childCount, setChildCount] = useState(0);

  console.log("Child rendered ❌"); // This will print EVERY TIME parent updates

  return (
    <div>
      <h3>Child Count: {childCount}</h3>
      <button onClick={() => setChildCount(childCount + 1)}>
        Increase Child
      </button>
    </div>
  );
}
