// Topic 3 - Styling Components
// Example 7: Tailwind CSS overview (COMMENTED examples only — no install)
//
// Tailwind is a "utility-first" CSS framework. Instead of writing CSS files,
// you compose many tiny single-purpose classes directly in className.
// This example does NOT install or run Tailwind — it renders plain JSX and
// explains the idea in comments so students understand the concept.

function Example7() {
  return (
    <div>
      <h2>Tailwind overview (concept only)</h2>
      <p>Below are commented examples of what Tailwind classes look like.</p>

      {/* This button uses normal text now; the Tailwind version is in comments. */}
      <button>Example button</button>
    </div>
  );

  // ───────────────────────────────────────────────
  // WHAT TAILWIND CLASSES LOOK LIKE (commented only)
  // ───────────────────────────────────────────────
  //
  // Each class does ONE thing:
  //   bg-blue-600   → background-color: blue-600
  //   text-white    → color: white
  //   px-4          → horizontal padding
  //   py-2          → vertical padding
  //   rounded       → border-radius
  //   hover:bg-blue-700 → background on hover
  //
  // A Tailwind button would be:
  //   <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 ">
  //     Save
  //   </button>
  //
  // A Tailwind card:
  //   <div className="border border-gray-300 p-4 rounded-lg shadow">
  //     ...
  //   </div>
  //
  // WHY teams use it:
  //   - No naming things (no .card, .title to invent)
  //   - Styles live next to the markup
  //   - Consistent spacing/colors from a design scale
  //
  // TRADE-OFFS:
  //   - className strings get long
  //   - Requires a build step + config (not done here)
}

export default Example7;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Expecting these utility classes to work without installing Tailwind
// ❌ Mixing made-up class names with real Tailwind ones
// ❌ Treating Tailwind classes like global CSS you can edit (they're generated)

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Rewrite Example 1's button using Tailwind class names (in a comment)
// 2. List three Tailwind spacing utilities and what they do
// 3. Compare Tailwind vs CSS Modules in two comment lines
// 4. Find the Tailwind class for centering text
