// Topic 5 - Accessibility Basics
// Example 2: Button vs Div — why <button> is better
//
// A real <button> is accessible for FREE: it's keyboard focusable, fires on
// Enter/Space, and is announced as "button" by screen readers. A clickable
// <div> looks the same but gives users NONE of that.

function Example2() {
  return (
    <div>
      {/* ✅ Correct: a real button. */}
      {/* - Focusable with Tab */}
      {/* - Activates on Enter AND Space */}
      {/* - Announced as "button" */}
      <button onClick={() => alert("Real button clicked")}>Save</button>

      {/* ⚠️ A clickable div LOOKS the same but is NOT accessible: */}
      {/* - Not focusable by keyboard */}
      {/* - Ignores Enter/Space */}
      {/* - Screen readers don't know it's interactive */}
      {/* Shown here only to compare — prefer the <button> above. */}
      <div onClick={() => alert("Div clicked")} style={{ cursor: "pointer" }}>
        Fake button (avoid)
      </div>
    </div>
  );
}

export default Example2;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Using <div onClick> for actions instead of <button>
// ❌ Trying to "fix" a div with tabIndex + key handlers (reinventing <button>)
// ❌ Removing the focus outline so keyboard users can't see focus

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Try Tab-ing to each element — only the real button gets focus
// 2. Press Enter and Space on the button
// 3. Add a type="button" attribute and explain why it matters in forms
// 4. Replace the div with a <button> styled to look identical
