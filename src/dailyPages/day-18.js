export const day18 = {
	id: '18',
	label: 'Day 18 — Multiple-Choice Practice',
	description: ``,
	content: [
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Technical strategy and explanations\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'State updates and functional updates\n',
					bold: true,
					color: '#d5d033',
				},
				{
					text: 'Use functional updates when the next state depends on the previous state.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `function incrementThreeTimes() {
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Reconciliation and keys\n',
					bold: true,
					color: '#d5d033',
				},
				{
					text: `Stable keys help React match items between renders.
Avoid array indexes as keys when items can be inserted, removed or reordered.`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `{items.map(item => (
  <Product key={item.id} product={item} />
)}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Rules of Hooks\n',
					bold: true,
					color: '#d5d033',
				},
				{
					text: 'Hooks must be called at the top level of a React function component or custom Hook.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `const [user, setUser] = useState(null);

if (!isLoggedIn) {
  return <Login />;
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Context and performance\n',
					bold: true,
					color: '#d5d033',
				},
				{
					text: `Context shares data across a component tree. When a provider's value changes, Context consumers may re-render.

Use useReducer for related state transitions and Context for sharing state and dispatch.`,
				},
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Derived state\n',
					bold: true,
					color: '#d5d033',
				},
				{
					text: 'Avoid storing values that can be calculated from existing state. Use useMemo only when the calculation is sufficiently expensive or profiling indicates a benefit.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `const filteredProducts = useMemo(() => {
  return products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );
}, [products, search]);`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'React Router and TypeScript\n',
					bold: true,
					color: '#d5d033',
				},
				{
					text: `Route parameters are strings and may be undefined depending on the type definition and usage.

Define explicit interfaces for component props and domain data where that improves safety and clarity.`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `<Route path="/products/:productId" element={<ProductDetails />} />

const { productId } = useParams();`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Multiple-choice assessment\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: 'Choose the single best answer. Some distractors are technically plausible; choose the answer that best follows React behavior and recommended patterns.',
				},
			],
		},
		{
			type: 'multiple-choice',
			question:
				'A state update depends on the previous state. Which approach is safest when several updates may be queued?',
			options: [
				'setCount(count + 1)',
				'setCount(prev => prev + 1)',
				'count = count + 1',
				'useEffect(() => setCount(count + 1))',
			],
			answer: 'setCount(prev => prev + 1)',
			explanation: 'The functional updater receives the latest queued state.',
		},
		{
			type: 'multiple-choice',
			question:
				'A list can be reordered. Which key should a product component use?',
			options: [
				'The array index',
				'Math.random()',
				'A stable product ID',
				"The product's current position",
			],
			answer: 'A stable product ID',
			explanation:
				'A stable ID lets React preserve the correct component identity across reordering.',
		},
		{
			type: 'multiple-choice',
			question: 'When is calling useState inside an if statement valid?',
			options: [
				'When the condition never changes',
				'When the component is small',
				"It is not valid in a component's render path",
				'When the state is a boolean',
			],
			answer: "It is not valid in a component's render path",
			explanation: 'Hooks must be called unconditionally at the top level.',
		},
		{
			type: 'multiple-choice',
			question: 'What happens when a Context provider receives a new value?',
			options: [
				'Every component in the application re-renders',
				'Consumers of that Context may re-render',
				'React automatically memoizes every consumer',
				'The provider is remounted',
			],
			answer: 'Consumers of that Context may re-render',
			explanation:
				'Context updates propagate to consumers; unrelated components are not necessarily re-rendered.',
		},
		{
			type: 'multiple-choice',
			question:
				'A filtered list is calculated from products and search text. What is usually the best default?',
			options: [
				'Store a second filteredProducts state and synchronize it with an Effect',
				'Calculate it during render; memoize if useful',
				'Update the DOM manually',
				'Use a ref to store the filtered list',
			],
			answer: 'Calculate it during render; memoize if useful',
			explanation:
				'Derived values generally should not be duplicated in state. useMemo is an optimization, not a requirement.',
		},
		{
			type: 'multiple-choice',
			question: 'What does React.memo primarily do?',
			options: [
				'Prevents all renders forever',
				"Memoizes a component's rendered output based on props",
				'Makes state updates synchronous',
				'Replaces useEffect',
			],
			answer: "Memoizes a component's rendered output based on props",
			explanation:
				'React.memo can skip a parent-driven render when props compare equal; local state and context updates can still render the component.',
		},
		{
			type: 'multiple-choice',
			question: 'When is useCallback useful?',
			options: [
				'To memoize a function reference when referential stability matters',
				'To execute a function after every render',
				'To replace event handlers',
				'To make a function asynchronous',
			],
			answer:
				'To memoize a function reference when referential stability matters',
			explanation:
				'useCallback caches a function definition between renders while dependencies remain unchanged.',
		},
		{
			type: 'multiple-choice',
			question:
				'An effect fetches data when userId changes. Which dependency is appropriate?',
			options: [
				'An empty dependency array in every case',
				'[userId]',
				'[setUserId] only',
				'No dependency array, even if repeated fetching is unwanted',
			],
			answer: '[userId]',
			explanation:
				'The effect reads userId, so it should react to changes in userId.',
		},
		{
			type: 'multiple-choice',
			question: 'What is the main purpose of an Error Boundary?',
			options: [
				'Catch errors in event handlers automatically',
				'Catch errors during rendering in descendant components',
				'Catch every rejected Promise automatically',
				'Replace try/catch in all JavaScript code',
			],
			answer: 'Catch errors during rendering in descendant components',
			explanation:
				'Error boundaries handle render/lifecycle errors in descendants, not ordinary event-handler errors or arbitrary async rejections.',
		},
		{
			type: 'multiple-choice',
			question: 'What does useParams() return in React Router?',
			options: [
				'The query-string values only',
				"The current route's dynamic parameters",
				'The browser history object',
				"A component's props",
			],
			answer: "The current route's dynamic parameters",
			explanation:
				'useParams reads the dynamic parameters matched by the current route.',
		},
		{
			type: 'multiple-choice',
			question: 'Why should a TypeScript component define a prop type?',
			options: [
				'To prevent all runtime errors',
				"To describe and check the component's expected props at compile time",
				'To make React render faster automatically',
				'To avoid writing JSX',
			],
			answer:
				"To describe and check the component's expected props at compile time",
			explanation:
				'Types improve static checking and editor support but do not validate runtime data automatically.',
		},
		{
			type: 'multiple-choice',
			question:
				'A memoized child keeps rendering because its parent creates a new callback every render. What can help?',
			options: [
				'useCallback with correct dependencies',
				'Calling the callback inside useMemo without dependencies',
				'Using a random key',
				'Moving the callback into an Effect',
			],
			answer: 'useCallback with correct dependencies',
			explanation:
				'useCallback can preserve the callback reference when its dependencies have not changed.',
		},
	],
};
