// Topic 5 - Accessibility Basics
// Example 6: Images — alt text (decorative vs informative)
//
// The `alt` attribute is what screen readers READ instead of the image.
// Two cases:
//   INFORMATIVE image → alt describes the content/meaning
//   DECORATIVE image  → alt="" (empty) so screen readers SKIP it
// Leaving alt off entirely makes some readers announce the file name — bad.

function Example6() {
  return (
    <div>
      {/* INFORMATIVE: the image carries meaning, so describe it. */}
      {/* Good alt says WHAT it shows, not "image of...". */}
      <img src="/chart.png" alt="Sales grew 20% from May to June" width="120" />

      {/* DECORATIVE: purely visual flourish with no info. */}
      {/* alt="" tells screen readers to ignore it (don't omit alt!). */}
      <img src="/divider.png" alt="" width="120" />
    </div>
  );
}

export default Example6;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Omitting alt entirely (readers may announce the filename)
// ❌ Writing alt="image" or alt="photo" (adds no information)
// ❌ Giving decorative images descriptive alt (adds noise for screen readers)

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Write good alt text for a profile avatar
// 2. Mark a background flourish as decorative
// 3. Explain in a comment why alt="picture of a cat" is redundant
// 4. Add a caption using <figure> and <figcaption>
