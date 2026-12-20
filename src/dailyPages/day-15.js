import day15Image from '../assets/day-15.png';

export const day15 = {
	id: '15',
	label: 'Day 15 — Component Architecture, Composition and Custom Hooks',
	description:
		'Design maintainable React component architectures, separate responsibilities, build reusable Custom Hooks and understand when abstraction improves a codebase — and when it makes things unnecessarily complicated.',
	content: [
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Component architecture and separation of concerns\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `Why composition?
- Reusable components.
- Less coupling.
- Flexible UI structures.
- Easier testing.
- No unnecessary inheritance hierarchy.`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// 👉 Consider a Product Dashboard:
function ProductDashboard() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  // Fetch products
  // Filter products
  // Sort products
  // Manage cart
  // Handle errors
  // Render everything

  return (
    <div>
      {/* Lots of JSX */}
    </div>
  );
}`,
		},
		{
			type: 'image',
			src: day15Image,
			alt: 'Day 15',
			caption: 'A better approach is to separate responsibilities.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Composition versus inheritance\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: 'Instead of building complex inheritance hierarchies, use components that accept props and children.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// The Card doesn't need to know what product it displays.
function Card({ title, children, actions }) {
  return (
    <section>
      <header>
        <h2>{title}</h2>
      </header>
      <div>{children}</div>
      <footer>{actions}</footer>
    </section>
  );
}
  
<Card
  title="Product"
  actions={<button>Buy now</button>}
>
  <p>MacBook Pro</p>
  <p>Price: €2,000</p>
</Card>`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Why composition?\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `- Reusable components.
- Less coupling.
- Flexible UI structures.
- Easier testing.
- No unnecessary inheritance hierarchy.\n`,
				},
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Container and presentation components\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// 👉 A container-like component coordinates data and application logic.
function ProductContainer() {
  const { products, loading, error } = useProducts();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return <ProductList products={products} />;
}

// 👉 A presentation component focuses on displaying information, it doesn't need to know how the data was fetched.
function ProductList({ products }) {
  return (
    <ul>
      {products.map(product => (
        <li key={product.id}>
          {product.name}
        </li>
      ))}
    </ul>
  );
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Custom Hooks\n\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `A Custom Hook extracts reusable stateful logic.
- It is a JavaScript function whose name begins with use.`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  function increment() {
    setCount(current => current + 1);
  }

  function decrement() {
    setCount(current => current - 1);
  }

  return {
    count,
    increment,
    decrement
  };
}
  
