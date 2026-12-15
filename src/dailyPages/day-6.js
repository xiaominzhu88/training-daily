export const day6 = {
	id: '6',
	label: 'Day 6 — useContext and useReducer',
	description: 'Shared State and Predictable Updates',
	content: [
		{
			type: 'rich-text',
			parts: [
				{
					text: 'useContext allows components to access shared data without passing props through every intermediate component.',
					bold: true,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `import { createContext, useContext } from "react";

const UserContext = createContext();

function App() {
  const user = { name: "Alex" };

  return (
    <UserContext value={user}>
      <Dashboard />
    </UserContext>
  );
}

function Dashboard() {
  return <UserProfile />;
}

function UserProfile() {
  return <UserName />;
}

function UserName() {
  const user = useContext(UserContext);

  return <h2>{user.name}</h2>;
}
      `,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: `How the data flows: \n`,
					bold: true,
				},
				{
					text: `
1. createContext() creates the Context.
2. <UserContext value={user}> provides the user object.
3. Dashboard and UserProfile don't need to receive props.
4. UserName calls useContext(UserContext) to access the user. \n\n`,
				},
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Just remember\n',
					color: '#30de2a',
					bold: true,
				},
				{
					text: `
- React 19+: <MyContext value={data}>
- React 18 and earlier: <MyContext.Provider value={data}>`,
				},
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'useReducer is useful when state logic becomes more complex than simple useState updates.\n',
					bold: true,
				},
				{
					text: ` 
  It follows three main concepts 👉
    - State — Current application data
    - Action — Describes what should happen
    - Reducer — Calculates the next state`,
				},
			],
		},

		{
			type: 'code',
			language: 'jsx',
			value: `// Basic useReducer example
      
import { useReducer } from "react";

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };

    case "decrement":
      return { count: state.count - 1 };

    case "reset":
      return initialState;

    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  return (
    <div>
      <h2>{state.count}</h2>

      <button onClick={() => dispatch({ type: "increment" })}>
        +
      </button>

      <button onClick={() => dispatch({ type: "decrement" })}>
        -
      </button>

      <button onClick={() => dispatch({ type: "reset" })}>
        Reset
      </button>
    </div>
  );
}
`,
		},

		{
			type: 'rich-text',
			parts: [
				{
					text: 'Important concepts',
					color: '#dc9016',
					bold: true,
				},
				{
					text: `\n
state	=> Current state
action	=> Requested operation
dispatch()	=> Sends an action
reducer()	=> Produces the next state
initialState	=> Starting state
`,
				},
				{
					text: 'Remember: A reducer should be a pure function. It should not directly mutate existing state.',
					color: '#dc9016',
					bold: true,
				},
			],
		},
		{
			type: 'multiple-choice',
			question: 'What problem does useContext primarily solve?',
			options: [
				'Slow API requests.',
				'Prop drilling.',
				'Component styling.',
				'DOM manipulation.',
			],
			answer: 'Prop drilling.',
			explanation:
				'Context allows nested components to access shared values without passing props through intermediate components.',
		},
		{
			type: 'multiple-choice',
			question: 'What does dispatch() do in useReducer?',
			options: [
				'Directly modifies state.',
				'Deletes the reducer.',
				'Sends an action to the reducer.',
				'Creates a Context.',
			],
			answer: 'Sends an action to the reducer.',
			explanation:
				'dispatch sends an action, which the reducer uses to calculate the next state.',
		},
		{
			type: 'multiple-choice',
			question: 'Which statement about reducers is correct?',
			options: [
				'They should mutate state directly.',
				'They should be pure functions.',
				'They must fetch API data.',
				'They can only return numbers.',
			],
			answer: 'They should be pure functions.',
			explanation:
				'Reducers should return new state without mutating existing state.',
		},
		{
			type: 'multiple-choice',
			question: 'Can useContext and useReducer be used together?',
			options: ['No.', 'Only in class components.', 'Yes.', 'Only with Redux.'],
			answer: 'Yes.',
			explanation:
				'Context shares the state and dispatch function; useReducer manages the state transitions.',
		},
		{
			type: 'multiple-choice',
			question: 'When should you consider useReducer instead of useState?',
			options: [
				'For every variable.',
				'When state transitions become complex.',
				'Only for API calls.',
				'Never.',
			],
			answer: 'When state transitions become complex.',
			explanation:
				'useReducer makes related state transitions easier to organize and maintain.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Combining useContext + useReducer',
					color: '#2fd7da',
					bold: true,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `src/
├── context/
│   └── TaskContext.jsx
├── components/
│   ├── TaskForm.jsx
│   ├── TaskList.jsx
│   ├── TaskItem.jsx
├── App.jsx
└── main.jsx`,
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// App.jsx Combines all components inside the provider.
import { TaskProvider } from "./context/TaskContext";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskStats from "./components/TaskStats";

export default function App() {
  return (
    <TaskProvider>
      <main>
        <TaskForm />
        <TaskList />
      </main>
    </TaskProvider>
  );
}
`,
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// TaskContext.jsx, this is the central part of the application.
import {
  createContext,
  useContext,
  useReducer
} from "react";

// 1. Create separate contexts
const ListContext = createContext(null);
const DispatchContext = createContext(null);

// 2. Initial state
const initialTasks = [];

// 3. Reducer
function taskReducer(tasks, action) {
  switch (action.type) {

    case "ADD_TASK":
      return [
        ...tasks,
        {
          id: action.payload.id,
          value: action.payload.value,
          complete: false
        }
      ];

    case "DELETE_TASK":
      return tasks.filter(
        task => task.id !== action.payload
      );

    case "TOGGLE_TASK":
      return tasks.map(task =>
        task.id === action.payload
          ? { ...task, complete: !task.complete }
          : task
      );

    case "CLEAR_COMPLETED":
      return tasks.filter(
        task => !task.complete
      );

    default:
      return tasks;
  }
}

// 4. Provider
export function TaskProvider({ children }) {
  const [tasks, dispatch] = useReducer(
    taskReducer,
    initialTasks
  );

  return (
    <ListContext value={tasks}>
      <DispatchContext value={dispatch}>
        {children}
      </DispatchContext>
    </ListContext>
  );
}

// 5. Custom hooks
export function useTasks() {
  const context = useContext(ListContext);

  if (context === null) {
    throw new Error(
      "useTasks must be used inside TaskProvider"
    );
  }

  return context;
}

export function useTaskDispatch() {
  const context = useContext(DispatchContext);

  if (context === null) {
    throw new Error(
      "useTaskDispatch must be used inside TaskProvider"
    );
  }

  return context;
}
`,
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// TaskForm.jsx, responsible for creating new tasks.
import { useState } from "react";
import { useTaskDispatch } from "../context/TaskContext";

export default function TaskForm() {
  const [text, setText] = useState("");

  const dispatch = useTaskDispatch();

  function handleSubmit(e) {
    e.preventDefault();

    if (!text.trim()) return;

    dispatch({
      type: "ADD_TASK",
      payload: {
        id: crypto.randomUUID(),
        value: text.trim()
      }
    });

    setText("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter a new task..."
      />

      <button type="submit">
        Add Task
      </button>
    </form>
  );
}
`,
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// TaskItem.jsx, responsible for displaying and updating one task.
import { useTaskDispatch } from "../context/TaskContext";

export default function TaskItem({ task }) {
  const dispatch = useTaskDispatch();

  return (
    <li>
      <input
        type="checkbox"
        checked={task.complete}
        onChange={() =>
          dispatch({
            type: "TOGGLE_TASK",
            payload: task.id
          })
        }
      />

      <span
        style={{
          textDecoration: task.complete
            ? "line-through"
            : "none"
        }}
      >
        {task.value}
      </span>

      <button
        onClick={() =>
          dispatch({
            type: "DELETE_TASK",
            payload: task.id
          })
        }
      >
        Delete
      </button>
    </li>
  );
}
`,
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// TaskList.jsx, responsible for displaying all tasks.
import { useTasks } from "../context/TaskContext";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const tasks = useTasks();

  if (tasks.length === 0) {
    return <p>No tasks yet. Add your first task!</p>;
  }

  return (
    <ul>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
        />
      ))}
    </ul>
  );
}
`,
		},
	],
};
