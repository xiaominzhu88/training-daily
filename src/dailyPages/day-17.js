export const day17 = {
	id: '17',
	label: 'Day 17 — Debugging React Applications',
	description: `Debug broken components involving state synchronization, Effects, asynchronous requests, stale closures, rendering loops and incorrect dependency arrays`,
	content: [
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Debug the cause, not the symptom\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `What happens?
1. Component renders.
2. Effect executes.
3. State changes.
4. Component renders again.
5. Effect executes again.
6. State changes again.
7. This creates an infinite update cycle.`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// Consider
function Counter() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    setCount(count + 1);
  });
  return <p>{count}</p>;
}

// 👀 A superficial fix might be:
useEffect(() => {
  setCount(count + 1);
}, []);
`,
		},
		{
			type: 'text',
			value: `This stops the repeated Effect, but ask yourself:
Why does this Effect need to update the count at all?
If the purpose is simply to initialize the counter, initialize it directly:\n
const [count, setCount] = useState(1);\n
The best fix is often removing unnecessary synchronization.`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Stale closures\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `function Counter() {
  const [count, setCount] = useState(0);
// 💥 Suppose you click the button 3 times quickly.
// Each callback can capture the same count from the render in which it was created.
// The callbacks might all request the same next value.
  function incrementLater() {
    setTimeout(() => {
      setCount(count + 1);
    }, 1000);
  }

  return (
    <button onClick={incrementLater}>
      Count: {count}
    </button>
  );
}

// 👉 A safer update:
setTimeout(() => {
  setCount(previous => previous + 1);
}, 1000);
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Remember: A closure captures variables from the lexical environment in which the function was created. React does not automatically refresh old closures.\n',
					bold: true,
					color: '#dabe2f',
				},
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Incorrect dependency arrays\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// 💥 The Effect runs only on mount.
// If userId changes, the Effect does not fetch the new user.
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(...)
      .then(response => response.json())
      .then(setUser);
  }, []);  // 👉 Correct dependency: [userId]

  return <p>{user?.name}</p>;
}
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Race conditions in asynchronous requests\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `Imagine:
- Request A starts for user 1.
- Request B starts for user 2.
- Request B finishes first.
- Request A finishes afterward.
Without protection, the older response can overwrite the newer user data.
`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// A robust approach uses AbortController:
useEffect(() => {
  const controller = new AbortController();

  async function loadUser() {
    try {
      const response = await fetch(
        ...,
        { signal: controller.signal }
      );
      if (!response.ok) {
        throw new Error("Failed to load user");
      }
      const data = await response.json();
      setUser(data);
    } catch (error) {
      if (error.name !== "AbortError") {
        setError(error.message);
      }
    }
  }
  loadUser();

// 👀 When userId changes, React runs the previous Effect's cleanup before setting up the new Effect.
// This prevents an obsolete request from updating the component if it is successfully aborted.
  return () => controller.abort();
}, [userId]);
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Mutation versus immutable updates\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `There are two problems:
- The original array is mutated.
- The same array reference is passed back to state.👇
`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// 💥 Broken
function updateUser(id, name) {
  const updatedUsers = users;
  const user = updatedUsers.find(u => u.id === id);
  user.name = name;

  setUsers(updatedUsers);
}

// Correct ✅
setUsers(previous =>
  previous.map(user =>
    user.id === id
      ? { ...user, name }
      : user
  )
);`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Debugging tools\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `Use the following tools systematically:

