// Topic 4 - Reusable Components & Layout
// Example 2: Reuse the Button multiple times
//
// Component diagram:
//   Example2
//     ├── Button
//     ├── Button
//     └── Button
//
// The whole point of components: write once, reuse many times.

function Button() {
  return <button>Click me</button>;
}

function Example2() {
  return (
    <div>
      {/* Same component, rendered three times. */}
      {/* Each <Button /> is an independent instance. */}
      <Button />
      <Button />
      <Button />
    </div>
  );
}

export default Example2;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Copy-pasting raw <button> markup instead of reusing the component
// ❌ Expecting the three buttons to share state (they don't unless you lift it)
// ❌ Assuming reuse means they must look identical forever (props fix that — Example 3)

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Render five buttons using map() over an array
// 2. Give each button a number in its text
// 3. Wrap the buttons in a horizontal row (Example 8)
// 4. Make one button say "Cancel" (you'll need props — Example 3)
