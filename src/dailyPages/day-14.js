export const day14 = {
	id: '14',
	label: 'Day 14 — Testing React Components',
	description: 'React Testing Library, Vitest, User Interactions and Async UI',
	content: [
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Testing philosophy: test behavior, not implementation\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `React Testing Library encourages testing components as users experience them, you should avoid testing internal implementation details.`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// 👉 Avoid relying on internal state:
expect(component.state.isLoading).toBe(true);

// 👉 Prefer checking the actual UI:
expect(
  screen.getByRole("button", { name: /loading/i })
).toBeDisabled();
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Essential React Testing Library APIs\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `import {
  render,
  screen
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import "@testing-library/jest-dom/vitest";`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Three important queries\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// 👉 getBy — element must exist immediately, throws an error if no matching element exists.
screen.getByRole("heading", {
  name: "Users"
});

// 👉 queryBy — element may not exist, returns null when the element is absent.
expect(
  screen.queryByText("Loading...")
).not.toBeInTheDocument();

// 👉 findBy — element appears asynchronously, waits for the element to appear, subject to the query timeout. 
expect(
  await screen.findByText("Alice")
).toBeInTheDocument();
`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'userEvent versus fireEvent\n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// 👉 Prefer userEvent for ordinary user interactions.
const user = userEvent.setup();

render(<LoginForm />);

await user.type(
  screen.getByLabelText("Email"),
  "test@example.com"
);

await user.click(
  screen.getByRole("button", { name: "Submit" })
);`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: '👆userEvent simulates more complete interactions than a single low-level event.\n',
				},
				{
					text: '👇fireEvent is useful when you specifically need to dispatch an individual event:',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `fireEvent.change(input, {
  target: { value: "Alice" }
});`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Testing asynchronous UI\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: 'Consider a component that loads users: function UserList({ loadUsers }) {...}',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// 👉 Test successful loading:
const loadUsers = vi.fn().mockResolvedValue([
  { id: 1, name: "Alice" }
]);

render(<UserList loadUsers={loadUsers} />);

expect(
  await screen.findByText("Alice")
).toBeInTheDocument();`,
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// 👉 Test failure::
const loadUsers = vi.fn().mockRejectedValue(
  new Error("Network failure")
);

render(<UserList loadUsers={loadUsers} />);

expect(
  await screen.findByRole("alert")
).toHaveTextContent("Could not load users.");`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Important: ',
					bold: true,
					color: '#daad28',
				},
				{
					text: 'A function passed as loadUsers should have a stable identity if it is an effect dependency. Otherwise, a parent re-render may trigger another request.',
				},
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Mocking API calls with Vitest\n\n ',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: 'A function passed as loadUsers should have a stable identity if it is an effect dependency. Otherwise, a parent re-render may trigger another request.\n',
				},
				{ text: 'Vitest provides useful mocking functions:' },
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `vi.fn()
vi.mock()
vi.spyOn()`,
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// mock value, allows you to test different scenarios without depending on real backend.
const loadUsers = vi.fn().mockResolvedValue([
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
]);

