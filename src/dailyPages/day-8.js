export const day8 = {
	id: '8',
	label: 'Day 8 — Component Composition',
	description: 'Component Composition, Props, Children & Lifting State Up',
	content: [
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Composition instead of duplication',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: '\n\nInstead of duplicating code across multiple components, we can compose them together to create more complex UIs while reusing existing components.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `function Panel({ title, children }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
//Compose it:
function UserPage() {
  return (
    <Panel title="User">
      <p>User information</p>
      <button>Edit user</button>
    </Panel>
  );
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Props are read-only\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// Incorrect

function Greeting({ name }) {
  name = "Alex";
  return <h1>Hello, {name}</h1>
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Lifting state up\n\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: 'Suppose two sibling components need the same selected product. \n🦋 A common mistake is to store separate state in each sibling. They can then become inconsistent. Instead, move the shared state to their closest common parent.\n\n',
				},
				{ text: 'The parent is the single source of truth.\n\n' },
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Controlled components\n\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: 'A controlled input gets its value from React state.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `function SearchBox() {
  const [query, setQuery] = useState("");

  return (
    <input
      value={query}
      onChange={(event) => setQuery(event.target.value)}
    />
  );
}`,
		},
		{
			type: 'multiple-choice',
			question: 'Which statement about props is correct?',
			options: [
				'A child can freely mutate its props.',
				'Props are read-only inputs passed to a component.',
				"Props automatically update the parent's state.",
				'Props can only contain strings and numbers.',
			],
			answer: 'Props are read-only inputs passed to a component.',
			explanation:
				'Props are read-only. A child requests changes through callbacks or another state-management mechanism.',
		},
		{
			type: 'multiple-choice',
			question:
				'Two sibling components need to share and update the same selected item. Where should the state usually live?',
			options: [
				'Independently in both siblings.',
				'Inside the child that renders the item.',
				'In their closest common parent.',
				'Inside every component in the application.',
			],
			answer: 'In their closest common parent.',
			explanation:
				'Lifting state to the closest common ancestor gives both siblings one source of truth.',
		},
		{
			type: 'multiple-choice',
			question: 'What does the children prop represent?',
			options: [
				'Only HTML elements.',
				"The content nested between a component's opening and closing tags.",
				'The component’s state.',
				'All props passed to the component.',
			],
			answer:
				"The content nested between a component's opening and closing tags.",
			explanation:
				'Nested JSX becomes the children prop. It can contain elements, text, or other renderable content.',
		},
		{
			type: 'multiple-choice',
			question:
				'What is the likely problem with this input: <input value={name} />?',
			options: [
				'React cannot render input elements.',
				'It is necessarily uncontrolled.',
				'It has no handler to update the value, so it is effectively read-only.',
				'It always causes an infinite render loop.',
			],
			answer:
				'It has no handler to update the value, so it is effectively read-only.',
			explanation:
				'A controlled input generally needs an onChange handler that updates the state supplying value.',
		},
		{
			type: 'multiple-choice',
			question:
				'A parent passes onSave={handleSave} to a child. What is the intended role of this prop?',
			options: [
				"It lets the child directly mutate the parent's state.",
				'It allows the child to notify the parent that a save action occurred.',
				'It prevents the child from rendering again.',
				'It automatically saves data to an API.',
			],
			answer:
				'It allows the child to notify the parent that a save action occurred.',
			explanation:
				'The callback provides a communication path from child to parent. The parent decides what action to take.',
		},
		{
			type: 'multiple-choice',
			question:
				'Which design best avoids duplicating the same selected value in multiple components?',
			options: [
				'Store independent copies in each sibling.',
				'Use a shared parent state and pass values and callbacks down.',
				'Use useEffect to synchronize every copy.',
				'Make every component read from the DOM.',
			],
			answer: 'Use a shared parent state and pass values and callbacks down.',
			explanation:
				'One source of truth avoids synchronization problems and unnecessary effects.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Build a reusable product selector\n\n',
					bold: true,
					color: '#dc9016',
				},
				{
					text: `Create an application with these requirements\n
1. The parent component owns the selected product.
2. A ProductSelector component displays a controlled <select>.
3. A ProductDetails component displays the selected product.
4. A Panel component provides reusable layout using children.
5. Changing the selection updates the details immediately.`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `
const products = [
  { id: "p1", name: "Laptop", price: 1200 },
  { id: "p2", name: "Phone", price: 800 },
  { id: "p3", name: "Tablet", price: 500 }
];

function Panel({ title, children }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function ProductSelector({
  products,
  selectedId,
  onSelect
}) {
  return (
    <select
      value={selectedId}
      onChange={(event) => onSelect(event.target.value)}
    >
      {products.map((product) => (
        <option key={product.id} value={product.id}>
          {product.name}
        </option>
      ))}
    </select>
  );
}

function ProductDetails({ product }) {
  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <div>
      <h3>{product.name}</h3>
      <p>Price: €{product.price}</p>
    </div>
  );
}

export default function App() {
  const [selectedId, setSelectedId] = useState("p1");

  const selectedProduct = products.find(
    (product) => product.id === selectedId
  );

  return (
    <Panel title="Product selection">
      <ProductSelector
        products={products}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
      <ProductDetails product={selectedProduct} />
    </Panel>
  );
}`,
		},
		{
			type: 'image',
			src: '/training-daily/images/day-8.jpg',
			alt: 'Day 8',
			caption: 'Day 8 — Reusable Components in React',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Find at least three problems in this code.\n',
					bold: true,
					color: '#dc9016',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `function App() {
 // 💥 Both App and ProductSelector maintain a selected value. These values can become inconsistent.
  const [selected, setSelected] = useState("Laptop");

  return (
    <>
      <ProductSelector selected={selected} />
      <ProductDetails selected={selected} />
    </>
  );
}

function ProductSelector({ selected }) {
// 💥 useState(selected) only uses selected for the initial state. If the parent's prop changes later, the child's state does not automatically synchronize.
// 💥 The parent state is never updated.
  const [value, setValue] = useState(selected); 

  return (
    <select
      value={value}
      onChange={(event) => {
// 💥 The selector needs a way to notify the parent about a selection change.
        setValue(event.target.value); 
      }}
    >
      <option>Laptop</option>
      <option>Phone</option>
    </select>
  );
}

function ProductDetails({ selected }) {
  return <h2>{selected}</h2>;
}`,
		},
	],
};