// 🦋 Usage: Each Custom Hook call has independent state.
const { count, increment, decrement } = useCounter(10);
const counter = useCounter(100);
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Rules of Custom Hooks\n\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `- Hooks must be called at the top level of React function components or other Custom Hooks.
- Never call Hooks conditionally, inside loops or inside ordinary event handlers.`,
				},
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'When should you create a Custom Hook?\n\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `Create one when:
- Multiple components need the same stateful behavior.
- Complex state logic distracts from rendering.
- You want to reuse application behavior.
- You want to isolate and test logic.
`,
				},
			],
		},
		{
			type: 'multiple-choice',
			question: 'What is the primary purpose of component composition?',
			options: [
				'Create inheritance hierarchies',
				'Combine independent components into reusable structures',
				'Eliminate props',
				'Avoid component rendering',
			],
			answer: 'Combine independent components into reusable structures',
			explanation:
				'Composition combines components through props and children.',
		},
		{
			type: 'multiple-choice',
			question: 'What does a Custom Hook share between components?',
			options: [
				'Automatically synchronized state',
				'Reusable stateful logic',
				'The same component instance',
				'A global variable',
			],
			answer: 'Reusable stateful logic',
			explanation: 'Each Custom Hook call normally has independent state.',
		},
		{
			type: 'multiple-choice',
			question: 'Which name follows the Custom Hook convention?',
			options: ['fetchProducts', 'ProductsHook', 'useProducts', 'getProducts'],
			answer: 'useProducts',
			explanation: 'Custom Hook names must begin with use.',
		},
		{
			type: 'multiple-choice',
			question: 'Where can a Custom Hook call useState?',
			options: [
				'Inside an event handler',
				'Inside a conditional block',
				'At the top level of the Custom Hook',
				'Inside a loop',
			],
			answer: 'At the top level of the Custom Hook',
			explanation: 'Hooks must be called at the top level.',
		},
		{
			type: 'multiple-choice',
			question: 'What is a benefit of separating fetching from presentation?',
			options: [
				'Automatically faster network requests',
				'Separating application logic from rendering',
				'Eliminating props',
				'Preventing all re-renders',
			],
			answer: 'Separating application logic from rendering',
			explanation: 'It improves clarity, reuse and testability.',
		},
		{
			type: 'multiple-choice',
			question: 'Two components independently call useCounter(). What happens?',
			options: [
				'They automatically share state',
				'They each have independent state',
				'React throws an error',
				'Only the first component works',
			],
			answer: 'They each have independent state',
			explanation:
				'Independent Hook calls have independent state unless explicitly connected through shared state.',
		},
		{
			type: 'multiple-choice',
			question: 'When is a Custom Hook a good abstraction?',
			options: [
				'Whenever any expression is repeated once',
				'When reusable stateful logic improves clarity',
				'Whenever a component has JSX',
				'Whenever useState exists',
			],
			answer: 'When reusable stateful logic improves clarity',
			explanation:
				'Abstractions should make code easier to understand and maintain.',
		},
		{
			type: 'multiple-choice',
			question: 'How can an in-flight fetch be cancelled during cleanup?',
			options: [
				'Use AbortController',
				'Use React.memo',
				'Use setTimeout',
				'Delete component props',
			],
			answer: 'Use AbortController',
			explanation:
				'AbortController provides request cancellation through an AbortSignal.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Project: Refactor a Product Dashboard\n',
					bold: true,
					color: '#2fd7da',
				},
				{ text: `Separate the application 👇 ` },
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `import { useState } from "react";

const initialProducts = [
  { id: 1, name: "Laptop", price: 1200, category: "Tech" },
  { id: 2, name: "Mouse", price: 30, category: "Tech" },
  { id: 3, name: "Desk", price: 350, category: "Furniture" },
  { id: 4, name: "Chair", price: 180, category: "Furniture" }
];