// mock rejected requests
const loadUsers = vi.fn().mockRejectedValue(
  new Error("Server unavailable")
);`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Arrange, Act, Assert\n\n ',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: 'A reliable test usually has three steps:\n',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `test("adds a product to the cart", async () => {
  // Arrange
  const user = userEvent.setup();

  render(<ProductPage />);

  // Act
  await user.click(
    screen.getByRole("button", {
      name: /add to cart/i
    })
  );

  // Assert
  expect(
    screen.getByText("Cart items: 1")
  ).toBeInTheDocument();
});`,
		},
		{
			type: 'multiple-choice',
			question: 'What is the main philosophy behind React Testing Library?',
			options: [
				'Test internal component state',
				"Test observable behavior from the user's perspective",
				'Test React implementation details',
				'Test only snapshots',
			],
			answer: "Test observable behavior from the user's perspective",
			explanation:
				'Tests should resemble how users interact with the application.',
		},
		{
			type: 'multiple-choice',
			question: 'What does getByRole do when no matching element exists?',
			options: [
				'Returns null',
				'Returns an empty array',
				'Throws an error',
				'Waits indefinitely',
			],
			answer: 'Throws an error',
			explanation:
				'getBy queries throw immediately when no matching element is found.',
		},
		{
			type: 'multiple-choice',
			question:
				'Which query is appropriate when an element should appear asynchronously?',
			options: ['getByRole', 'queryByRole', 'findByRole', 'getAllByRole'],
			answer: 'findByRole',
			explanation: 'findBy queries wait for an element to appear.',
		},
		{
			type: 'multiple-choice',
			question: 'Why is userEvent generally preferred over fireEvent?',
			options: [
				'It automatically mocks APIs',
				'It simulates more complete user interactions',
				'It avoids rendering React',
				'It disables accessibility checks',
			],
			answer: 'It simulates more complete user interactions',
			explanation:
				'userEvent simulates interaction behavior more realistically.',
		},
		{
			type: 'multiple-choice',
			question: 'How should you test that an element is absent?',
			options: [
				'getByRole(...).toBeNull()',
				'queryByRole(...).not.toBeInTheDocument()',
				'findByRole(...).toBeNull()',
				'screen.reset()',
			],
			answer: 'queryByRole(...).not.toBeInTheDocument()',
			explanation: 'queryBy returns null when no element matches.',
		},
		{
			type: 'multiple-choice',
			question:
				'What is a suitable approach to isolate an API-dependent component test?',
			options: [
				'Always call the production API',
				'Mock the API dependency or intercept requests',
				'Disable React effects',
				'Use arbitrary timeouts',
			],
			answer: 'Mock the API dependency or intercept requests',
			explanation: 'Mocking or network interception keeps tests deterministic.',
		},
		{
			type: 'multiple-choice',
			question: 'What is the purpose of Arrange, Act, Assert?',
			options: [
				'A pattern for structuring tests',
				'A React rendering lifecycle',
				'A replacement for useEffect',
				'An API caching strategy',
			],
			answer: 'A pattern for structuring tests',
			explanation:
				'It separates test setup, interaction and expected outcomes.',
		},
		{
			type: 'multiple-choice',
			question:
				'Why are arbitrary setTimeout calls usually a poor way to wait for UI updates?',
			options: [
				'They always crash React',
				'They are timing-dependent and can make tests flaky',
				'They prevent all asynchronous code',
				'They only work in production',
			],
			answer: 'They are timing-dependent and can make tests flaky',
			explanation:
				'Prefer findBy queries or waitFor, which wait for the expected condition.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Consider the test 👇:\n\n ',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: 'Explain why this test is unreliable and rewrite the assertion using React Testing Library.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `render(<UserManagement loadUsers={loadUsers} />);

await new Promise(resolve => setTimeout(resolve, 1000));

expect(
  screen.getByText("Alice")
).toBeInTheDocument();`,
		},
		{
			type: 'text',
			value: `💥  The problem is that an arbitrary setTimeout(1000):
- Assumes the UI will update within one second.
- Makes tests unnecessarily slow.
- Can fail on slower machines or CI environments.
- Does not actually verify that the expected condition has occurred.\n
`,
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// 👉 Use condition-based asynchronous queries instead of arbitrary delays.
import { render, screen } from "@testing-library/react";
import { expect, vi, test } from "vitest";

test("renders users after successful loading", async () => {
  const mockUsers = [
    { id: 1, name: "Alice" }
  ];

  const loadUsers = vi.fn().mockResolvedValue(mockUsers);

  render(<UserManagement loadUsers={loadUsers} />);

  expect(
    await screen.findByText("Alice")
  ).toBeInTheDocument();

  expect(loadUsers).toHaveBeenCalledTimes(1);
});`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Why is this test incorrect?:\n',
					bold: true,
					color: '#dabb2f',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `💥 expect(screen.findByRole("alert")).toBeInTheDocument();`,
		},
		{
			type: 'text',
			value:
				'Answer: Always use await with findBy queries. \n 👉 expect(await screen.findByRole("alert")).toBeInTheDocument();',
		},
	],
};
