// Topic 5 - Accessibility Basics
// Example 4: Labels — htmlFor + id for accessible forms
//
// Every input needs a LABEL so screen readers can announce what it's for.
// Connect them with label's `htmlFor` matching the input's `id`. Bonus:
// clicking the label then focuses the input. Note React uses `htmlFor`
// (not `for`) because `for` is a reserved JS keyword.

function Example4() {
  return (
    <form>
      {/* htmlFor="email" links this label to the input with id="email" */}
      <label htmlFor="email">Email address</label>
      <input id="email" type="email" />

      <div style={{ marginTop: "8px" }}>
        {/* A second connected field */}
        <label htmlFor="password">Password</label>
        <input id="password" type="password" />
      </div>
    </form>
  );
}

export default Example4;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Using `for` instead of `htmlFor` in JSX (does nothing)
// ❌ htmlFor not matching the input's id (label is not connected)
// ❌ Using placeholder text as the only label (it disappears when typing)

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a third field (username) with a connected label
// 2. Click each label and confirm the input focuses
// 3. Add a required attribute and a hint text
// 4. Wrap the input INSIDE the label and remove htmlFor/id (implicit label)
