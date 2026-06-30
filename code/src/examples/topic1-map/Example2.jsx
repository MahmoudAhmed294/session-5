// Topic 1 - Rendering Lists with map()
// Example 2: Render an array of objects
//
// Builds on Example 1. Real data is rarely plain strings —
// it's usually objects with multiple fields. We read each field
// from the object inside map().

function Example2() {
  // Each item is an OBJECT with an id and a name.
  // The `id` is a stable, unique value — perfect for the key.
  const students = [
    { id: 1, name: "Sara" },
    { id: 2, name: "Omar" },
    { id: 3, name: "Lina" },
  ];

const addKeys = students.map((value) => ({...value , key:Math.random()}))

  return (
    <ul>
      {/* `student` is the current object on each loop. */}
      {addKeys.map((student , index) => (
        // Why id and not name: ids never change, names might repeat.
        <li key={student.key} >{student.name}</li>

      ))}
    </ul>
  );
}

export default Example2;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Forgetting to access a property: {student} renders an object → React error
// ❌ Using student.name as key when names could repeat
// ❌ Assuming the array is sorted — map() keeps the original order

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a `grade` field to each student
// 2. Show both name and grade in each <li>
// 3. Add a fourth student
// 4. Display the total number of students above the list
