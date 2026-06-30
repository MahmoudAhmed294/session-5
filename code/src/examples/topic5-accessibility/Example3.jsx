// Topic 5 - Accessibility Basics
// Example 3: Button vs Link — action vs navigation
//
// RULE OF THUMB:
//   <button> = DOES something on the page (submit, toggle, open a menu)
//   <a href>  = GOES somewhere (a new page or URL)
// Screen readers announce them differently and users expect different
// behavior (links can be opened in a new tab, support right-click, etc.).

function Example3() {
  return (
    <div>
      {/* ✅ Navigation → use a link with a real href. */}
      <a href="https://react.dev">Go to React docs</a>

      {/* ✅ Action → use a button (no navigation, just behavior). */}
      <button onClick={() => alert("Menu opened")}>Open menu</button>

      {/* ❌ Don't use a link with href="#" to perform an action — */}
      {/*    it confuses users and may jump the page to the top. */}
    </div>
  );
}

export default Example3;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Using <a href="#"> as a fake button for actions
// ❌ Using <button> to navigate (loses open-in-new-tab, bookmarking)
// ❌ Links with no href (a link without href isn't focusable)

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a link that opens in a new tab (target="_blank" + rel="noreferrer")
// 2. Add a button that toggles some text
// 3. Explain in a comment when "Log out" should be a button vs a link
// 4. Style the link to look like a button without changing the tag
