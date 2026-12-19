import day9Image from '../assets/day-9.png';

export const day11 = {
	id: '11',
	label: 'Day 11 — Performance Optimization',
	description: 'React.memo, useMemo, and useCallback',
	content: [
		{
			type: 'rich-text',
			parts: [
				{
					text: 'React.memo can skip a child render when its props are unchanged (using shallow comparison by default).\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// 📌 Important: memo does not prevent rendering when the component's own state or consumed context changes.
import { memo } from "react";
const UserCard = memo(function UserCard({ user }) {
  console.log("UserCard rendered");

return <p>{user.name}</p>;
});
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'useMemo caches the result of a calculation between renders.\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `
const expensiveResult = useMemo(() => {
	return calculateSomething(items);
}, [items]);`,
		},
		{
			type: 'text',
			value: `Use it when\n
- A calculation is genuinely expensive.
- A stable object or array reference helps a memoized child avoid rendering.
Don't use it automatically for every calculation.`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'useCallback caches a function reference.\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `
const handleDelete = useCallback((id) => {
  setUsers(prev => prev.filter(user => user.id !== id));
}, []);`,
		},
		{
			type: 'text',
			value: `This is useful when passing callbacks to memoized children.
Without useCallback, a new function is created on every render, which can cause a memoized child to render again.`,
		},
		{
			type: 'text',
			value: `
React.memo		👉			A component's rendered output, based on props, skips a component render when its props are unchanged
useMemo				👉			caches a calculated value.
useCallback		👉			caches a function reference
`,
		},
		{
			type: 'multiple-choice',
			question: 'When does a component wrapped in React.memo still re-render?',
			options: [
				'Only when its parent renders.',
				'When its own state or consumed context changes.',
				'Never, once memoized.',
			],
			answer: 'When its own state or consumed context changes.',
			explanation:
				'React.memo only helps skip renders caused by unchanged props. State and context updates can still trigger rendering.',
		},
		{
			type: 'multiple-choice',
			question: 'What does useMemo return?',
			options: [
				'A memoized function.',
				'A memoized calculation result.',
				'A component.',
			],
			answer: 'A memoized calculation result.',
			explanation: 'useMemo returns the value produced by its callback.',
		},
		{
			type: 'multiple-choice',
			question: 'What does useCallback memoize?',
			options: [
				'A function reference.',
				"A component's JSX.",
				'A state value.',
			],
			answer: 'A function reference.',
			explanation:
				'useCallback preserves a function reference while its dependencies remain unchanged.',
		},
		{
			type: 'multiple-choice',
			question: 'Why might React.memo fail to prevent a child render?',
			options: [
				'The child has JSX.',
				'The parent passes a newly created object as a prop.',
				'The child has a name.',
			],
			answer: 'The parent passes a newly created object as a prop.',
			explanation:
				'A new object reference is different under shallow comparison, even if its contents are identical.',
		},
		{
			type: 'multiple-choice',
			question:
				'What happens if a dependency is missing from a useMemo dependency array?',
			options: [
				'React automatically adds it.',
				'The cached value can become stale.',
				'The component stops rendering.',
			],
			answer: 'The cached value can become stale.',
			explanation: 'Missing dependencies can cause stale values and bugs.',
		},
		{
			type: 'multiple-choice',
			question: 'Should you use useMemo for every calculation?',
			options: [
				'Yes, always.',
				'No, only when there is a meaningful benefit.',
				'Only inside event handlers.',
			],
			answer: 'No, only when there is a meaningful benefit.',
			explanation:
				"Memoization has its own cost. Simple calculations usually don't need it.",
		},
		{
			type: 'multiple-choice',
			question: 'What is a common reason to use useCallback?',
			options: [
				'To prevent state updates.',
				'To stabilize a callback passed to a memoized child.',
				'To replace useEffect.',
			],
			answer: 'To stabilize a callback passed to a memoized child.',
			explanation:
				'A stable callback reference can help React.memo avoid unnecessary child renders.',
		},
		{
			type: 'multiple-choice',
			question:
				'If a useCallback callback reads a changing state value, what should you do?',
			options: [
				'Ignore the dependency.',
				'Include the value in dependencies or use a functional state update.',
				'Wrap the component in memo.',
			],
			answer:
				'Include the value in dependencies or use a functional state update.',
			explanation:
				'Dependencies must reflect the reactive values the callback uses, unless you restructure the update safely.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Build a dashboard:\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: ` 🦋 Product filtering
- Add a search input.
- Filter products by name.
- Use useMemo for the filtered result.\n
 🦋 Product component
- Create a separate ProductItem component.
- Wrap it with React.memo.
- Display the product name and price.\n
 🦋 Add to cart
- Add an "Add to cart" button to each product.
- Create an addToCart callback using useCallback.
- Store selected products in state.
- Display the number of items in the cart.\n`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `
import React, {
  useState,
  useMemo,
  useCallback
} from "react";

const products = [
  { id: 1, name: "Laptop", price: 1200, category: "Tech" },
  { id: 2, name: "Mouse", price: 30, category: "Tech" },
  { id: 3, name: "Desk", price: 350, category: "Furniture" },
  { id: 4, name: "Chair", price: 180, category: "Furniture" },
];

const ProductItem = React.memo(function ProductItem({
  product,
  addToCart
}) {
  console.log("Product rendered:", product.name);

  return (
    <>
      <p>{product.name} - {product.price}</p>
      <button onClick={() => addToCart(product)}> // 💥 don't forget to pass that product
        Add to cart
      </button>
    </>
  );
});

function ProductDashboard() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const filteredProducts = useMemo(() => {
    return products.filter(product =>
      product.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [search]);

  const addToCart = useCallback((product) => {
    setCart(prev => [...prev, product]);
  }, []);

  return (
    <>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search products..."
      />
      {filteredProducts.map(product => (
        <ProductItem
          key={product.id} // 💥 don't forget React key
          product={product}
          addToCart={addToCart}
        />
      ))}
      <p>Cart items: {cart.length}</p>
    </>
  );
}
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Performance reasoning\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `
1. Why is useMemo useful for the filtered products?
- useMemo recalculates the filtered array only when search changes.
👉 However, the parent component can still re-render for other reasons, such as a cart update.\n
2. Why might useCallback help ProductItem?
- useCallback preserves the function reference while its dependencies remain unchanged.
Because React guarantees that the setter returned by useState has a stable identity, you can write:
const addToCart = useCallback((product) => {
  setCart(prev => [...prev, product]);
}, []);

This means the callback reference remains stable between renders.
Combined with React.memo, this can prevent unnecessary renders of ProductItem.\n
3. What could prevent React.memo from working effectively?
- React.memo performs shallow prop comparison by default.

It can be defeated by:
- Creating a new object on every parent render.
- Creating a new array on every parent render.
- Passing a new function reference on every parent render.
- Changing a primitive prop.\n`,
				},
			],
		},
		{
			type: 'multiple-choice',
			question:
				'The parent re-renders because cart changes. What happens to ProductItem?',
			options: [
				'Every ProductItem must render again.',
				'Memoized ProductItems can skip rendering because their props remain unchanged.',
				'React.memo prevents the parent from rendering.',
			],
			answer:
				'Memoized ProductItems can skip rendering because their props remain unchanged.',
			explanation:
				'The product object and addToCart function references remain stable, so memoized children can skip rendering.',
		},
		{
			type: 'multiple-choice',
			question: 'What happens if you remove useCallback from addToCart?',
			options: [
				'The application crashes.',
				'A new function is created on each parent render, potentially causing memoized children to render again.',
				'The cart stops updating.',
			],
			answer:
				'A new function is created on each parent render, potentially causing memoized children to render again.',
			explanation:
				'The callback reference changes, so React.memo sees a changed prop.',
		},
		{
			type: 'multiple-choice',
			question:
				'What happens if you write products.filter(...) directly without useMemo?',
			options: [
				'Filtering becomes impossible.',
				'Filtering executes on every parent render.',
				'React automatically memoizes the result.',
			],
			answer: 'Filtering executes on every parent render.',
			explanation:
				'The filtering calculation executes on each render, even when search is unchanged.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Imagine you remove useCallback but keep React.memo.\n',
					bold: true,
					color: '#dcd134',
				},
				{
					text: `
Why can the ProductItem components render again when you add a product to the cart, even though the actual product data has not changed?\n`,
				},
				{
					text: `
1. You add a product to the cart.
2. setCart updates the state, so ProductDashboard re-renders.
3. During that render, a new addToCart function is created.
4. ProductItem receives a different addToCart function reference.
5. React.memo detects that its props have changed, so ProductItem re-renders.\n\n`,
				},
				{
					text: `The key concept:`,
					bold: true,
					color: '#dcd134',
				},
				{
					text: `
- Parent re-renders do not automatically mean memoized children re-render.
- React.memo shallowly compares the child's props.
- A new function reference counts as a changed prop.`,
				},
			],
		},
	],
};
