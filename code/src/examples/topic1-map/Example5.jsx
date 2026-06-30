// Topic 1 - Rendering Lists with map()
// Example 5: Proper React keys
//
// Builds on Example 4. A `key` is a unique, STABLE identifier React uses
// to match each rendered element to its data between re-renders.
// Good keys let React update only what changed instead of rebuilding the list.

function Example5() {
  // Each user has a database-style `id` that never changes.
  // That stable id is the ideal key.
  const users = [
    { id: "u_01", name: "Sara" },
    { id: "u_02", name: "Omar" },
    { id: "u_03", name: "Lina" },
  ];

  return (
    <ul>
      {users.map((user) => (
        // Why user.id: it is unique AND does not change when the list reorders.
        // React compares keys to know which items moved, were added, or removed.
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default Example5;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Using the array index as key for a list that can reorder
// ❌ Using Math.random() as key — it changes every render, breaking React's matching
// ❌ Reusing the same key for two different items

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a new user to the front of the array and observe order stays correct
// 2. Add an `email` field and display it
// 3. Sort users alphabetically by name before mapping
// 4. Add a button label next to each user (no logic needed yet)
