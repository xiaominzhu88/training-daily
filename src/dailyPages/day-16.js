import day16Image from '../assets/day-16.png';

export const day16 = {
	id: '16',
	label: 'Day 16 — Search, Filtering and Sorting',
	description: `Implement controlled search and filter inputs.
 Combine multiple filtering conditions.
 Sort without mutating React state.
 Calculate derived data correctly.
 Handle empty states and invalid inputs.
 Implement pagination without stale results.
 Structure the solution using appropriate React Hooks.
 Debug an implementation under time pressure.`,
	content: [
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Search: controlled input and derived state\n\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `A controlled input receives its value from React state.`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// A controlled input receives its value from React state.
const [search, setSearch] = useState("");
<input
  value={search}
  onChange={event => setSearch(event.target.value)}
/>

// The filtered products should generally be derived from the original dataset.
const filteredProducts = products.filter(product =>
  product.name
    .toLowerCase()
    .includes(search.trim().toLowerCase())
);
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Multiple filters\n\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `A realistic application needs more than search.
Imagine filtering by:
- Product name.
- Category.
- Minimum price.
- Maximum price.`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// You can combine conditions using one filter operation:
const filteredProducts = products.filter(product => {
  const matchesSearch = product.name
    .toLowerCase()
    .includes(search.trim().toLowerCase());

  const matchesCategory =
    category === "All" ||
    product.category === category;

  const matchesMinPrice =
    product.price >= minPrice;

  const matchesMaxPrice =
    product.price <= maxPrice;

  return (
    matchesSearch &&
    matchesCategory &&
    matchesMinPrice &&
    matchesMaxPrice
  );
});
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Sorting: never mutate state\n\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// Incorrect
products.sort((a, b) => a.price - b.price);

// Correct
const sortedProducts = [...products].sort(
  (a, b) => a.price - b.price
);
const sortedProducts = products.toSorted(
  (a, b) => a.price - b.price
);
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Search, filter and sort: correct execution order\n\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'image',
			src: day16Image,
			alt: 'Day 16',
			caption: 'A common implementation',
		},
		{
			type: 'text',
			value: 'The operations can be combined into one derived calculation.',
		},
		{
			type: 'code',
			language: 'jsx',
			value: `const visibleProducts = products
  .filter(matchesSearch)
  .filter(matchesFilters)
  .toSorted(compareProducts);`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'When should you use useMemo?\n\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// For expensive calculations or when stable references
const visibleProducts = useMemo(() => {
  return products
    .filter(matchesSearch)
    .filter(matchesFilters)
    .toSorted(compareProducts);
}, [products, search, category, minPrice, maxPrice, sortBy]);`,
		},
		{
			type: 'multiple-choice',
			question:
				'Which implementation avoids mutating the original products array?',
			options: [
				'products.sort(compareProducts)',
				'products.reverse()',
				'[...products].sort(compareProducts)',
				'products.splice(0, 2)',
			],
			answer: '[...products].sort(compareProducts)',
			explanation: 'Spreading creates a new array before sorting.',
		},
		{
			type: 'multiple-choice',
			question:
				'What is the best approach for filteredProducts when it depends entirely on products and search?',
			options: [
				'Maintain a second synchronized state',
				'Derive it during rendering',
				'Store it in localStorage',
				'Update it only on button clicks',
			],
			answer: 'Derive it during rendering',
			explanation:
				'Derived data should generally be calculated from its source state.',
		},
		{
			type: 'multiple-choice',
			question: 'What does localeCompare() provide?',
			options: [
				'Numeric multiplication',
				'Locale-aware string comparison',
				'Array mutation',
				'A React state update',
			],
			answer: 'Locale-aware string comparison',
			explanation:
				'localeCompare compares strings using locale-sensitive ordering.',
		},
		{
			type: 'multiple-choice',
			question:
				'Which dependency list is appropriate when a useMemo calculation reads products, search and category?',
			options: ['[]', '[products]', '[search]', '[products, search, category]'],
			answer: '[products, search, category]',
			explanation:
				'All reactive values used by the calculation should be dependencies.',
		},
		{
			type: 'multiple-choice',
			question:
				'A user is on page 5 and filters the results down to one page. What should happen?',
			options: [
				'Keep showing page 5 forever',
				'Reset or clamp the current page to a valid page',
				'Delete the original products',
				'Disable filtering',
			],
			answer: 'Reset or clamp the current page to a valid page',
			explanation: 'The current page must remain within the valid page range.',
		},
		{
			type: 'multiple-choice',
			question: 'What does filter() return?',
			options: [
				'The first matching item',
				'A new array containing matching elements',
				'A boolean',
				'The original array with deleted elements',
			],
			answer: 'A new array containing matching elements',
			explanation:
				'filter returns a new array and leaves the original array unchanged.',
		},
		{
			type: 'multiple-choice',
			question:
				'Which condition correctly combines a category filter and a minimum price filter?',
			options: [
				'matchesCategory || matchesMinPrice',
				'matchesCategory && matchesMinPrice',
				'!matchesCategory && !matchesMinPrice',
				'matchesCategory = matchesMinPrice',
			],
			answer: 'matchesCategory && matchesMinPrice',
			explanation:
				'Both conditions must be true when both filters are required.',
		},
		{
			type: 'multiple-choice',
			question: 'When is useMemo most appropriate?',
			options: [
				'To make every component render faster automatically',
				'To replace useState',
				'To cache an expensive calculation when dependencies remain unchanged',
				'To prevent all rendering',
			],
			answer:
				'To cache an expensive calculation when dependencies remain unchanged',
			explanation:
				'useMemo caches a calculation result between renders based on dependencies.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'You have the following code:\n',
					bold: true,
					color: '#d8c428',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `const [products, setProducts] = useState(initialProducts);
const result = useMemo(() => {
  return products
    .filter(product => product.price > minPrice)
    .sort((a, b) => a.price - b.price);
}, [products, minPrice]);`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Identify the architectural or React-specific problem and fix it.\n\n',
					bold: true,
					color: '#d8c428',
				},
				{
					text: `💥 In this particular example, filter() already creates a new array. Therefore, .sort() mutates the filtered array, not the original products state array, so the original code does not actually mutate products.`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// Solution 1
const result = useMemo(() => {
  return products
    .filter(product => product.price > minPrice)
    .toSorted((a, b) => a.price - b.price);
}, [products, minPrice]);

// Solution 2
const result = useMemo(() => {
  return [...products]
    .filter(product => product.price > minPrice)
    .sort((a, b) => a.price - b.price);
}, [products, minPrice]);
`,
		},
	],
};
