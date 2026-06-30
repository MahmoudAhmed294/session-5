// Topic 3 - Styling Components
// Example 6: clsx library for multiple conditional classes
//
// File Structure:
// src/examples/topic3-styling/
//   Example6.jsx
//   Example6.css
//
// clsx() builds a className string from many conditions cleanly.
// You pass strings (always included) and { className: condition } objects
// (included only when the condition is true). Much clearer than nested
// ternaries and template literals.
//
// Install (already done for this project): npm install clsx

import { useState } from "react";
import clsx from "clsx";
import "./Example6.css";

function Example6() {
  const [isActive, setIsActive] = useState(true);
  const [isDisabled, setIsDisabled] = useState(false);

  // "btn" is always applied.
  // "btn--active" only when isActive is true.
  // "btn--disabled" only when isDisabled is true.
  const className = clsx("btn", {
    "btn--active": isActive,
    "btn--disabled": isDisabled,
  });

  return (
    <div>
      <button className={className} disabled={isDisabled}>
        Action
      </button>

      <button onClick={() => setIsActive((p) => !p)}>Toggle active</button>
      <button onClick={() => setIsDisabled((p) => !p)}>Toggle disabled</button>
    </div>
  );
}

export default Example6;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Forgetting to import clsx
// ❌ Swapping key/value: { isActive: "btn--active" } — the condition must be the VALUE
// ❌ Reaching for clsx for a single condition where a ternary is simpler

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a third conditional class "btn--loading"
// 2. Mix a plain string and an object in the same clsx() call
// 3. Replace a nested ternary from Example 5 with clsx
// 4. Read the clsx docs and try passing an array of classes
