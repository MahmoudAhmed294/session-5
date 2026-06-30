// Topic 2 - Conditional Rendering
// Example 6: Login example (logged in vs logged out)
//
// Builds on the earlier operators. A real-world pattern: show different
// UI depending on whether the user is authenticated. Uses useState so the
// student can actually toggle it with a button.

import { useState } from "react";

function Example6() {
  // isLoggedIn is STATE — changing it re-renders the component.
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      {/* Ternary chooses the whole UI block based on auth state. */}
      {isLoggedIn ? (
        <div>
          <p>Welcome, Sara!</p>
          {/* Clicking sets state to false → React re-renders the logged-out UI. */}
          <button onClick={() => setIsLoggedIn(false)}>Log out</button>
        </div>
      ) : (
        <div>
          <p>You are not logged in.</p>
          <button onClick={() => setIsLoggedIn(true)}>Log in</button>
        </div>
      )}
    </div>
  );
}

export default Example6;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Mutating isLoggedIn directly instead of calling setIsLoggedIn
// ❌ Putting both UI blocks always-rendered and hiding one with CSS
// ❌ Forgetting onClick needs a function, e.g. onClick={setIsLoggedIn(true)} runs immediately

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Show the user's name from a variable instead of hardcoding "Sara"
// 2. Add a "Loading..." third state before login completes
// 3. Disable the button while toggling
// 4. Move each branch into its own component
