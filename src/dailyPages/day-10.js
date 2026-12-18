import day9Image from '../assets/day-9.png';

export const day10 = {
	id: '10',
	label: 'Day 10 — Lists, Keys and Reconciliation',
	description: 'Component Identity and Rendering Bugs',
	content: [
		{
			type: 'rich-text',
			parts: [
				{
					text: 'What is reconciliation?\n\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: 'React needs to determine what changed between two renders so it can update the UI efficiently.\n',
				},
				{
					text: `👉 The important consequence: React does not simply identify list elements by their displayed text.`,
				},
				{
					text: '\n\nWhy keys matter?\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `A key helps React identify an element among its siblings.\n
- Unique among siblings.
- Stable across renders.
- Associated with the identity of the underlying data item.\n
🍄 A random key changes on every render, making React treat each element as new. This can cause unnecessary remounts and loss of local state.`,
				},
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'The index-key problem: a practical example\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// 💥 After removal, the indexes shift.
// React may reuse the component at position 0 for Ben and the component at position 1 for Chris.
// The local state can therefore become associated with the wrong user.

{users.map((user, index) => (
  <EditableUser key={index} user={user} />
))}
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Keys are not just a way to silence a React warning. They participate in component identity and therefore influence state preservation.',
				},
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Keys and component state preservation\n\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `A component's state is tied to its position and identity in the rendered tree, including its type and key.`,
				},
			],
		},
		{
			type: 'multiple-choice',
			question: 'What is the primary purpose of a React key?',
			options: [
				'To make a component render faster in every case.',
				'To help React identify sibling elements between renders.',
				'To provide a DOM ID.',
				'To prevent all component re-renders.',
			],
			answer: 'To help React identify sibling elements between renders.',
			explanation:
				'Keys help React match elements across renders and preserve the correct component identity.',
		},
		{
			type: 'multiple-choice',
			question: 'Why can index keys cause problems in a reorderable list?',
			options: [
				'Indexes are not valid JavaScript numbers.',
				'Component state can become associated with a different data item.',
				'React cannot render arrays with indexes.',
				'Indexes always cause infinite loops.',
			],
			answer:
				'Component state can become associated with a different data item.',
			explanation:
				'When positions change, React may reuse a component instance for a different item.',
		},
		{
			type: 'multiple-choice',
			question: 'What happens if a component receives a different key?',
			options: [
				'Its state is always preserved.',
				'React treats it as a different identity and resets its state.',
				'Only its CSS changes.',
				'React ignores the key.',
			],
			answer: 'React treats it as a different identity and resets its state.',
			explanation:
				'A changed key can intentionally or unintentionally force a remount.',
		},
		{
			type: 'multiple-choice',
			question: 'Why is key={Math.random()} a bad idea?',
			options: [
				'It creates stable identity.',
				'It causes keys to change between renders and components to remount.',
				'It prevents event handlers.',
				'It is only invalid in Strict Mode.',
			],
			answer:
				'It causes keys to change between renders and components to remount.',
			explanation: 'Random keys are unstable and undermine reconciliation.',
		},
		{
			type: 'multiple-choice',
			question: 'Where must keys be unique?',
			options: [
				'Across the entire application.',
				'Among siblings in the same list.',
				'Across all browser tabs.',
				'Only inside the root component.',
			],
			answer: 'Among siblings in the same list.',
			explanation: 'Keys need to distinguish elements among their siblings.',
		},
		{
			type: 'multiple-choice',
			question:
				'What can happen when a component is defined inside another component?',
			options: [
				'It automatically becomes memoized.',
				'Its component type may change on each parent render, causing remounts.',
				'It cannot receive props.',
				'It cannot use hooks.',
			],
			answer:
				'Its component type may change on each parent render, causing remounts.',
			explanation:
				'A nested component function is recreated on every parent render, potentially changing identity.',
		},
		{
			type: 'multiple-choice',
			question: 'Which key is best for a user list when IDs are stable?',
			options: [
				'The array index.',
				"The user's stable ID.",
				"The user's current position.",
				'A random UUID generated during render.',
			],
			answer: "The user's stable ID.",
			explanation: 'A stable ID represents the identity of the data item.',
		},
		{
			type: 'multiple-choice',
			question:
				'Does using a stable key guarantee that a component never re-renders?',
			options: [
				'Yes.',
				'No, keys do not prevent normal updates or context-driven renders.',
				'Yes, but only with useState.',
				'Only when using React.memo.',
			],
			answer:
				'No, keys do not prevent normal updates or context-driven renders.',
			explanation:
				'Keys help identify elements. They are not a general rendering optimization.',
		},
	],
};