function ProductDashboard() {
  const [products] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const filteredProducts = products
    .filter(product =>
      product.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter(product =>
      category === "All" || product.category === category
    );

  function addToCart(product) {
    setCart(prev => [...prev, product]);
  }

  return (
    <div>
      <h1>Product Dashboard</h1>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <select
        value={category}
        onChange={e => setCategory(e.target.value)}
      >
        <option>All</option>
        <option>Tech</option>
        <option>Furniture</option>
      </select>

      <p>Cart: {cart.length}</p>

      {filteredProducts.map(product => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>€{product.price}</p>

          <button onClick={() => addToCart(product)}>
            Add to cart
          </button>
        </div>
      ))}
    </div>
  );
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: `🦋 Custom Hook: useProductSearch \n
- Manage search text.
- Manage selected category.
- Filter by both criteria.
- Return filtered products.
- Return state and handlers.\n
🦋 Custom Hook: useCart\n
- Maintain cart state.
- Add products.
- Remove products.
- Calculate total price.
- Return cart and functions.\n
🦋 Component composition, ProductDashboard should coordinate the Hooks and compose the UI, it should not contain the individual product markup.
`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `
import { useState } from "react";

const initialProducts = [
  { id: 1, name: "Laptop", price: 1200, category: "Tech" },
  { id: 2, name: "Mouse", price: 30, category: "Tech" },
  { id: 3, name: "Desk", price: 350, category: "Furniture" },
  { id: 4, name: "Chair", price: 180, category: "Furniture" }
];

// 🍭 CUSTOM HOOK 1: SEARCH AND FILTER
function useProductSearch(products) {
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("All");

// 💥 filteredProducts is derived data because it can be calculated from products, searchText and category. 
// Storing it separately creates duplicate state that must be synchronized whenever the source values change.
// We can calculate it directly and pass it to child components through props.
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchText.trim().toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  return {
    searchText,
    setSearchText,
    category,
    setCategory,
    filteredProducts
  };
}

//  🍭 CUSTOM HOOK 2: CART
function useCart() {
  const [cart, setCart] = useState([]);

  const addToCart = product => {
    setCart(prev => [...prev, product]);
  };
  const removeProduct = productId => {
    setCart(prev =>
      prev.filter(product => product.id !== productId)
    );
  };
  const total = cart.reduce(
    (sum, product) => sum + product.price,
    0
  );

  return {
    cart,
    addToCart,
    removeProduct,
    total
  };
}

//  🍭 SEARCH COMPONENT
const ProductSearch = ({ searchText, setSearchText }) => (
  <input
    value={searchText}
    onChange={e => setSearchText(e.target.value)}
    placeholder="Search products..."
  />
);

//  🍭 CATEGORY COMPONENT
const CategoryFilter = ({ category, setCategory }) => (
  <select
    value={category}
    onChange={e => setCategory(e.target.value)}
  >
    <option value="All">All</option>
    <option value="Tech">Tech</option>
    <option value="Furniture">Furniture</option>
  </select>
);

//  🍭 PRODUCT ITEM
const ProductItem = ({ product, addToCart }) => (
  <div>
    <h3>{product.name}</h3>
    <p>€{product.price}</p>

    <button onClick={() => addToCart(product)}>
      Add to cart
    </button>
  </div>
);

//  🍭 PRODUCT LIST
const ProductList = ({ products, addToCart }) => {
  if (products.length === 0) {
    return <p>No products found.</p>;
  }

  return (
    <div>
      {products.map(product => (
        <ProductItem
          key={product.id}
          product={product}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
};

//  🍭 CART SUMMARY
const CartSummary = ({ cart, total, removeProduct }) => (
  <section>
    <h2>Cart: {cart.length}</h2>
    {cart.map((product, index) => (
      <div key={...}>
        {product.name} - €{product.price}

        <button onClick={() => removeProduct(product.id)}>
          Remove
        </button>
      </div>
    ))}
    <p>Total: €{total}</p>
  </section>
);

//  🍭 🍭 MAIN COMPONENT
function ProductDashboard() {
// 💥 We call useProductSearch(products) once here so that ProductSearch and CategoryFilter use the same shared state. 
// If each component calls the hook independently, they get separate state instances.
  const search = useProductSearch(initialProducts);
// 💥 Calling useCart() once in the parent ensures that all product items and the cart summary use the same cart state. 
// Passing addToCart through props keeps the cart state centralized and makes the component dependencies explicit.
  const cart = useCart();

  return (
    <div>
      <h1>Product Dashboard</h1>

      <ProductSearch
        searchText={search.searchText}
        setSearchText={search.setSearchText}
      />

      <CategoryFilter
        category={search.category}
        setCategory={search.setCategory}
      />

      <ProductList
        products={search.filteredProducts}
        addToCart={cart.addToCart}
      />

      <CartSummary
        cart={cart.cart}
        total={cart.total}
        removeProduct={cart.removeProduct}
      />
    </div>
  );
}
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'What happens if two components independently call the same custom hook that uses useState?\n\n',
					bold: true,
					color: '#d8c428',
				},
				{
					text: `Each component gets its own independent state instance. Custom hooks share logic, not state.
`,
				},
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'What does “single source of truth” mean in React?\n\n',
					bold: true,
					color: '#d8c428',
				},
				{
					text: `Single source of truth means that shared data is owned and managed in one place, and other components receive that data through props or context.
`,
				},
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'What is the difference between state and derived data?\n\n',
					bold: true,
					color: '#d8c428',
				},
				{
					text: `State represents data managed by React that can change over time. Derived data is calculated from existing state or props and usually doesn't need its own useState.
`,
				},
			],
		},
	],
};
