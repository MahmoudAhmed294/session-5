// Topic 5 - Accessibility Basics
// Example 5: Lists — ul, ol, li
//
// Use real list elements so screen readers announce "list, 3 items" and let
// users navigate item by item. Choose the tag by MEANING:
//   <ul> = unordered (order doesn't matter)
//   <ol> = ordered (order matters: steps, rankings)
//   <li> = a single list item (must be a direct child of ul/ol)

function Example5() {
  const ingredients = ["Flour", "Sugar", "Eggs"];
  const steps = ["Mix dry items", "Add eggs", "Bake 20 min"];

  return (
    <div>
      <h2>Ingredients</h2>
      {/* Order doesn't matter → unordered list */}
      <ul>
        {ingredients.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2>Steps</h2>
      {/* Order DOES matter → ordered list (auto-numbers) */}
      <ol>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}

export default Example5;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Faking a list with <div>s (screen readers lose the item count)
// ❌ Putting <li> directly in a <div> (li must be inside ul/ol)
// ❌ Using <ul> for ordered steps where numbering matters

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a fourth ingredient
// 2. Nest a sub-list inside one step
// 3. Switch the steps list to start numbering at 2 (start attribute)
// 4. Add a heading association so each list has a clear title
