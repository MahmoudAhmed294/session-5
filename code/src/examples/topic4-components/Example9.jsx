// Topic 4 - Reusable Components & Layout
// Example 9: Grid layout (product gallery / dashboard cards)
//
// File Structure:
// src/examples/topic4-components/
//   Example9.jsx
//   Example9.css
//
// CSS Grid arranges items into ROWS and COLUMNS at once. It's perfect for
// galleries and dashboards where you want evenly sized cards in a grid.

import "./Example9.css";

function Example9() {
  const products = [
    { id: 1, name: "Keyboard" },
    { id: 2, name: "Mouse" },
    { id: 3, name: "Monitor" },
    { id: 4, name: "Webcam" },
  ];

  return (
    // The container is the grid; each child becomes a grid cell.
    <div className="gallery">
      {products.map((product) => (
        <div key={product.id} className="product-card">
          {product.name}
        </div>
      ))}
    </div>
  );
}

export default Example9;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Forgetting display: grid on the container
// ❌ Setting grid properties on the children instead of the container
// ❌ Hardcoding column count instead of using repeat()/auto-fit for responsiveness

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add more products and watch them flow into the grid
// 2. Change the layout to 2 columns
// 3. Make it responsive with repeat(auto-fit, minmax(...))
// 4. Turn each cell into the Card component from Example 5
