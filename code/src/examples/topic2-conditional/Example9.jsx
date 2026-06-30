// Topic 2 - Conditional Rendering
// Example 9: Error state (loading / error / success together)
//
// Builds on Examples 7 and 8. Real data fetching has THREE outcomes:
// loading, error, or success. We model them with one `status` string and
// render the matching UI. This is the complete conditional-rendering pattern.

import { useEffect, useState } from "react";

function Example9() {
  // status is one of: "loading" | "error" | "success"
  const [status, setStatus] = useState("loading");
  const data = "Order #1024 is on its way!";

  // A helper keeps the JSX readable when there are 3+ branches.
  function renderContent() {
    if (status === "loading") {
      return <p>Loading...</p>;
    }
    if (status === "error") {
      return <p>Something went wrong. Please try again.</p>;
    }
    // success
    return <p>{data}</p>;
  }

  return (
    <div>
      {renderContent()}

      {/* Buttons let students switch states during the lesson. */}
      <button onClick={() => setStatus("loading")}>Loading</button>
      <button onClick={() => setStatus("error")}>Error</button>
      <button onClick={() => setStatus("success")}>Success</button>
    </div>
  );
}

export default Example9;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Tracking loading and error as two separate booleans that can both be true
// ❌ Forgetting a fallback for unexpected status values
// ❌ Chaining three ternaries instead of a clear helper function

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a fourth "empty" status
// 2. Add a fallback branch for unknown status values
// 3. Show a retry button only in the error state
// 4. Move each state's UI into its own small component
