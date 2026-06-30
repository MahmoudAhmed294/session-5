// Topic 1 - Rendering Lists with map()
// Example 6: Wrong keys (explained in comments only)
//
// Builds on Example 5. This example RUNS correctly, but the comments
// explain WHY certain key choices are wrong, so students learn the risk
// without seeing broken code.

function Example6() {
  const colors = [
    { id: "c1", name: "Red" },
    { id: "c2", name: "Green" },
    { id: "c3", name: "Blue" },
  ];

  return (
    <ul>
      {colors.map((color) => (
        // ✅ CORRECT: a stable unique id.
        <li key={color.id}>{color.name}</li>
      ))}
    </ul>
  );

  // ❌ WRONG KEY #1 — index:
  //    colors.map((color, index) => <li key={index}>...)
  //    If the list reorders or an item is inserted at the top,
  //    indexes shift. React reuses the wrong DOM nodes, causing
  //    visual bugs (e.g. input values stuck on the wrong row).

  // ❌ WRONG KEY #2 — Math.random():
  //    <li key={Math.random()}>...
  //    A new key every render means React thinks EVERY item is brand new,
  //    so it destroys and rebuilds the whole list each time. Slow + buggy.

  // ❌ WRONG KEY #3 — non-unique field:
  //    <li key={color.name}>...
  //    Fine only if names are guaranteed unique. Two "Red" entries would
  //    share a key, and React cannot tell them apart.
}

export default Example6;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Using index as key for dynamic/reorderable lists
// ❌ Using Math.random() as key
// ❌ Using a field that might not be unique

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Explain in a comment what breaks if you add an item to the FRONT with index keys
// 2. Add a duplicate color name and reason about the non-unique key problem
// 3. Replace color.id with a new unique id scheme (e.g. "color-1")
// 4. Write a comment describing one real bug index keys caused
