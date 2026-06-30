// Topic 1 - Rendering Lists with map()
// Example 7: Missing return inside map() (explained in comments only)
//
// Builds on Example 6. A very common beginner bug is forgetting to RETURN
// the JSX from the map() callback, so nothing renders. This file shows the
// correct version and explains the trap in comments.

function Example7() {
  const animals = ["Cat", "Dog", "Bird"];

  return (
    <ul>
      {/* ✅ ARROW + PARENTHESES = implicit return. */}
      {/* Parentheses ( ) after => automatically return the JSX inside. */}
      {animals.map((animal) => (
        <li key={animal}>{animal}</li>
      ))}
    </ul>
  );

  // ❌ MISSING RETURN — curly braces with no return:
  //    animals.map((animal) => {
  //      <li key={animal}>{animal}</li>   // <-- this is NEVER returned
  //    })
  //    Curly braces { } open a function BODY, so you must write `return`.
  //    Without it the callback returns undefined and the list is empty.

  // ✅ FIX A: use parentheses ( ) instead of braces for implicit return.
  // ✅ FIX B: keep braces but add an explicit return:
  //    animals.map((animal) => {
  //      return <li key={animal}>{animal}</li>;
  //    })
}

export default Example7;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Using { } after => but forgetting the `return` keyword
// ❌ Mixing ( ) and { } incorrectly in the same callback
// ❌ Adding a semicolon after the JSX inside parentheses

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Rewrite the map() using explicit `return` and braces
// 2. Add a console.log before returning each <li> (requires braces + return)
// 3. Add a fourth animal
// 4. Wrap each animal name in a <strong> tag
