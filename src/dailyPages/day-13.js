export const day13 = {
	id: '13',
	label: 'Day 13 — Lazy Loading, Suspense and Code Splitting',
	description:
		'How React applications load components asynchronously, implement code splitting with React.lazy(), design effective Suspense boundaries, and distinguish loading states from error handling.',
	content: [
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Why code splitting matters\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `Imagine a dashboard containing:
- A product overview.
- Analytics charts.
- An administration panel.
- A reporting interface.

Code splitting divides application code into smaller chunks that can be loaded when needed.`,
				},
			],
		},

		{
			type: 'rich-text',
			parts: [
				{
					text: 'React.lazy() ',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `allows a component to be loaded dynamically.`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `import { lazy } from "react";

const Analytics = lazy(() => import("./Analytics"));
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: `Instead of loading the component through a normal static import, React requests its module when the component is first rendered.\n`,
				},
				{
					text: 'The imported module must resolve to a module with a default export.',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// Analytics.jsx

export default function Analytics() {
  return <h2>Analytics Dashboard</h2>;
}

// Then
<Analytics />
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'But there is an important detail: a lazy component must be rendered inside a Suspense boundary.',
					bold: true,
					color: '#c9ab24',
				},
			],
		},
	],
};
