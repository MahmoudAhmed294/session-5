// Topic 4 - Reusable Components & Layout
// Example 3: Passing props (text, color, disabled)
//
// Component diagram:
//   <Button text color disabled />  →  configurable <button>
//
// Props are inputs to a component, like function arguments. They let ONE
// component render differently each time it's used.

// Destructure the props object to read each value directly.
function Button(props) {

  const {color , text , disabled , style, ...rest } = props

  return (
    // `color` drives an inline style; `disabled` is a real HTML attribute.
    <button style={{ backgroundColor: color, color: "white" ,...style}} disabled={disabled} {...rest}  >
      {/* `text` decides the label. */}
      {text}
    </button>
  );
}

function Example3() {
  return (
    <div>
      {/* Same component, different props → different buttons. */}
      <Button text="Save" color="#2563eb" disabled={false}   />
      <Button text="Delete" color="#dc2626" disabled={false} />
      <Button text="Loading..." color="#9ca3af" disabled={true} />
    </div>
  );
}

export default Example3;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Passing a string for a boolean: disabled="false" is TRUTHY (still disabled)
// ❌ Forgetting to destructure, then writing text instead of props.text
// ❌ Mutating props inside the component — props are read-only

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a `size` prop ("small" | "large")
// 2. Give `color` a default value when none is passed
// 3. Add an onClick prop and pass a function
// 4. Render a list of buttons from an array of prop objects
