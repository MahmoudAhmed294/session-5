// Topic 2 - Conditional Rendering
// Example 2: The && operator
//
// Builds on Example 1. Use && when you want to render something
// ONLY IF a condition is true, and render NOTHING otherwise.
// `condition && <jsx>` returns the JSX when true, or `false` when false.
// React renders false/null/undefined as nothing.


function Example2() {
  const unreadCount = 5;
  const hasUnread = unreadCount > 0;

  return (
    <div>
      <h2>Inbox</h2>

      {/* If hasUnread is true, React renders the <p>. */}
      {/* If false, React renders `false` → which shows nothing. */}
      
      {hasUnread  && <p>You have {unreadCount} unread messages.</p>}
    </div>
  );
}

export default Example2;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Using a number on the left: {unreadCount && ...} renders 0 when count is 0
// ❌ Using && when you actually need an "else" branch (use a ternary)
// ❌ Forgetting the left side must be a real boolean (hasUnread), not a number

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Show a "No new messages" line when hasUnread is false (use a ternary)
// 2. Add a second condition with another &&
// 3. Set unreadCount to 0 and confirm nothing renders
// 4. Display the count inside a styled badge
