// Topic 4 - Reusable Components & Layout
// Example 4: The children prop + wrapper components
//
// Component diagram:
//   <Panel>  any JSX here becomes `children`  </Panel>
//
// `children` is a special prop holding whatever you put BETWEEN the
// component's opening and closing tags. This is how wrapper/layout
// components work.

// Panel wraps whatever it's given in a styled box.
function Panel({ children }) {
  return (
    <div style={{ border: "1px solid #d1d5db", padding: "16px", borderRadius: "8px" }}>
      {/* children renders the content passed between <Panel>...</Panel> */}
      {children}
    </div>
  );
}

function Example4() {
  return (
    <div>
      {/* Everything inside becomes Panel's children. */}
      <Panel>
        <h2>Welcome</h2>
        <p>This text was passed in as children.</p>
      </Panel>

      {/* The same wrapper reused with totally different content. */}
      <Panel>
        <button>I'm inside a panel too</button>
      </Panel>
    </div>
  );
}

export default Example4;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Forgetting to render {children}, so the inner content disappears
// ❌ Misspelling it (childrens / child) — the prop is exactly `children`
// ❌ Passing content as a normal prop when children reads more naturally

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a `title` prop rendered above children
// 2. Make a Card wrapper with a shadow
// 3. Nest a Panel inside another Panel
// 4. Add a footer area using a second prop alongside children
