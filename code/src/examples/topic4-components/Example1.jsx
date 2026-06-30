// Topic 4 - Reusable Components & Layout
// Example 1: Create a simple Button component
//
// Component diagram:
//   <Button>  →  renders a <button>
//
// A component is just a function that returns JSX. Capitalizing the name
// (Button) tells React to treat it as a component, not an HTML tag.

function Button() {
  // This component always renders the same button for now.
  return <button className="btn" >Click me</button>;
}

function Example1() {
  return (
    <div>
      {/* Use the component like an HTML tag, but capitalized. */}
      <Button />
    </div>
  );
}

export default Example1;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Naming the component lowercase (button) — React treats it as an HTML tag
// ❌ Forgetting to return JSX from the function
// ❌ Rendering <Button> without the self-closing slash: <Button> needs </Button> or <Button />

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Change the button text
// 2. Add an onClick that logs to the console
// 3. Render the Button twice
// 4. Move Button into its own file and import it