React DevTools	👉 Component tree, props, state
Profiler	👉  Unnecessary or expensive renders
Browser Console	👉  Runtime errors and warnings
Network tab	 	👉  Request timing, status and response data
Breakpoints		👉  Actual execution order and variable values
ESLint Hooks rules	👉	Incorrect dependencies and Hook usage
`,
				},
			],
		},
		{
			type: 'multiple-choice',
			question: 'Why does this component continuously update?',
			options: [
				'Because useState cannot be used with useEffect',
				'Because the Effect runs after every render and changes state every time',
				'Because count is a number',
				'Because React cannot render Effects',
			],
			answer:
				'Because the Effect runs after every render and changes state every time',
			explanation:
				'Without a dependency array, the Effect runs after every render. Its state update triggers another render.',
		},
		{
			type: 'multiple-choice',
			question:
				'What is the safest way to increment state inside a delayed callback?',
			options: [
				'setCount(count + 1)',
				'setCount(previous => previous + 1)',
				'count++',
				'setCount = count + 1',
			],
			answer: 'setCount(previous => previous + 1)',
			explanation:
				'A functional updater uses the latest pending state instead of relying on a potentially stale captured value.',
		},
		{
			type: 'multiple-choice',
			question:
				'What is the main problem with an Effect that uses userId but has an empty dependency array?',
			options: [
				'It runs too often',
				'It may keep using the initial userId when the prop changes',
				'It automatically aborts requests',
				"It changes the user's ID",
			],
			answer: 'It may keep using the initial userId when the prop changes',
			explanation: 'The Effect does not re-synchronize when userId changes.',
		},
		{
			type: 'multiple-choice',
			question: 'What is a race condition in data fetching?',
			options: [
				'Two components render simultaneously',
				'An older asynchronous response overwrites newer data',
				'A component has too many props',
				'An Effect has no return value',
			],
			answer: 'An older asynchronous response overwrites newer data',
			explanation:
				'Responses may complete in a different order from the requests that initiated them.',
		},
		{
			type: 'multiple-choice',
			question: 'What does the cleanup function of useEffect do?',
			options: [
				"Always runs before the component's first render",
				'Runs before the next setup when dependencies change and on unmount',
				'Automatically resets all state',
				'Prevents all component re-renders',
			],
			answer:
				'Runs before the next setup when dependencies change and on unmount',
			explanation:
				"Cleanup handles the previous Effect's synchronization, such as cancelling a request or removing a subscription.",
		},
		{
			type: 'multiple-choice',
			question: 'Why is directly mutating a state array problematic?',
			options: [
				'React requires arrays to be strings',
				'The reference may remain unchanged and React may not detect the intended update',
				'Arrays cannot contain objects',
				'It always causes an infinite loop',
			],
			answer:
				'The reference may remain unchanged and React may not detect the intended update',
			explanation:
				"Mutation breaks React's immutable state model and can prevent expected updates.",
		},
		{
			type: 'multiple-choice',
			question: 'What is the purpose of the dependency array?',
			options: [
				'To specify which props React should delete',
				'To declare reactive values used by the Effect that determine when it re-synchronizes',
				'To prevent JavaScript closures',
				'To control CSS rendering',
			],
			answer:
				'To declare reactive values used by the Effect that determine when it re-synchronizes',
			explanation:
				'Dependencies determine when React needs to run the Effect again because its reactive inputs changed.',
		},
		{
			type: 'multiple-choice',
			question:
				'Why might a memoized child still render after its parent renders?',
			options: [
				'React.memo never works',
				'A prop has a new reference, the child has its own state update, or consumed context changed',
				'The child has JSX',
				'The parent uses useState',
			],
			answer:
				'A prop has a new reference, the child has its own state update, or consumed context changed',
			explanation:
				"React.memo can skip rendering when props compare equal, but it does not block the child's own state or context updates.",
		},
		{
			type: 'multiple-choice',
			question: 'What should you do when fetch returns HTTP 404?',
			options: [
				'Assume fetch rejected automatically',
				'Check response.ok or response.status and handle the failure',
				'Call setState inside render',
				'Ignore the response',
			],
			answer: 'Check response.ok or response.status and handle the failure',
			explanation:
				'fetch normally resolves for HTTP error statuses. You must check the response status.',
		},
		{
			type: 'multiple-choice',
			question:
				'What is the best way to fix unnecessary state synchronization for a fullName derived from firstName and lastName?',
			options: [
				'Add another useEffect',
				'Use a ref',
				'Calculate fullName during render',
				'Create an interval',
			],
			answer: 'Calculate fullName during render',
			explanation:
				'A value that can be calculated directly from existing state usually does not need its own state or Effect.',
		},
		{
			type: 'multiple-choice',
			question: 'Why is an AbortController useful in an Effect?',
			options: [
				'It makes every request faster',
				'It can cancel an obsolete request during cleanup',
				'It automatically retries failed requests',
				'It prevents all network errors',
			],
			answer: 'It can cancel an obsolete request during cleanup',
			explanation:
				'It allows the Effect to cancel its request when its synchronization is no longer relevant.',
		},
		{
			type: 'multiple-choice',
			question:
				'What should you investigate first when a component renders unexpectedly many times?',
			options: [
				'Immediately add React.memo everywhere',
				'Inspect state updates, props, context and Effect dependencies',
				'Delete all Effects',
				'Replace all state with refs',
			],
			answer: 'Inspect state updates, props, context and Effect dependencies',
			explanation:
				'Identify what actually triggers rendering before applying performance optimizations.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Find the issue\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `Mutation and incorrect state updates`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `function UserList() {
  const [users, setUsers] = useState([
    { id: 1, name: "Anna", active: true },
    { id: 2, name: "Mark", active: false }
  ]);

  function toggleUser(id) {
    const user = users.find(user => user.id === id);

    user.active = !user.active;

    setUsers(users);
  }

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>
          {user.name} — {user.active ? "Active" : "Inactive"}
          <button onClick={() => toggleUser(user.id)}>
            Toggle
          </button>
        </li>
      ))}
    </ul>
  );
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: `- Identify the mutation.
- Explain why the UI might not update.
- Rewrite toggleUser without mutating state.
- Explain why using map() is appropriate.`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// Correct 👇
function toggleUser(id) {
  const user = users.find(user => user.id === id);
  setUsers(prev => prev.map(user => {
    if (user.id === id) {
      return { ...user, active: !user.active };
    }
    return user;
  }));
}
  `,
		},
	],
};
