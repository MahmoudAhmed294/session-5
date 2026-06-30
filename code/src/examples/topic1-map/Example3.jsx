// Topic 1 - Rendering Lists with map()
// Example 3: Render custom components from an array
//
// Builds on Example 2. Instead of inline <li>, we render a reusable
// child component for each item. This keeps each "row" self-contained.

// A small presentational component for one product.
// It receives data through props.
function ProductItem({ name, price }) {
  return (
    <li>
      {name} - ${price}
    </li>
  );
}

function Example3() {
  const products = [
    { id: 101, name: "Keyboard", price: 25 },
    { id: 102, name: "Mouse", price: 15 },
    { id: 103, name: "Monitor", price: 120 },
  ];

  

  return (
    <ul>
      {/* The key goes on the COMPONENT we return from map(), */}
      {/* not on the JSX inside ProductItem. */}
      {products.map((product) => (
        <ProductItem
          key={product.id}
          name={product.name}
          price={product.price}
        />
      ))}
    </ul>
  );
}

export default Example3;

//--------------------------------------
// Common Mistakes
//--------------------------------------

// ❌ Putting key inside ProductItem instead of on <ProductItem /> in map()
// ❌ Passing the whole object when the child only needs a few fields
// ❌ Defining ProductItem inside Example3 (recreates it on every render)

//--------------------------------------
// Challenge
//--------------------------------------

// 1. Add a `stock` field and show it in ProductItem
// 2. Add a fourth product
// 3. Show "Out of stock" when stock is 0
// 4. Format the price with a currency symbol of your choice
