// Topic 4 - Reusable Components & Layout
// Example 10: Build a small UI using ALL previous components
//
// Component diagram:
//   Example10
//     ├── Navbar (flexbox — Example 8)
//     └── gallery (grid — Example 9)
//           └── Card (Example 5)
//                 ├── Product (Example 6)
//                 └── Button  (Example 3)
//
// This brings together primitives, composition, flexbox, and grid into one
// realistic mini product page.

import "./Example10.css";

function Button({ children }) {
  return <button className="ui-button">{children}</button>;
}

function Card({ children }) {
  return <div className="ui-card">{children}</div>;
}

function Product({ name, price }) {
  return (
    <div>
      <strong>{name}</strong>
      <div>${price}</div>
    </div>
  );
}

function Navbar() {
  // Flexbox navbar from Example 8.
  return (
    <nav className="ui-navbar">
      <span className="ui-logo">Shop</span>
      <div className="ui-links">
        <a href="#cart">Cart</a>
        <a href="#account">Account</a>
      </div>
    </nav>
  );
}

function Example10() {
  const products = [
    { id: 1, name: "Keyboard", price: 25 },
    { id: 2, name: "Mouse", price: 15 },
    { id: 3, name: "Monitor", price: 120 },
  ];

  return (
    <div>
      <Navbar />

      {/* Grid of composed cards (grid → Card → Product + Button). */}
      <div className="ui-gallery">
        {products.map((product) => (
          <Card key={product.id}>
            <Product name={product.name} price={product.price} />
            <Button>Add to cart</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Example10;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Rebuilding markup instead of reusing the components you already made
// ❌ Mixing layout responsibilities into primitives (keep grid on the container)
// ❌ Forgetting keys on the mapped Cards

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a footer using flexbox
// 2. Show an "out of stock" badge conditionally (Topic 2)
// 3. Make the gallery responsive (auto-fit)
// 4. Extract Navbar and Card into separate files
