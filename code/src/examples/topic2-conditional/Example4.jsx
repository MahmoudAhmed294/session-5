// Topic 2 - Conditional Rendering
// Example 4: The ?? (nullish coalescing) operator
//
// Builds on Example 3. `a ?? b` returns `a` UNLESS a is null or undefined,
// in which case it returns `b`. Great for default values when data is missing.

function Example4() {
  // Imagine these came from an API where some fields can be missing.
  const username = null; // missing → should fall back
  const score = 0; // present and valid → must NOT fall back

  // ?? only falls back on null/undefined, so score of 0 is kept.
  const displayName = username ?? "Guest";
  const displayScore = score ?? 100; 

  return (
    <div>
      {/* displayName becomes "Guest" because username is null. */}
      <p>Player: {displayName}</p>
      {/* displayScore stays 0 because 0 is NOT null/undefined. */}
      <p>Score: {displayScore}</p>
    </div>
  );
}

export default Example4;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Expecting ?? to fall back on 0 or "" (it does NOT — only null/undefined)
// ❌ Confusing ?? with || (|| also falls back on 0, "", false)
// ❌ Mixing ?? and || without parentheses (JavaScript throws a syntax error)

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Set username to "" and observe ?? does NOT replace it
// 2. Add an `avatar` field that falls back to a default URL
// 3. Chain two ?? fallbacks
// 4. Compare the result with || (see Example 5)
