// Topic 5 - Accessibility Basics
// Example 8: Fix common accessibility problems (the "after" version)
//
// This example shows the CORRECT, accessible version of a small signup card.
// Each comment names a common problem and how this code fixes it. The code
// is never intentionally broken — it demonstrates best practices end to end.

function Example8() {
  return (
    // FIX: semantic landmarks instead of plain <div>s (Example 1)
    <main>
      <header>
        <h1>Sign up</h1>
      </header>

      <section>
        <form>
          {/* FIX: connected label via htmlFor/id (Example 4) */}
          <label htmlFor="name" >Full name</label>
          <input id="name" type="text" />

          <div style={{ marginTop: "8px" }}>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" />
          </div>

          {/* FIX: a real <button> with type, not a clickable div (Examples 2, 7) */}
          <div style={{ marginTop: "12px" }}>
            <button type="submit">Create account</button>
          </div>
        </form>
      </section>

      {/* FIX: informative image has descriptive alt (Example 6) */}
      <img src="/secure.png" alt="Your data is encrypted" width="120" />

      <footer>
        {/* FIX: navigation uses a real link, not a button (Example 3) */}
        <a href="https://react.dev">Learn more</a>
      </footer>
    </main>
  );
}

export default Example8;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Wrapping everything in <div> instead of header/main/section/footer
// ❌ Inputs without connected labels
// ❌ Clickable <div> instead of <button>, and missing alt on images

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add an error message linked to an input with aria-describedby
// 2. Add a "required" hint to each field
// 3. Tab through the whole form and verify the order
// 4. Run a browser accessibility checker and fix any remaining warnings
