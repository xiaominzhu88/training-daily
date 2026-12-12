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
	],
};
