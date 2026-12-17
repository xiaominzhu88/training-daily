export const day7 = {
	id: '7',
	label: 'Day 7 — Custom Hooks',
	description: 'Reusable Logic and Advanced Hook Patterns',
	content: [
		{
			type: 'rich-text',
			parts: [
				{
					text: 'What exactly is a custom Hook?',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: '\n\nA custom Hook is a JavaScript function that:\n\n- Starts with the word use.\n- Can call other React Hooks.\n- Encapsulates reusable stateful logic.\n- Can be shared between multiple components.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `import { useState } from "react";

function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(previous => previous + 1);
  const decrement = () => setCount(previous => previous - 1);
  const reset = () => setCount(initialValue);

  return {
    count,
    increment,
    decrement,
    reset
  };
}`,
		},
		{
			type: 'text',
			value: 'Using the custom Hook:',
		},
		{
			type: 'code',
			language: 'jsx',
			value: `function Counter() {
  const {
    count,
    increment,
    decrement,
    reset
  } = useCounter(10);

  return (
    <section>
      <h2>{count}</h2>

      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </section>
  );
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'The important distinction:',
					bold: true,
					color: '#dc9016',
				},
				{
					text: ' A custom Hook shares logic, not state.',
				},
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Custom Hooks do NOT share state automatically\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: 'Consider two components:',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `function ComponentA() {
  const counter = useCounter(0);

  return (
    <button onClick={counter.increment}>
      A: {counter.count}
    </button>
  );
}

function ComponentB() {
  const counter = useCounter(0);

  return (
    <button onClick={counter.increment}>
      B: {counter.count}
    </button>
  );
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: "The Rules of Hooks still apply, custom Hooks do not bypass React's Rules of Hooks",
					bold: true,
					color: '#dc9016',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// 📌 Rule 1: Only call Hooks at the top level.
function useExample(condition) {
  const [value, setValue] = useState(0);

  if (condition) {
    // Use value here.
  }

  return value;
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: '📌 Rule 2: Only call Hooks from React functions.',
					bold: true,
					color: '#dc9016',
				},
			],
		},
		{
			type: 'text',
			value: `You can call Hooks from\n
- React function components.
- Custom Hooks.\n
You cannot call them from ordinary JavaScript utility functions, event handlers, loops, or conditions.`,
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// The search logic can be extracted into a custom Hook.
function useUserSearch(users) {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter(user =>
    user.name
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  return {
    search,
    setSearch,
    filteredUsers
  };
}`,
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// The component becomes:
function SearchUsers({ users }) {
  const {
    search,
    setSearch,
    filteredUsers
  } = useUserSearch(users);

  return (
    <section>
      <input
        value={search}
        onChange={event => setSearch(event.target.value)}
      />

      {filteredUsers.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </section>
  );
}`,
		},
		{
			type: 'text',
			value: `Notice what changed👇:\n
- The component handles presentation.
- The Hook handles search state and filtering.
- The logic is reusable.
- The component is easier to maintain and test.`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Advanced pattern: useDebounce',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: '\n\nA useful custom Hook named useDebounce delays updating a value until a specified amount of time has passed without another change. Typical use cases include search fields, API requests, autocomplete, and filtering large datasets.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `import { useEffect, useState } from "react";

function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] =
    useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}`,
		},
		{
			type: 'code',
			language: 'jsx',
			value: `function Search() {
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (!debouncedSearch.trim()) return;

    console.log("Search API:", debouncedSearch);
  }, [debouncedSearch]);

  return (
    <input
      value={search}
      onChange={event => setSearch(event.target.value)}
      placeholder="Search users..."
    />
  );
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Why is the cleanup important?',
					bold: true,
					color: '#dc9016',
				},
				{
					text: '\n\nSuppose a user types R → Re → Rea → React. Without cleanup, multiple timers could execute. With cleanup, each new value cancels the previous timer. Only the latest value is eventually processed.',
				},
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Advanced pattern: useLocalStorage',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: '\n\nAnother useful custom Hook synchronizes React state with browser storage.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const storedValue = localStorage.getItem(key);

      return storedValue !== null
        ? JSON.parse(storedValue)
        : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        key,
        JSON.stringify(value)
      );
    } catch (error) {
      console.error("Storage failed:", error);
    }
  }, [key, value]);

  return [value, setValue];
}`,
		},
		{
			type: 'code',
			language: 'jsx',
			value: `function ThemeSettings() {
  const [theme, setTheme] = useLocalStorage(
    "theme",
    "light"
  );

  return (
    <button
      onClick={() =>
        setTheme(previous =>
          previous === "light" ? "dark" : "light"
        )
      }
    >
      Current theme: {theme}
    </button>
  );
}`,
		},
		{
			type: 'text',
			value:
				'👉 This example is suitable for a browser-only environment. For production applications that support server-side rendering, browser storage access must be handled with additional care.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'When should you use useMemo and useCallback inside custom Hooks?',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: '\n\nA common mistake is adding memoization everywhere.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// Consider 👇
function useUserActions() {
  const [users, setUsers] = useState([]);

// - useCallback stabilizes the function reference.
  const addUser = useCallback((user) => {
    setUsers(previous => [...previous, user]);
  }, []);

// - useMemo caches a derived calculation.
  const activeUsers = useMemo(
    () => users.filter(user => user.active),
    [users]
  );

  return {
    users,
    activeUsers,
    addUser
  };
} 
// But remember:
Memoization is an optimization, not a correctness requirement.
Use it when there is a concrete performance reason, such as expensive calculations or referential stability needed by memoized consumers.`,
		},
		{
			type: 'multiple-choice',
			question: 'What does a custom Hook primarily share?',
			options: [
				'Component state between all consumers.',
				'Reusable stateful logic.',
				'DOM elements.',
				'A single React lifecycle.',
			],
			answer: 'Reusable stateful logic.',
			explanation:
				'Each invocation has independent Hook state. The reusable part is the logic.',
		},
		{
			type: 'multiple-choice',
			question: 'Which name follows React’s custom Hook convention?',
			options: [
				'counterHelper()',
				'CounterHook()',
				'useCounter()',
				'getCounter()',
			],
			answer: 'useCounter()',
			explanation: 'Custom Hook names must begin with use.',
		},
		{
			type: 'multiple-choice',
			question: 'Can a custom Hook call another custom Hook?',
			options: [
				'No.',
				'Yes, at the top level.',
				'Only inside useEffect.',
				'Only if it returns JSX.',
			],
			answer: 'Yes, at the top level.',
			explanation: 'Hook composition is a core feature of custom Hooks.',
		},
		{
			type: 'multiple-choice',
			question: 'Why does useDebounce need cleanup?',
			options: [
				'To prevent rendering.',
				'To cancel obsolete timers.',
				'To reset the input.',
				'To prevent state initialization.',
			],
			answer: 'To cancel obsolete timers.',
			explanation:
				'Cleanup clears the previous timer when dependencies change or the component unmounts.',
		},
		{
			type: 'multiple-choice',
			question: 'Two components call useCounter(). What happens?',
			options: [
				'They automatically share state.',
				'They each get independent state.',
				'React throws an error.',
				'Only the first component works.',
			],
			answer: 'They each get independent state.',
			explanation: 'Each Hook invocation has its own state instance.',
		},
		{
			type: 'multiple-choice',
			question: 'Where can a custom Hook be called?',
			options: [
				'Inside an if statement.',
				'Inside an event handler.',
				'At the top level of a component or custom Hook.',
				'Inside a regular utility function.',
			],
			answer: 'At the top level of a component or custom Hook.',
			explanation: 'The Rules of Hooks apply to custom Hooks as well.',
		},
		{
			type: 'multiple-choice',
			question: 'When is useMemo useful inside a custom Hook?',
			options: [
				'For every returned value.',
				'To avoid all re-renders.',
				'For expensive derived calculations when justified.',
				'To replace useState.',
			],
			answer: 'For expensive derived calculations when justified.',
			explanation:
				'Memoization should be driven by measurable cost or referential stability requirements.',
		},
		{
			type: 'multiple-choice',
			question:
				'How do you share state between components using custom Hook logic?',
			options: [
				'Call the same custom Hook in both components.',
				'Use a module-level variable.',
				'Combine the Hook with Context or another shared state solution.',
				'Rename the Hook.',
			],
			answer: 'Combine the Hook with Context or another shared state solution.',
			explanation:
				'Independent Hook calls do not share state. Shared state requires a shared owner or external store.',
		},
	],
};
