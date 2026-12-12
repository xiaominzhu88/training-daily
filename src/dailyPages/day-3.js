export const day3 = {
	id: '3',
	label: 'Day 3 — useState vs. useRef',
	description:
		'useState vs. useRef: Managing State, Mutable Values and DOM References',
	content: [
		{
			type: 'text',
			value:
				'💥 State is a snapshot belonging to a particular render. Calling a setter (setState) does not change the local variable in the currently executing function.\n💥useRef: Values that persist without re-rendering, a ref is a mutable object with a current property. \n React does not know that it needs to render again. Updating .current is an ordinary JavaScript mutation, not a React state update, if you need the displayed number to change, use state.',
		},
		{
			type: 'multiple-choice',
			question: 'What happens when you change ref.current?',
			options: [
				'React always re-renders the component.',
				'React updates the DOM immediately.',
				'The ref changes, but React does not schedule a re-render because of that change.',
				'The ref is reset to its initial value.',
			],
			answer:
				'The ref changes, but React does not schedule a re-render because of that change.',
			explanation:
				'Changing ref.current is a normal JavaScript mutation. React does not track it as a state update.',
		},
		{
			type: 'multiple-choice',
			question: 'Which hook should you use for a value displayed in the UI?',
			options: ['useRef', 'useState', 'useMemo only', 'useCallback'],
			answer: 'useState',
			explanation:
				'State is the mechanism for values that influence the rendered UI.',
		},
		{
			type: 'multiple-choice',
			question:
				'What does inputRef.current usually contain after the input has mounted?',
			options: [
				"The input's string value only.",
				'The React component function.',
				'The actual DOM input element.',
				"The input's JSX representation.",
			],
			answer: 'The actual DOM input element.',
			explanation:
				'React assigns the DOM node to the ref when the element is mounted.',
		},
		{
			type: 'multiple-choice',
			question: 'Which is a suitable use case for useRef?',
			options: [
				'A shopping cart total displayed on screen.',
				'The selected tab shown in the UI.',
				'An interval ID that needs to persist between renders.',
				'A form validation message displayed to the user.',
			],
			answer: 'An interval ID that needs to persist between renders.',
			explanation:
				"An interval ID is mutable information that usually doesn't need to trigger a re-render.",
		},
		{
			type: 'multiple-choice',
			question:
				'What happens if you use useRef for a counter and display ref.current in JSX?',
			options: [
				'The displayed counter automatically updates whenever current changes.',
				'The counter is reset on every render.',
				'Changing current alone does not update the displayed value.',
				'React throws an error.',
			],
			answer: 'Changing current alone does not update the displayed value.',
			explanation:
				"The ref persists, but React doesn't schedule rendering when it changes.",
		},
		{
			type: 'multiple-choice',
			question: 'What is the difference between useState and useRef?',
			options: [
				'useState is for mutable values, useRef is for immutable values.',
				'useState triggers re-renders when updated, useRef does not.',
				'useState can only hold primitive values, useRef can hold objects.',
				'useState is synchronous, useRef is asynchronous.',
			],
			answer: 'useState triggers re-renders when updated, useRef does not.',
			explanation:
				'useState is designed for state that affects rendering, while useRef is for values that persist across renders without causing re-renders.',
		},
		{
			type: 'code',
			language: 'javascript',
			value: `
function Counter() {
 const countRef = useRef(0);

 return (
    <button onClick={() => {
      countRef.current++;
    }}>
      Count: {countRef.current}
    </button>
  )}`,
		},
		{
			type: 'multiple-choice',
			question: 'You click the button five times. What happens?',
			options: [
				'React re-renders five times.',
				'The ref contains 5, but changing it alone causes no re-render.',
				'The ref is reset to 0 after every click.',
				'React throws an error because refs cannot be incremented.',
			],
			answer: 'The ref contains 5, but changing it alone causes no re-render.',
			explanation:
				'Changing ref.current does not schedule a React re-render, even though the ref value persists and becomes 5.',
		},
		{
			type: 'text',
			value:
				'💥 Most important lesson: Refs do not have to be attached to JSX! There are two common ways to use useRef.',
		},
		{
			type: 'text',
			value:
				'A. DOM reference — connect a ref to an element and access the actual DOM node.',
		},
		{
			type: 'code',
			language: 'javascript',
			value: 'const inputRef = useRef(null);\n\n<input ref={inputRef} />',
		},
		{
			type: 'rich-text',
			parts: [
				{ text: 'Purpose: Access the actual DOM element. ' },
				{
					text: 'No JSX attachment is necessary for a ref that is only used as mutable storage.',
					bold: true,
				},
			],
		},
		{
			type: 'text',
			value:
				'B. Mutable storage — persist a value between renders without triggering a re-render.',
		},
		{
			type: 'code',
			language: 'javascript',
			value: 'const counterRef = useRef(0);\n\ncounterRef.current++;',
		},
		{
			type: 'text',
			value:
				'Purpose: Store mutable data that persists across renders. It does not need to be attached to JSX.',
		},
		{
			type: 'code',
			language: 'javascript',
			value: `
// Example: 🦋
- Display a controlled search input.
- Display the current search query.
- Automatically focus the input when the user clicks the Focus button.
- Provide a Clear button that empties the input.
- Track how many times the user has submitted a search.
- Store the previous submitted query without using it as a separate UI state value.

export default function SearchPanel() {
  const [query, setQuery] = useState("");

  const inputRef = useRef(null);
  const queryRef = useRef("");
  const submitRef = useRef(0);

  function handleSubmit(event) {
    event.preventDefault();

    queryRef.current = query;
    submitRef.current++;
  }

  function focusInput() {
    inputRef.current?.focus();
  }

  function clearSearch() {
    setQuery("");
    inputRef.current?.focus();
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder="Search products..."
        />
        <button type="submit">Search</button>
      </form>

      <button type="button" onClick={focusInput}>
        Focus input
      </button>

      <button type="button" onClick={clearSearch}>
        Clear
      </button>

      <p>Current query: {query}</p>
    </>
  );
}`,
		},
	],
};
