// Topic 2 - Conditional Rendering
// Example 3: Early return
//
// Builds on Example 2. When a whole component should look completely
// different for one case, return EARLY at the top. This avoids wrapping
// the entire JSX in a big ternary.

function Example3() {
  const isLoading = false;

  // Guard clause: handle the special case first and return immediately.
  // Why: the rest of the component can assume the user is NOT banned,
  // keeping the main JSX simpler.
  if (isLoading) {
    return <p>Your account has been suspended.</p>;
  }

  // Normal case — only reached when isBanned is false.
  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome to your account.</p>
    </div>
  );
}

export default Example3;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Forgetting `return` before the early JSX (code keeps running)
// ❌ Putting the guard AFTER the main JSX (it never protects anything)
// ❌ Using early return for tiny text swaps where a ternary is simpler

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a second guard for `isLoading`
// 2. Return null early when a required prop is missing
// 3. Show a different message for banned vs suspended
// 4. Convert one guard into a ternary and compare readability
