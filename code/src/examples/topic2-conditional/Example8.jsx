// Topic 2 - Conditional Rendering
// Example 8: Empty state
//
// Builds on Example 7. When a list has NO items, showing a blank screen
// confuses users. Always render a friendly "empty state" message instead.

function Example8() {
  // Try changing this to a non-empty array to see the list render.
  const notifications = [];

  return (
    <div>
      <h2>Notifications</h2>

      {/* Check length === 0 to decide between empty state and the list. */}
      {notifications.length === 0 ? (
        // Empty state: tells the user nothing is wrong, there's just no data.
        <p>You're all caught up — no notifications.</p>
      ) : (
        <ul>
          {notifications.map((note) => (
            <li key={note.id}>{note.text}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Example8;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Rendering an empty <ul> with no message (looks broken to users)
// ❌ Using {notifications.length && ...} → renders 0 when empty
// ❌ Confusing "empty" (no data) with "loading" (data not arrived yet)

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add three notifications and confirm the list shows
// 2. Show the count in the heading, e.g. "Notifications (3)"
// 3. Add an icon to the empty state
// 4. Extract the empty state into its own component
