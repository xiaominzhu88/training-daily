export const day4 = {
	id: '4',
	label: 'Day 4 — useEffect, dependencies, and cleanup',
	description:
		'Learn about useEffect, its dependencies, and how to clean up side effects.',
	content: [
		{
			type: 'rich-text',
			parts: [
				{
					text: 'useEffect lets you synchronise a React component with something outside React.',
					bold: true,
				},
				{
					text: ' \n👉  \n- Fetching data from an API. \n- Starting a timer.\n- Listening to browser events.\n- Updating the document title.\n- Connecting to an external service.  \n \n',
				},
				{
					text: 'React compares dependencies using Object.is',
					bold: true,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `useEffect(() => {
  // Side effect

  return () => {
    // Cleanup
  };
}, [dependencies]);`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Cleanup functions \n\n',
					bold: true,
				},
				{ text: 'Consider an event listener:' },
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `
// Why cleanup? 💥
// Without it, subscriptions and event listeners can remain active after a component is removed.

useEffect(() => {
  function handleResize() {
    console.log(window.innerWidth);
  }

  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Important: React Strict Mode',
					bold: true,
				},
				{
					text: ' \n👉  \nIn development, React Strict Mode can run an additional',
				},
				{
					text: '\n\nsetup → cleanup → setup  \n\n ',
					bold: true,
				},
				{
					text: 'cycle for effects. \n\nThis helps identify effects that are not correctly cleaned up, \n It does not mean your production component necessarily runs twice.',
				},
			],
		},
		{
			type: 'multiple-choice',
			question: 'When does this effect execute?',
			options: [
				'After every render.',
				'Only after the initial mount, with possible development Strict Mode checks.',
				'Only when the component unmounts.',
			],
			answer:
				'Only after the initial mount, with possible development Strict Mode checks.',
			explanation:
				'An empty dependency array means the effect has no dependencies, so React runs it after the initial mount.',
		},
		{
			type: 'code',
			language: 'jsx',
			value: `useEffect(() => {
  console.log("Hello");
}, []);`,
		},
		{
			type: 'multiple-choice',
			question: 'What happens here?',
			options: [
				'It runs whenever any component renders.',
				'It runs when count changes and after the initial mount.',
				'It runs only once.',
			],
			answer: 'It runs when count changes and after the initial mount.',
			explanation:
				'The effect runs after the initial mount and again whenever count changes.',
		},
		{
			type: 'code',
			language: 'jsx',
			value: `useEffect(() => {
  console.log(count);
}, [count]);`,
		},
		{
			type: 'multiple-choice',
			question: 'Why is cleanup important?',
			options: [
				'It makes rendering faster in every case.',
				'It prevents unnecessary effects and lingering subscriptions.',
				'It replaces the dependency array.',
			],
			answer: 'It prevents unnecessary effects and lingering subscriptions.',
			explanation:
				'Cleanup removes listeners, timers, and subscriptions before an effect is re-run or a component unmounts.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Build a Search Component with Debouncing-product search field \n',
					bold: true,
				},
				{
					text: '\n- Create a search input. \n- Wait 500 milliseconds after the user stops typing.\n- Display the debounced search term.\n- Clean up the previous timer.\n- Ensure the effect uses the correct dependencies.',
				},
			],
		},
		{
			type: 'code',
			value: `
import { useState, useEffect } from "react";

function ProductSearch() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timerId);
  }, [search]);

  return (
    <div>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products..."
      />

      <p>Search term: {debouncedSearch}</p>
    </div>
  );
}
`,
		},
		{
			type: 'text',
			value: `👉 Why [search] instead of []?
			
- [ ] means the effect runs only when the component mounts.
- [search] means the effect runs whenever search changes.

Every time the user types:

1. React updates search.
2. The effect starts a 500ms timer.
3. If another keystroke happens, cleanup cancels the previous timer.
4. Only after 500ms without typing does debouncedSearch update.`,
		},
		{
			type: 'multiple-choice',
			question:
				'Why do we return clearTimeout(timerId) inside a cleanup function?',
			options: [
				'To cancel the previous timer when search changes.',
				'To make the component render faster.',
				'To prevent useState from updating.',
				'To execute the effect immediately.',
			],
			answer: 'To cancel the previous timer when search changes.',
			explanation: 'Cleanup prevents outdated timers from updating the state.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: '🦋 The complete lifecycle\n\n',
					bold: true,
				},
				{
					text: '1. Component mounts.\n2. User types → search changes.\n3. Effect creates a timer.\n4. User types again → previous cleanup cancels the timer.\n5. After 500ms → new timer updates debouncedSearch.\n6. Component unmounts → cleanup cancels any pending timer.',
				},
			],
		},

		{
			type: 'multiple-choice',
			question:
				'Suppose the user types "React", waits 200ms, then types "Hooks". When will debouncedSearch update to "Hooks"?',
			options: [
				'500ms after typing "React".',
				'500ms after typing "Hooks".',
				'200ms after typing "Hooks".',
				'Immediately after typing "Hooks".',
			],
			answer: '500ms after typing "Hooks".',
			explanation:
				'Typing "Hooks" starts a new 500ms timer. The previous timer was canceled by cleanup, so debouncedSearch updates 500ms after the latest input change.',
		},
		{
			type: 'text',
			value:
				'✍️ What happens if you forget clearTimeout?\n\nImagine the user types: R → Re → Rea → React.\n\nWithout clearTimeout, every keystroke creates a new timer. After 500ms, all timers can execute, causing unnecessary state updates.\n\nThe problems:\n- Multiple timers run unnecessarily.\n- Intermediate search values can be processed.\n- You lose the benefit of debouncing.',
		},
		{
			type: 'code',
			language: 'jsx',
			value: `useEffect(() => {
  const timerId = setTimeout(() => {
    setDebouncedSearch(search);
  }, 500);

  // Missing cleanup!
}, [search]);`,
		},
		{
			type: 'text',
			value:
				'✍️ Why should the effect depend on search?\n\nBecause search is the value we want to monitor. Whenever search changes, React:\n\n1. Runs the previous cleanup.\n2. Executes the effect again.\n3. Creates a new 500ms timer.\n\nDependency behaviour:\n- [] → Runs only on mount.\n- [search] → Runs whenever search changes.\n- No dependency array → Runs after every render.\n\nRemember: Dependencies tell React when an effect needs to synchronize again.',
		},
		{
			type: 'text',
			value:
				'✍️ What happens when the component unmounts?\n\nUnmounting means the component is removed from the screen. For example, the user navigates away from the product search page.\n\nReact executes the cleanup function and cancels the pending timer.\n\n✍️ Why is this important?\n- Prevents unnecessary delayed callbacks.\n- Avoids outdated work continuing after the component disappears.\n- Keeps resource management clean.',
		},
		{
			type: 'code',
			language: 'jsx',
			value: 'return () => clearTimeout(timerId);',
		},
	],
};
