// Topic 2 - Conditional Rendering
// Example 7: Loading example
//
// Builds on Example 6. While data is being fetched, show a loading message;
// once it's ready, show the data. This is the most common real-world
// conditional pattern. We simulate loading with a button for the lesson.

import { useState } from "react";

function Example7() {
  const [isLoading, setIsLoading] = useState(true);
  const data = "Profile loaded successfully!";

  // Early return keeps the loading branch separate and the main JSX clean.
  if (isLoading) {
    return (
      <div>
        <p>Loading...</p>
        {/* Simulate the data arriving. */}
        <button onClick={() => setIsLoading(false)}>Finish loading</button>
      </div>
    );
  }

  // Reached only when isLoading is false.
  return (
    <div>
      <p>{data}</p>
    </div>
  );
}

export default Example7;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Rendering data before it exists (causes "cannot read property of undefined")
// ❌ Never resetting isLoading, so the spinner shows forever
// ❌ Forgetting an error state for when loading fails (see Example 9)

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a "Reload" button that sets isLoading back to true
// 2. Replace the text with a spinner element
// 3. Track loading with a status string ("loading" | "done")
// 4. Show how long loading took (no real timing logic needed)
