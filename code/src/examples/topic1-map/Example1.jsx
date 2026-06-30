// Topic 1 - Rendering Lists with map()
// Example 1: Render an array of strings
//
// File Structure:
// src/
//   examples/topic1-map/Example1.jsx

// React cannot render a raw JavaScript array as text.
// To turn an array into JSX, we use .map() — it loops over every item
// and RETURNS a new JSX element for each one.
function Example1() {
  // Realistic data: a list of fruit names (strings).
  const fruits = ["Apple", "Banana", "Orange", "Mango"];
  
  return (
    <ul>
      {/* map() returns a NEW array of <li> elements. */}
      {/* React then renders each element in that array, in order. */}
      {fruits.map((fruit) => {
        return (
        // `key` tells React which item is which between re-renders.
        // For now we use the string itself because each fruit is unique.
        <li key={fruit}>{fruit}</li>
        )
      })}
    </ul>
  );
}

export default Example1;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Trying to render the array directly: {fruits} — React shows nothing useful
// ❌ Forgetting the key prop — React warns and re-renders less efficiently
// ❌ Using a for-loop inside JSX — JSX only accepts expressions, not statements

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add two more fruits to the array
// 2. Render the fruits inside an <ol> instead of <ul>
// 3. Show the fruit name in uppercase
// 4. Add a heading above the list
