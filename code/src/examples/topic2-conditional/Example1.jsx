// Topic 2 - Conditional Rendering
// Example 1: Ternary operator (condition ? a : b)
//
// JSX only accepts EXPRESSIONS, not if/else statements.
// The ternary operator IS an expression, so it works inline.

function Example1() {
  const isLoggedIn = true;

  return (
    <div>
      {/* If isLoggedIn is true → first value; otherwise → second value. */}
      {/* Why ternary: it picks between TWO outcomes inside JSX. */}
      <p>{isLoggedIn ? "Welcome back!" : "Please log in."}</p>
    </div>
  );
}

export default Example1;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Writing if/else directly inside JSX (syntax error)
// ❌ Nesting many ternaries — unreadable fast
// ❌ Returning undefined in one branch instead of valid JSX or null

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Flip isLoggedIn to false and observe the change
// 2. Show the user's name when logged in
// 3. Render a different emoji per state
// 4. Move the condition into a variable above the return
