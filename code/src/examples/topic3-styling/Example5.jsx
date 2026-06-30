// Topic 3 - Styling Components
// Example 5: Conditional className (ternary, &&, template literals)
//
// File Structure:
// src/examples/topic3-styling/
//   Example5.jsx
//   Example5.css
//
// Often the BEST approach is to keep styles in CSS and just switch which
// class is applied based on state. Here are three common techniques.

import { useState } from "react";
import "./Example5.css";

function Example5() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div>
      {/* 1) Ternary: pick one of two class strings. */}
      <button className={isActive ? "tab active" : "tab"}>Ternary tab</button>

      {/* 2) Template literal + &&: append "active" only when true. */}
      {/* When isActive is false, `false` becomes "" inside the template. */}
      <button className={`tab ${isActive && "active"} `}>Template tab</button>

      {/* Toggle state to see both buttons change. */}
      <button onClick={() => setIsActive((prev) => !prev)}>Toggle</button>
    </div>
  );
}

export default Example5;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ {`tab ${isActive && "active"}`} can render "tab false" in older setups — prefer ternary
// ❌ Forgetting the base class so the element loses its default styles
// ❌ Building long unreadable className strings (use clsx — see Example 6)

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a "disabled" class controlled by another state
// 2. Combine two conditions in one className
// 3. Extract the className logic into a variable above return
// 4. Rewrite the template-literal version as a ternary
