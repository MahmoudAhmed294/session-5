// Topic 2 - Conditional Rendering
// Example 5: || vs ??
//
// Builds on Example 4. Both give default values, but they differ on
// "falsy" values (0, "", false):
//   ||  falls back on ANY falsy value (0, "", false, null, undefined)
//   ??  falls back ONLY on null or undefined
// Choosing the wrong one is a classic bug.

function Example5() {
  const itemsInCart = 0; // a VALID count, but falsy

  // || treats 0 as "empty" and wrongly replaces it with 10.
  const withOr = itemsInCart || 10;

  // ?? keeps 0 because 0 is not null/undefined → correct.
  const withNullish = itemsInCart ?? 10;

  return (
    <div>
      {/* Shows 10 — the bug: a real 0 got overwritten. */}
      <p>Using || : {withOr}</p>
      {/* Shows 0 — correct: the real value is preserved. */}
      <p>Using ?? : {withNullish}</p>
    </div>
  );
}

export default Example5;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Using || for numeric defaults (0 gets wrongly replaced)
// ❌ Using || for text fields where "" is a valid value
// ❌ Assuming || and ?? are interchangeable

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Set itemsInCart to 3 and confirm both give 3
// 2. Try an empty string "" with both operators
// 3. Try false with both operators
// 4. Write a comment listing which falsy values each one replaces
