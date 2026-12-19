export const day12 = {
	id: '12',
	label: 'Day 12 — Refs and DOM Manipulation',
	description: 'Focus Management, Ref Forwarding and Imperative APIs',
	content: [
		{
			type: 'rich-text',
			parts: [
				{
					text: 'What exactly is a ref?\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `A ref is a mutable object that persists between renders.

          React assigns the DOM element to inputRef.current after the element is committed.
When the element is removed, React resets the ref to null.`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `import { useRef } from "react";

function SearchInput() {
  const inputRef = useRef(null);
  function handleFocus() {
    inputRef.current?.focus();
  }

  return (
    <>
      <input ref={inputRef} />
      <button onClick={handleFocus}>
        Focus input
      </button>
    </>
  );
}
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Important distinction: useRef vs useState\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `
- Persists between renders: useRef — Yes | useState — Yes
- Updating triggers a render: useRef — No | useState — Yes
- Can reference DOM elements: useRef — Yes | useState — No, not directly
- Suitable for visible UI state: useRef — Usually no | useState — Yes
- Mutable .current property: useRef — Yes | useState — No`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// 💥 The value changes, but React does not re-render.
// If the UI must display the new count, use useState.

const countRef = useRef(0);
function increment() {
  countRef.current += 1;
}`,
		},

		{
			type: 'rich-text',
			parts: [
				{
					text: 'Ref forwarding\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// Imagine that the input is inside a reusable component.
function CustomInput() {
  return <input />;
}`,
		},
		{
			type: 'text',
			value: `👉 A parent cannot automatically access the internal input DOM node through a ref unless the child exposes it.`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'React 18 approach: forwardRef\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `import { forwardRef } from "react";

const CustomInput = forwardRef(function CustomInput(props, ref) {
  return <input {...props} ref={ref} />;
});

function Form() {
  const inputRef = useRef(null);

  return (
    <>
      <CustomInput ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>
        Focus
      </button>
    </>
  );
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'React 19 distinction\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: 'In React 19, a function component can receive ref as a regular prop. forwardRef is no longer necessary for new React 19 components.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `function CustomInput({ ref, ...props }) {
  return <input {...props} ref={ref} />;
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'useImperativeHandle\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: 'Sometimes you do not want the parent to access the entire DOM element. Instead, expose a limited API.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `import {
  forwardRef,
  useImperativeHandle,
  useRef
} from "react";

const CustomInput = forwardRef(function CustomInput(props, ref) {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus() {
      inputRef.current?.focus();
    },
    select() {
      inputRef.current?.select();
    }
  }), []);

  return <input {...props} ref={inputRef} />;
});

// The parent only knows about focus() and select().
// It does not need to know how the child implements the input.
// 💥 When is this useful?

// - Reusable form controls.
// - Dialogs.
// - Rich text editors.
// - Media players.
// - Complex third-party UI components.
// Do not use useImperativeHandle for ordinary data flow that can be handled with props and state.

function Form() {
  const inputRef = useRef(null);

  return (
    <>
      <CustomInput ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>
        Focus
      </button>
      <button onClick={() => inputRef.current?.select()}>
        Select
      </button>
    </>
  );
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Callback refs\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: 'A callback ref receives the DOM element when React attaches it.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// 👉 When the element is detached, the callback receives null in the standard callback-ref lifecycle.
// Callback refs are useful when you need to perform setup or cleanup associated with a particular DOM node.
function Example() {
  const setNode = node => {
    if (node) {
      console.log("Element attached:", node);
    }
  };

  return <div ref={setNode}>Hello</div>;
}`,
		},
		{
			type: 'multiple-choice',
			question: 'Does changing ref.current trigger a React re-render?',
			options: ['Yes, always.', 'No.', 'Only in production.', 'Only when the value is a string.'],
			answer: 'No.',
			explanation: 'Updating a ref does not schedule a render.',
		},
		{
			type: 'multiple-choice',
			question: 'When should you use useState instead of useRef?',
			options: [
				'When a value must update the visible UI.',
				'When storing a timeout ID.',
				'When accessing a DOM node.',
				'When storing a mutable counter that should not render.',
			],
			answer: 'When a value must update the visible UI.',
			explanation:
				'State drives the UI. Refs are for mutable values that do not need to trigger rendering.',
		},
		{
			type: 'multiple-choice',
			question: 'What does forwardRef do in React 18?',
			options: [
				'Prevents child rendering.',
				'Allows a component to receive and forward a ref.',
				'Creates a new DOM node.',
				'Replaces useEffect.',
			],
			answer: 'Allows a component to receive and forward a ref.',
			explanation:
				'forwardRef allows a parent ref to reach a DOM node or another exposed ref.',
		},
		{
			type: 'multiple-choice',
			question: 'What is the purpose of useImperativeHandle?',
			options: [
				'To create state.',
				'To customize the API exposed through a ref.',
				'To automatically focus every input.',
				'To memoize props.',
			],
			answer: 'To customize the API exposed through a ref.',
			explanation:
				'It allows a component to expose a controlled imperative API.',
		},
		{
			type: 'multiple-choice',
			question: 'What changed regarding refs in React 19?',
			options: [
				'Refs were removed.',
				'Function components can receive ref as a prop.',
				'Refs only work with class components.',
				'Refs now trigger re-renders.',
			],
			answer: 'Function components can receive ref as a prop.',
			explanation: 'React 19 supports ref as a prop in function components.',
		},
		{
			type: 'multiple-choice',
			question: 'Which approach is preferable for displaying a success message?',
			options: [
				'document.querySelector().textContent',
				'A ref containing the message.',
				'React state and conditional rendering.',
				'Directly changing innerHTML.',
			],
			answer: 'React state and conditional rendering.',
			explanation:
				'Visible UI should normally be driven by React state.',
		},
		{
			type: 'multiple-choice',
			question: 'What happens to a DOM ref when its element is removed?',
			options: [
				'It retains the old node forever.',
				'React resets it to null.',
				'It becomes a string.',
				'It triggers an error.',
			],
			answer: 'React resets it to null.',
			explanation: 'React clears the DOM ref when the element is detached.',
		},
		{
			type: 'multiple-choice',
			question:
				'Why might you expose focus() instead of the entire DOM node?',
			options: [
				'To keep the child implementation encapsulated.',
				'To prevent all re-renders.',
				'To remove the need for props.',
				'To make the component global.',
			],
			answer: 'To keep the child implementation encapsulated.',
			explanation:
				'A limited imperative API reduces coupling between parent and child.',
		},
	],
};
