export const day2 = {
	id: '2',
	label: 'Day 2 — State and Rendering',
	description:
		'A component should not only display data but also respond to changes. In React, this is achieved through state and rendering.',
	content: [
		{
			type: 'text',
			value:
				'State represents information that can change over time. When state changes, React re-renders the component and updates the view.',
		},
		{
			type: 'code',
			language: 'jsx',
			value:
				'const [count, setCount] = useState(0);\n\n<button onClick={() => setCount(count + 1)}>\n  Count: {count}\n</button>',
		},
		{
			type: 'multiple-choice',
			question:
				'What happens to the local state variable immediately after setCount(count + 1) is called inside the same event handler?',
			options: [
				'The value increases immediately.',
				'It stays unchanged in the current render snapshot.',
				'It is reset to null.',
				'React runs the event handler again.',
			],
			answer: 'It stays unchanged in the current render snapshot.',
		},
		{
			type: 'multiple-choice',
			question:
				'Which version is best when an update depends on the previous state?',
			options: [
				'setCount(count + 1)',
				'setCount(previous => previous + 1)',
				'count++',
				'count = count + 1',
			],
			answer: 'setCount(previous => previous + 1)',
			explanation:
				'The updater function receives the previous state and works reliably for multiple consecutive updates.',
		},
		{
			type: 'multiple-choice',
			question: 'What is a re-render?',
			options: [
				'The entire HTML document is reloaded.',
				'React calls the component again to calculate its output.',
				'Every DOM node is always recreated.',
				'The browser reloads every CSS file.',
			],
			answer: 'React calls the component again to calculate its output.',
			explanation:
				'A re-render recalculates the component output. DOM changes are applied only where needed.',
		},
		{
			type: 'multiple-choice',
			question:
				'You store products and also productCount in state, where productCount always equals products.length. What is the best solution?',
			options: [
				'Keep both states and synchronize them.',
				'Update productCount with useEffect.',
				'Calculate productCount directly from products.length.',
				'Move productCount into a ref.',
			],
			answer: 'Calculate productCount directly from products.length.',
			explanation:
				'Derived values usually should not be stored as separate state.',
		},
		{
			type: 'multiple-choice',
			question:
				'What happens when three functional updates are executed consecutively?',
			options: [
				'The state increases by three in total.',
				'Only the last update is executed.',
				'The state increases by one in total.',
				'Three separate DOM updates are always required.',
			],
			answer: 'The state increases by three in total.',
			explanation:
				'The updater functions are processed one after another, each using the previous result.',
		},
		{
			type: 'text',
			value:
				'📍 Add an item — Spread the original array: use ... to preserve existing items and append the new one.',
		},
		{
			type: 'code',
			language: 'javascript',
			value:
				'function addTodo(newTodo) {\n  setTodos(prevTodos => [\n    ...prevTodos,\n    newTodo\n  ]);\n}\n\n// Add a property or set an initial value\nconst newTodo = {\n  ...originalTodo,\n  completed: false\n};',
		},
		{
			type: 'text',
			value:
				'✍️ Edit an item — Map and compare the ID. Return a new object for the matching item, and keep the original object for every other item.',
		},
		{
			type: 'code',
			language: 'javascript',
			value:
				'function updateTodo(id, newValue) {\n  setTodos(prevTodos =>\n    prevTodos.map(todo =>\n      todo.id === id\n        ? { ...todo, title: newValue }\n        : todo\n    )\n  );\n}',
		},
		{
			type: 'text',
			value:
				'🗑️ Remove an item — Filter and exclude the item whose ID matches.',
		},
		{
			type: 'code',
			language: 'javascript',
			value:
				'function removeTodo(id) {\n  setTodos(prevTodos =>\n    prevTodos.filter(todo => todo.id !== id)\n  );\n}',
		},
		{
			type: 'text',
			value:
				'👉 Never mutate the original state directly. Always create new arrays and, when editing, new objects. Prefer functional updates such as setTodos(prevTodos => newArray). This protects against stale state when updates are queued.',
		},
		{
			type: 'code',
			language: 'javascript',
			value:
				'// WRONG — direct mutation\ntodos.push(newTodo);\ntodos[0].completed = true;\ntodos.splice(index, 1);\n\n// RIGHT — immutability and functional updates\nsetTodos(prevTodos => [...prevTodos, newTodo]);\nsetTodos(prevTodos => prevTodos.map(todo =>\n  todo.id === id ? { ...todo, completed: true } : todo\n));\nsetTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));',
		},
	],
};
