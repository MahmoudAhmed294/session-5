// Topic 4 - Reusable Components & Layout
// Example 5: A Card component
//
// Component diagram:
//   <Card title>  children  </Card>
//
// Combines props (title) AND children (body) — the most common reusable
// UI building block in real apps.

function Card({ title, children }) {
  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "10px",
        padding: "16px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      }}
    >
      {/* title comes from a prop */}
      <h3 style={{ marginTop: 0 }}>{title}</h3>
      {/* body content comes from children */}
      {children}
    </div>
  );
}

function Example5() {
  return (
    <div>
      <Card title="Profile">
        <p>Name: Sara</p>
        <p>Role: Student</p>
      </Card>
    </div>
  );
}

export default Example5;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Hardcoding the title inside Card instead of accepting it as a prop
// ❌ Forgetting children, making Card only able to show a title
// ❌ Putting layout-specific margins inside Card (let the parent control spacing)

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add an optional `footer` prop
// 2. Render two Cards side by side (Example 8/9)
// 3. Add a hover shadow
// 4. Pass a Button (from Example 3) as a child
