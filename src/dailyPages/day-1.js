export const day1 = {
	id: '1',
	label: 'Day 1 — Components, JSX, Props & Component Rendering',
	description: 'Components, JSX, Props & Component Rendering',
	content: [
		{
			type: 'text',
			value:
				'A React component is a JavaScript function that returns React elements.\nJSX is a JavaScript syntax extension used to describe UI structures.\nProps are data passed from a parent component to a child component.',
		},
		{
			type: 'text',
			value:
				'Component Rendering\nReact renders a component when, for example:\n\n1. It is added to the React tree for the first time.\n2. Its own state is updated.\n3. Its parent component renders again.\n\nA common mistake💥: Many developers believe a child component renders only when its props change. That is not true!',
		},
		{
			type: 'code',
			language: 'jsx',
			value:
				"function Child({ name }) {\n  console.log('Child rendered');\n\n  return <p>{name}</p>;\n}\n\nfunction Parent() {\n  const [count, setCount] = React.useState(0);\n\n  return (\n    <>\n      <button onClick={() => setCount(c => c + 1)}>\n        Increment\n      </button>\n\n      <Child name='Anna' />\n    </>\n  );\n}",
		},
		{
			type: 'rich-text',
			value:
				'When you click the button, Parent renders again. Without further optimization, Child is also called again, even though name has not changed. This is where <strong>React.memo</strong> comes into play later.',
			parts: [
				{
					text: 'When you click the button, Parent renders again. Without further optimization, Child is also called again, even though name has not changed. \n\nThis is where ',
				},
				{
					text: 'React.memo',
					bold: true,
				},
				{ text: ' comes into play later.' },
			],
		},
		{
			type: 'multiple-choice',
			question: 'What happens when a parent component renders again?',
			options: [
				'All child components are automatically skipped.',
				'Child components are generally called again unless an optimization applies.',
				'Only child components with changed props are rendered.',
				'React always performs a full browser reload.',
			],
			answer:
				'Child components are generally called again unless an optimization applies.',
			explanation:
				'A parent re-render normally causes child components to be called again. React.memo can prevent unnecessary calls when props are unchanged.',
		},
		{
			type: 'multiple-choice',
			question: 'What is true about props in React?',
			options: [
				'They can be changed directly.',
				'They are read-only.',
				'They are always strings.',
				'They can only be used between two components.',
			],
			answer: 'They are read-only.',
			explanation:
				'Props are read-only. A child component must not mutate them.',
		},
		{
			type: 'multiple-choice',
			question: 'Which statement about JSX is correct?',
			options: [
				'JSX is normal HTML.',
				'JSX does not allow JavaScript expressions.',
				'JavaScript expressions can be embedded with curly braces.',
				'JSX only works with TypeScript.',
			],
			answer: 'JavaScript expressions can be embedded with curly braces.',
			explanation: 'You can use {} to embed JavaScript expressions in JSX.',
		},
		{
			type: 'multiple-choice',
			question: 'When can you call a React Hook?',
			options: [
				'Inside any function.',
				'Inside if blocks.',
				'At the top level of a function component or custom Hook.',
				'Inside loops.',
			],
			answer: 'At the top level of a function component or custom Hook.',
			explanation:
				'Hooks must be called at the top level so their call order remains stable.',
		},
		{
			type: 'multiple-choice',
			question: 'What is children?',
			options: [
				'A special React Hook.',
				'A special prop that represents content between component tags.',
				'A React lifecycle method.',
				'A state management tool.',
			],
			answer: 'A special prop that represents content between component tags.',
			explanation:
				'children enables component composition and contains the content passed between opening and closing component tags.',
		},
	],
};
