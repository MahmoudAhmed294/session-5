// Topic 3 - Styling Components
// Example 1: Importing a CSS file + className + styling a button
//
// File Structure:
// src/examples/topic3-styling/
//   Example1.jsx
//   Example1.css

// Importing a CSS file makes its rules available to the whole app.
// React uses `className` (NOT `class`) because `class` is a reserved
// JavaScript keyword.
import "./Example1.css";

function Example1() {
  return (
    <div>
      {/* className connects this button to the .primary-button CSS rule. */}
      <button className="primary-button">Save</button>
    </div>
  );
}

export default Example1;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Using class="..." instead of className="..."
// ❌ Forgetting to import the CSS file (styles silently do nothing)
// ❌ Misspelling the class name so it never matches the CSS

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a hover color to the button
// 2. Add a second "secondary-button" class
// 3. Add padding and rounded corners
// 4. Change the font size on click (you'll need state later)
