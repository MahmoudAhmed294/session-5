// Topic 4 - Reusable Components & Layout
// Example 7: UI primitives (Button, Card, Input, Label)
//
// Component diagram:
//   primitives = the smallest reusable building blocks
//   Label + Input  →  a form field
//   Card           →  groups fields
//   Button         →  submit action
//
// "UI primitives" are tiny, style-consistent components you reuse everywhere.
// Building from primitives keeps a whole app visually consistent.

function Button({ children }) {
  return (
    <button style={{ padding: "8px 16px", borderRadius: "6px", border: "none", background: "#2563eb", color: "white" }}>
      {children}
    </button>
  );
}

function Card({ children }) {
  return (
    <div style={{ border: "1px solid #e5e7eb", padding: "16px", borderRadius: "8px" }}>
      {children}
    </div>
  );
}

// Label uses htmlFor to connect to an input's id (accessibility — Topic 5).
function Label({ htmlFor, children }) {
  return (
    <label  htmlFor={htmlFor} style={{ display: "block", marginBottom: "4px" }}>
      {children}
    </label>
  );
}

function Input({ id, type = "text", placeholder }) {
  return <input id={id} type={type} placeholder={placeholder} style={{ padding: "6px" }} />;
}

function Example7() {
  return (
    <Card>
      {/* Label + Input together form one accessible field. */}
      <Label htmlFor="email" >Email</Label>
      <Input id="email" type="email" placeholder="you@example.com"  />

      <div style={{ marginTop: "12px" }}>
        <Button>Sign up</Button>
      </div>
    </Card>
  );
}

export default Example7;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Re-styling raw <button>/<input> everywhere instead of using primitives
// ❌ Label's htmlFor not matching the Input's id (breaks click-to-focus)
// ❌ Baking layout/margins into primitives instead of letting parents space them

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a `variant` prop to Button (primary/secondary)
// 2. Add a second field (password) reusing Label + Input
// 3. Add a disabled state to Input
// 4. Group the primitives into a reusable Field component
