// Topic 3 - Styling Components
// Example 3: CSS Modules (scoped styles)
//
// File Structure:
// src/examples/topic3-styling/
//   Example3.jsx
//   Example3.module.css
//
// A file named *.module.css is a CSS MODULE. You import it as an object,
// and each class becomes a property (styles.card). The build tool renames
// the class to something unique (e.g. "Example3_card_x7d2"), so it CANNOT
// collide with a .card in another file. This solves Example 2's conflict.

// Import the module as an object called `styles`.
import styles from "./Example3.module.css";

function Example3() {
  return (
    <div className={styles.card}>
      {/* styles.title is a UNIQUE class generated at build time. */}
      <h2 className={styles.title}>Scoped Card</h2>
      <p>These styles can never leak to other components.</p>
    </div>
  );
}

export default Example3;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Writing className="card" (a string) instead of className={styles.card}
// ❌ Forgetting the .module.css extension (then it behaves as global CSS)
// ❌ Expecting styles.card to be a plain string you can hardcode elsewhere

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a .button class in the module and use it
// 2. Add a hover style inside the module
// 3. Create a second component with its own .card and confirm no conflict
// 4. Combine a module class with a global class on the same element
