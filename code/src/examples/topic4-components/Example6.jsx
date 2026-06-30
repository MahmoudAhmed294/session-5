// Topic 4 - Reusable Components & Layout
// Example 6: Component composition (Card containing Button / Product / User)
//
// Component diagram:
//   Card ── Button
//   Card ── Product
//   Card ── User
//
// Composition = building bigger UIs by NESTING small components inside
// each other. The Card doesn't know or care what's inside it.

// Small reusable pieces.
function Button({ text }) {
  return <button>{text}</button>;
}

function Product({ name, price }) {
  return (
    <div>
      <strong>{name}</strong> — ${price}
    </div>
  );
}

function User({ name, role }) {
  return (
    <div>
      {name} ({role})
    </div>
  );
}

// Generic wrapper from Example 5.
function Card({ children }) {
  return (
    <div style={{ border: "1px solid #e5e7eb", padding: "12px", borderRadius: "8px", marginBottom: "8px" }}>
      {children}
    </div>
  );
}

function Example6() {
  return (
    <div>
      {/* Same Card, three totally different children. */}
      <Card>
        <Button text="Buy now" />
      </Card>

      <Card>
        <Product name="Keyboard" price={25} />
      </Card>

      <Card>
        <User name="Omar" role="Admin" />
      </Card>
    </div>
  );
}

export default Example6;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Making Card aware of Product/User specifics (breaks reusability)
// ❌ Deeply nesting components when a flat structure would be clearer
// ❌ Passing data through many layers when composition would be simpler

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Put a Button AND a Product in the same Card
// 2. Render a list of Cards from an array
// 3. Add a title prop to Card and use it for each
// 4. Compose a User card that contains a Button
