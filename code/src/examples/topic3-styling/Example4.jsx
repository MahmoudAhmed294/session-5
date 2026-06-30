// Topic 3 - Styling Components
// Example 4: Inline styles, style object, camelCase, dynamic styles with state
//
// Inline styles in React take a JS OBJECT, not a CSS string.
// Property names are camelCase (backgroundColor, not background-color)
// and values are usually strings. Inline styles shine for DYNAMIC values
// that depend on state.

import { useState } from "react";

function Example4() {
  const [isOn, setIsOn] = useState(false);

  // A style object: keys are camelCase CSS properties.
  // Why an object: JSX `style` expects an object, e.g. style={{ ... }}.
  const boxStyle = {
    padding: "16px",
    borderRadius: isOn ? 8 : 20,
    // Dynamic value: the color depends on state.
    backgroundColor: isOn ? "#22c55e" : "#ef4444",
    color: "white",
  };

  return (
    <div>
      {/* Double braces: outer = JSX expression, inner = the object literal. */}
      <div style={boxStyle}>{isOn ? "ON" : "OFF"}</div>
      <button onClick={() => setIsOn((prev) => !prev)}>Toggle</button>
    </div>
  );
}

export default Example4;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Writing style="color: red" (a string) — React needs an object
// ❌ Using hyphenated keys like background-color instead of backgroundColor
// ❌ Forgetting the double braces: style={{ ... }}

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a dynamic font size that grows when isOn
// 2. Move static styles to CSS and keep only the dynamic one inline
// 3. Add a border whose color depends on state
// 4. Add a third state with a neutral gray color
