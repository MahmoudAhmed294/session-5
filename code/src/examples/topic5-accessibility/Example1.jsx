// Topic 5 - Accessibility Basics
// Example 1: Semantic HTML (header, main, section, article, footer)
//
// Semantic tags describe the MEANING of content, not just its look.
// Screen readers use them to let users jump between regions (e.g. "skip to
// main"). Using <div> for everything removes that map of the page.

function Example1() {
  return (
    // Each tag communicates its role to assistive technology.
    <div>

      {/* <header> = top area: title, logo, nav */}
      <header>
        <h1>My Blog</h1>
      </header>
<nav></nav>
      {/* <main> = the ONE primary content region of the page */}
      <main>
        {/* <section> = a thematic grouping, usually with a heading */}
        <section>
          <h2>Latest Posts</h2>

          {/* <article> = a self-contained piece that makes sense alone */}
          <article>
            <h3>React Basics</h3>
            <p>An intro to components.</p>
          </article>
        </section>
      </main>

      {/* <footer> = closing info: copyright, links */}
      <footer>
        <p>© 2026 My Blog</p>
      </footer>
    </div>
  );
}

export default Example1;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Using <div> for everything (no meaning for screen readers)
// ❌ More than one <main> on a page (there should be exactly one)
// ❌ Skipping heading levels (h1 → h3) which breaks the document outline

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a <nav> inside the header
// 2. Add a second <article> in the section
// 3. Add an <aside> for related links
// 4. Ensure headings go h1 → h2 → h3 in order
