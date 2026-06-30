// Topic 3 - Styling Components
// Example 2: Styling multiple components + global CSS behavior + conflicts
//
// File Structure:
// src/examples/topic3-styling/
//   Example2.jsx
//   Example2.css
//
// KEY IDEA: a plain imported CSS file is GLOBAL. Once imported anywhere,
// its class names apply across the ENTIRE app. Two files using the same
// class name will overwrite each other — this is the conflict problem
// that CSS Modules (Example 3) solves.

import "./Example2.css";

// Two separate components that each use a ".title" class.
function Header() {
  return <h1 className="title">My App</h1>;
}

function Sidebar() {
  // ⚠️ This ALSO uses .title. Because CSS is global, BOTH get the same
  // styles even though we may have wanted them to look different.
  return <h2 className="title">Menu</h2>;
}

function Example2() {
  return (
    <div>
      <Header />
      <Sidebar />
      {/* Both titles share the SAME global .title rule — the conflict. */}
    </div>
  );
}

export default Example2;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Assuming an imported CSS file is scoped to one component (it is global)
// ❌ Reusing generic class names like .title, .card across files
// ❌ Relying on import ORDER to decide which conflicting rule wins

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Rename Sidebar's class to .menu-title to remove the conflict
// 2. Give each title a different color
// 3. Add a shared .text-muted utility class
// 4. Explain in a comment why global names get risky in big apps
