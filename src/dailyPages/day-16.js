import day16Image from '../assets/day-16.png';
import day16ProductImage from '../assets/day-16-products-pattern.png';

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
		{
			type: 'rich-text',
			parts: [
				{ text: 'Build a Product Explorer\n', bold: true, color: '#28d863' },
				{
					text: 'Implement a complete product search, filtering, sorting and pagination feature.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// Dataset:
export const products = [
  { id: 1, name: "MacBook Pro", price: 2200, category: "Tech", stock: 5 },
  { id: 2, name: "Wireless Mouse", price: 45, category: "Tech", stock: 20 },
  { id: 3, name: "Office Desk", price: 350, category: "Furniture", stock: 0 },
  { id: 4, name: "Ergonomic Chair", price: 450, category: "Furniture", stock: 8 },
  { id: 5, name: "Standing Desk", price: 550, category: "Furniture", stock: 3 },
  { id: 6, name: "Monitor", price: 320, category: "Tech", stock: 15 },
  { id: 7, name: "Laptop Stand", price: 75, category: "Tech", stock: 7 }
];`,
		},
		{
			type: 'text',
			value: `Requirements 
🦋 Search
- Controlled input.
- Case-insensitive search.
- Ignore leading and trailing spaces.

🦋 Filtering
- Category: All, Tech, Furniture.
- Minimum price.
- Maximum price.
- In-stock only.
All filters must work together.

🦋 Sorting
- Default order.
- Price ascending.
- Price descending.
- Name A–Z.
- Name Z–A.
Never mutate the original array.

🦋 Pagination
- Four products per page.
- Previous and Next buttons.
- Current page and total pages.
- Reset page when filters change.
- Prevent invalid page numbers.

🦋 UI
- Empty-results message.
- Result count.
- Clear-filters button.
- Correct disabled states for pagination.`,
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// 👀 Think about this architecture 
ProductExplorer/
  ProductExplorer.jsx
  useProductExplorer.js
  ProductList.jsx
  ProductCard.jsx
  FilterControls.jsx
  Pagination.jsx`,
		},
		{
			type: 'image',
			src: day16ProductImage,
			alt: 'Day 16 products pattern ',
			caption: 'A product explorer implementation',
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// custom hook
const useProductExplorer = (products) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 5;

  const handleChange = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const totalPages = Math.ceil(
    filteredProducts.length / pageSize
  );

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;

    return filteredProducts.slice(
      startIndex,
      startIndex + pageSize
    );
  }, [filteredProducts, currentPage]);

  const clear = () => {
    setSearch("");
    setCurrentPage(1);
  };

  return {
    handleChange,
    search,
    clear,
    paginatedProducts,
    currentPage,
    totalPages,
    setCurrentPage,
    filteredProducts,
  };
};`,
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// Pagination component
const Pagination = ({
  currentPage,
  totalPages,
  setCurrentPage,
}) => {
  return (
    <div>
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(p => p - 1)}
      >
        Previous
      </button>

      <span>
        {currentPage} / {totalPages}
      </span>

      <button
        disabled={currentPage === totalPages || totalPages === 0}
        onClick={() => setCurrentPage(p => p + 1)}
      >
        Next
      </button>
    </div>
  );
};`,
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// Connect everything
export default function ProductExplorer({ products }) {
  const {
    handleChange,
    paginatedProducts,
    search,
    clear,
    currentPage,
    totalPages,
    setCurrentPage,
    filteredProducts,
  } = useProductExplorer(products);

  return (
    <>
      <ProductCard
        products={paginatedProducts}
        search={search}
        handleChange={handleChange}
      />

      {!filteredProducts.length && <p>No products found</p>}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />

      <button onClick={clear}>Clear</button>
    </>
  );
}
  
const ProductCard = ({ products, search, handleChange }) => {
  return (
    <>
      <FilterControls
        search={search}
        handleChange={handleChange}
      />
      {products.length > 0 ? (
        <ProductList products={products} />
      ) : (
        <p>No products found</p>
      )}
      <p>Showing {products.length} products on this page</p>
    </>
  );
};

const FilterControls = ({ search, handleChange }) => {
  return (
    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={handleChange}
    />
  );
};

const ProductList = ({ products }) => {
  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>
          {p.name} - {p.price} - {p.category}
        </li>
      ))}
    </ul>
  );
};`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Why do we call setCurrentPage(1) when the search changes?\n',
					bold: true,
					color: '#ef7e1b',
				},
				{
					text: `We reset the page state to 1 when the search changes.
Why? Imagine:
- You are on page 4.
- You search for "Laptop".
- Only 2 pages of results now exist.
If you remain on page 4, you'll see an empty list even though matching products exist.
So we reset to page 1 to show the beginning of the new filtered results.\n\n`,
				},
				{
					text: 'What does Math.ceil() do?\n',
					bold: true,
					color: '#ef7e1b',
				},
				{
					text: `Math.ceil() rounds a number up to the nearest whole number.
          
 If you have 11 products and display 5 per page:
totalPages = [ 11 / 5 ] = 3

The third page contains just one product.
Without Math.ceil(), using Math.floor() would incorrectly give you only 2 pages.\n\n`,
				},
				{
					text: 'Why do we use slice() instead of splice()?\n',
					bold: true,
					color: '#ef7e1b',
				},
				{
					text: `slice()	Returns a copy of part of an array, it does not mutate the original.
splice()	Removes, replaces, or inserts elements. Mutates the original array.

Using splice() would modify the original array, which is something we generally want to avoid with React state.`,
				},
			],
		},
	],
};
