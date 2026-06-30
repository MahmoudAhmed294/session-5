// Topic 5 - Accessibility Basics
// Example 7: Keyboard accessibility (Tab, focus, Enter, Space)
//
// Many users navigate with the keyboard only. Native elements (button, a,
// input) are focusable and respond to keys automatically. This example uses
// ONLY native elements so Tab/Enter/Space work with zero extra code, and the
// CSS keeps a visible focus outline.

import "./Example7.css";

function Example7() {
  return (
    <div>
      <p>Press Tab to move focus. Press Enter/Space on the button.</p>

      {/* All natively focusable, in DOM order (Tab visits them top to bottom). */}
      <a href="https://react.dev" className="focusable">First: a link</a>

      <input className="focusable" placeholder="Second: an input" />

      {/* A button activates on BOTH Enter and Space for free. */}
      <button className="focusable" onClick={() => alert("Activated!")}>
        Third: a button
      </button>
    </div>
  );
}

export default Example7;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Removing the focus outline (outline: none) with no replacement
// ❌ Using positive tabIndex values that scramble the natural tab order
// ❌ Making custom widgets from <div> without keyboard handlers

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Tab through all three and watch the focus ring move
// 2. Add a fourth focusable element and check its tab order
// 3. Add a custom :focus-visible style
// 4. Explain in a comment why tabIndex="0" is sometimes needed (and -1 isn't focusable by Tab)
