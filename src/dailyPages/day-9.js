import day9Image from '../assets/day-9.png';

export const day9 = {
	id: '9',
	label: 'Day 9 — useEffect in Depth',
	description:
		'useEffect in depth: Dependencies, Cleanup, Stale Closures & Race Conditions',
	content: [
		{
			type: 'rich-text',
			parts: [
				{
					text: 'What is useEffect actually for?',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: '\n\nAn effect synchronizes a React component with something outside React.\n',
				},
				{
					text: `Examples 👉
- Fetching data from an API.
- Subscribing to an event source.
- Setting up a timer.
- Synchronizing with a browser API.
- Connecting to an external system.`,
				},
				{
					text: '\n\nWhenever status changes, React runs the effect again.\n\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `Important 👉 Don't use an effect for every calculation or state update. If something can be calculated during rendering, it usually doesn't need an effect.\n`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `const [firstName, setFirstName] = useState("Alex");
const [lastName, setLastName] = useState("Smith");
const [fullName, setFullName] = useState("");

Avoid this: 
💥 useEffect(() => {
  setFullName(firstName + " " + lastName);
}, [firstName, lastName]);

Prefer: 👉 const fullName = firstName + " " + lastName;
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Dependency arrays\n\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `- No dependency array: The effect runs after each render that commits.
          - Empty dependency array: The effect run safter the component mounts. 👀 In development Strict Mode, React may run an additional setup/cleanup cycle.
          - Dependencies provided: React compares dependency values using Object.is`,
				},
			],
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

  useEffect(() => {
    const id = setInterval(() => {
      setCount(count + 1); // 💥 This closure captures the initial value of count, which is 0.
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return <p>{count}</p>;
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'What happens?\n\n',
					bold: true,
					color: '#dacc2f',
				},
				{
					text: 'The effect runs on mount and captures the initial value of count, which is 0. \nBecause the dependency array is empty, the interval callback keeps using that captured value. The counter therefore repeatedly requests a value of ',
				},
				{
					text: '1',
					bold: true,
					color: '#dacc2f',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// Solution: Functional state update
useEffect(() => {
  const id = setInterval(() => {
    setCount(prev => prev + 1);
  }, 1000);

  return () => clearInterval(id);
}, []);`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'API requests and race conditions\n\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `Consider this situation:

1. A user selects user ID 1.
2. The application starts fetching user 1.
3. 💥 The user quickly selects user ID 2.
4. A second request starts.
5. The response for user 2 arrives first.
6. The slower response for user 1 arrives afterward.\n
Without protection, the older response might overwrite the newer data.\n`,
				},
				{
					text: 'This is a race condition.',
					bold: true,
					color: '#dacc2f',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUser() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(...),
          { signal: controller.signal }
        );
        if (!response.ok) {
          throw new Error("Failed to load user");
        }
        const data = await response.json();
        setUser(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    loadUser();

// When userId changes, cleanup aborts the previous request. 
// This prevents an obsolete request from updating the component if it has been cancelled.
    return () => {
      controller.abort();
    };
  }, [userId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!user) return <p>No user selected.</p>;

  return <h2>{user.name}</h2>;
}`,
		},
		{
			type: 'multiple-choice',
			question: 'When does an effect with no dependency array run?',
			options: [
				'Only once after mounting.',
				'After every committed render.',
				'Only when state changes.',
				'Before every render.',
			],
			answer: 'After every committed render.',
			explanation:
				'Without a dependency array, React runs the effect after every committed render.',
		},
		{
			type: 'multiple-choice',
			question: 'What happens when a dependency changes?',
			options: [
				'The new effect runs before the old cleanup.',
				'React first runs the previous cleanup, then the new setup.',
				'React unmounts the component.',
				'The effect is permanently disabled.',
			],
			answer: 'React first runs the previous cleanup, then the new setup.',
			explanation:
				'React cleans up the previous effect before setting up the next one for changed dependencies.',
		},
		{
			type: 'multiple-choice',
			question:
				'Why does this interval get stuck at 1: setInterval(() => setCount(count + 1), 1000) inside an effect with []?',
			options: [
				'setInterval cannot update React state.',
				'The closure captures the initial count value.',
				'React ignores timer callbacks.',
				'The dependency array is evaluated every second.',
			],
			answer: 'The closure captures the initial count value.',
			explanation:
				'The callback closes over the initial render’s count. A functional updater avoids relying on that captured value.',
		},
		{
			type: 'multiple-choice',
			question:
				'Which is usually the best way to calculate a full name from firstName and lastName?',
			options: [
				'Store it in state and synchronize it with useEffect.',
				'Calculate it directly during rendering.',
				'Use a timer.',
				'Use a second useEffect with no dependencies.',
			],
			answer: 'Calculate it directly during rendering.',
			explanation:
				'Derived values should usually be calculated during render. This avoids redundant state and extra synchronization.',
		},
		{
			type: 'multiple-choice',
			question:
				'What is the main purpose of AbortController in a fetch effect?',
			options: [
				'To make every request faster.',
				'To cancel an obsolete request when the effect is cleaned up.',
				'To retry failed requests automatically.',
				'To convert JSON into TypeScript.',
			],
			answer: 'To cancel an obsolete request when the effect is cleaned up.',
			explanation:
				'Aborting a request prevents an outdated operation from continuing unnecessarily and helps prevent stale results.',
		},
		{
			type: 'multiple-choice',
			question: 'What does React Strict Mode help reveal in development?',
			options: [
				'Only CSS errors.',
				'Effects that are not resilient to repeated setup and cleanup.',
				'All API server errors.',
				'TypeScript compilation errors.',
			],
			answer: 'Effects that are not resilient to repeated setup and cleanup.',
			explanation:
				'Strict Mode performs extra development checks, including an additional effect setup/cleanup cycle, to expose unsafe side effects.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Read this code carefully:\n\n',
					bold: true,
					color: '#dacc2f',
				},
				{
					text: `1. What happens when query changes?
2. Does the previous request automatically stop?
3. What happens if the older request returns after the newer request?
4. Is there any cleanup?
5. What would happen if the server responds with HTTP 500?`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `function SearchResults({ query }) {
  const [results, setResults] = useState([]);

  useEffect(() => {
    console.log("Searching:", query);

    fetch('...')
      .then(response => response.json())
      .then(data => setResults(data));
  }, [query]);

  return (
    <ul>
      {results.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: '1: ',
					bold: true,
					color: '#dacc2f',
				},
				{
					text: `React cleans up the previous effect, if it has a cleanup function, and runs the new effect. Here there is no cleanup, so the old request continues.\n\n`,
				},
				{
					text: '2: ',
					bold: true,
					color: '#dacc2f',
				},
				{
					text: `No. A dependency change does not automatically cancel an HTTP request.\n\n`,
				},
				{
					text: '3: ',
					bold: true,
					color: '#dacc2f',
				},
				{
					text: `The older response may overwrite the results from the newer request.\n\n`,
				},
				{
					text: '4: ',
					bold: true,
					color: '#dacc2f',
				},
				{
					text: `No. The effect doesn't return a cleanup function.\n\n`,
				},
				{
					text: '5: ',
					bold: true,
					color: '#dacc2f',
				},
				{
					text: `fetch does not reject automatically for HTTP error statuses such as 404 or 500. You must check response.ok and throw or handle the error yourself.\n\n`,
				},
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'A developer writes:\n',
					bold: true,
					color: '#daac2f',
				},
				{ text: 'Find the bug and explain why it happens.' },
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(seconds + 1); // 💥 This closure captures the initial value of seconds, which is 0.
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return <h1>{seconds}</h1>;
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{ text: 'A small Timer component\n\n', bold: true, color: '#dacc2f' },
				{
					text: `- Start the timer when the component mounts.
- Increase the seconds once per second.
- Stop the interval when the component unmounts.
- Add a Reset button.
- Ensure the timer does not create multiple intervals on every render.`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `
const Timer = () => {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setSeconds(prev=>prev+1)
      }, 1000);
      
    return () => clearInterval(timer);
  },[])

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return <>
      <h1>
        {String(minutes).padStart(2, "0")}:
        {String(remainingSeconds).padStart(2, "0")}
      </h1>
      <button onClick={() => setRunning(true)}>
        Start
      </button>
      <button onClick={() => setRunning(false)}>
        Stop
      </button>
      <button
        onClick={() => {
          setSeconds(0);
          setRunning(false);
        }}
      >
        Reset
      </button>
    </>
      `,
		},
		{
			type: 'image',
			src: day9Image,
			alt: 'Day 9',
			caption: 'Day 9 — Effects and Side Effects in React',
		},
	],
};
