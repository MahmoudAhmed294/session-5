// Topic 4 - Reusable Components & Layout
// Example 8: Flexbox layout (navigation / toolbar / horizontal layout)
//
// File Structure:
// src/examples/topic4-components/
//   Example8.jsx
//   Example8.css
//
// Flexbox arranges children in a ROW or COLUMN with easy spacing/alignment.
// It's the go-to tool for navbars, toolbars, and any horizontal layout.

import "./Example8.css";

function Example8() {
  return (
    <nav className="navbar">
      {/* Logo sits on the left. */}
      <span className="logo">MyApp</span>

      {/* These links sit in a row, pushed to the right by the CSS. */}
      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Example8;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Forgetting display: flex on the parent (children won't align in a row)
// ❌ Using floats or margins to push items instead of justify-content
// ❌ Putting flex properties on the children instead of the container

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a fourth nav link
// 2. Center the links instead of right-aligning them
// 3. Add a gap between links using the gap property
// 4. Make a vertical sidebar with flex-direction: column
