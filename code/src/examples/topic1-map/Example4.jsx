// Topic 1 - Rendering Lists with map()
// Example 4: Understanding the callback parameters (item, index, array)
//
// Builds on Example 3. The map() callback receives THREE arguments:
//   (currentItem, index, fullArray)
// Most of the time we only need the first. Here we look at all three.

function Example4() {
  const tasks = ["Wake up", "Study React", "Practice map()"];

  return (
    <ol>
      {/* item  = the current value ("Wake up", ...) */}
      {/* index = its position in the array (0, 1, 2) */}
      {/* array = the whole tasks array (rarely needed) */}
      {tasks.map((item, index, array) => (
        // We can show position numbers using index + 1.
        // NOTE: index is fine to DISPLAY, but avoid it as a `key`
        // for lists that can reorder (see Example 6).
        <li key={item}>
          Step {index + 1} of {array.length}: {item}
        </li>
      ))}
    </ol>
  );
}

export default Example4;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Confusing the parameter order — it's (item, index), not (index, item)
// ❌ Using index as the key here just because it's available
// ❌ Forgetting index is zero-based (first item is index 0, not 1)

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Show only the even-indexed tasks
// 2. Add a "(last)" label next to the final task using index and array.length
// 3. Number the steps starting from 0 instead of 1
// 4. Add a fourth task and confirm the count updates automatically
