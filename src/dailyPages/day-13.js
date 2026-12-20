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
					text: 'But there is an important detail: ',
					bold: true,
					color: '#c9ab24',
				},
				{
					text: 'a lazy component must be rendered inside a Suspense boundary.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `import { Suspense, lazy } from "react";

const Analytics = lazy(() => import("./Analytics"));

function Dashboard() {
  return (
    <main>
      <Suspense fallback={<p>Loading analytics...</p>}>
        <Analytics />
      </Suspense>
    </main>
  );
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Important: ',
					bold: true,
					color: '#c9ab24',
				},
				{
					text: 'Suspense does not automatically detect every asynchronous operation. For example, fetching data inside a traditional useEffect does not automatically activate a Suspense fallback.',
				},
			],
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Where should Suspense boundaries go? \n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: '- One large boundary, if a descendant suspends, the whole enclosed region may be replaced by the fallback. \n- Alternatively, use independent boundaries: ',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `
<Suspense fallback={<AnalyticsSkeleton />}>
    <Analytics />
</Suspense>

<Suspense fallback={<ReportsSkeleton />}>
    <Reports />
</Suspense>`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Lazy loading and named exports \n',
					bold: true,
					color: '#2fd7da',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// React.lazy() expects a default export, but you can adapt the module:
const Reports = lazy(() =>
  import("./Reports").then(module => ({
    default: module.Reports
  }))
);`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Suspense versus Error Boundaries \n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `
Suspense handles supported pending states	👉 	Error Boundary handles errors during rendering
Suspense shows fallback while waiting		👉 	Error Boundary shows fallback when an error is caught
Suspense does not replace error handling	👉 	Error Boundary does not replace loading handling`,
				},
			],
		},
		{
			type: 'multiple-choice',
			question: 'What is the primary purpose of code splitting?',
			options: [
				'To eliminate React re-renders',
				'To divide application code into separately loadable chunks',
				'To replace component state',
				'To prevent API requests',
			],
			answer: 'To divide application code into separately loadable chunks',
			explanation:
				'Code splitting allows parts of an application to be downloaded when required.',
		},
		{
			type: 'multiple-choice',
			question: 'What does React.lazy() expect its loader to resolve to?',
			options: [
				'A React element',
				'A module with a default component export',
				'A CSS file',
				'A Promise resolving to a string',
			],
			answer: 'A module with a default component export',
			explanation:
				'The lazy loader resolves to a module whose default export is the component.',
		},
		{
			type: 'multiple-choice',
			question: 'What is Suspense responsible for?',
			options: [
				'Catching every JavaScript error',
				'Showing fallback content while supported descendants suspend',
				'Automatically cancelling fetch requests',
				'Memoizing child components',
			],
			answer: 'Showing fallback content while supported descendants suspend',
			explanation:
				'Suspense handles pending states for supported asynchronous operations.',
		},
		{
			type: 'multiple-choice',
			question: 'Where should lazy component definitions normally be declared?',
			options: [
				'Inside every event handler',
				'Inside the render function',
				'At module scope',
				'Inside useEffect',
			],
			answer: 'At module scope',
			explanation:
				'Module-scope declarations preserve a stable component type.',
		},
		{
			type: 'multiple-choice',
			question:
				'Does Suspense automatically handle data fetched inside useEffect?',
			options: [
				'Yes, always',
				'No, not automatically',
				'Only with React.memo',
				'Only when fetch uses async/await',
			],
			answer: 'No, not automatically',
			explanation:
				'Traditional effect-based fetching does not automatically suspend rendering.',
		},
		{
			type: 'multiple-choice',
			question: 'What should handle a rejected lazy import?',
			options: ['Suspense alone', 'An Error Boundary', 'useMemo', 'React.memo'],
			answer: 'An Error Boundary',
			explanation:
				'A rejected lazy import should be handled by an Error Boundary.',
		},
		{
			type: 'multiple-choice',
			question: 'When are separate Suspense boundaries useful?',
			options: [
				'When different parts of a page should have independent loading states',
				'When you want to disable rendering',
				'When all children must share one state variable',
				'When you need to avoid JSX',
			],
			answer:
				'When different parts of a page should have independent loading states',
			explanation:
				'Separate boundaries allow individual parts of the interface to reveal independently.',
		},
		{
			type: 'multiple-choice',
			question:
				'Why is lazy() inside a component function potentially problematic?',
			options: [
				'It prevents imports from working',
				'It can create a new component type and cause remounts',
				'It automatically disables Suspense',
				'It converts components to class components',
			],
			answer: 'It can create a new component type and cause remounts',
			explanation:
				'Defining lazy component types inside render can destabilize component identity.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Modular Analytics Dashboard\n',
					bold: true,
					color: '#2fd7da',
				},
				{
					text: `Build a dashboard with three independently loadable features.\n`,
				},
				{
					text: `🦋 Load these three components lazily:
1. Analytics
2. Reports
3. AdminPanel
🦋 Define all lazy component declarations outside the main App component. 
🦋 Each feature should have its own fallback.
🦋 Implement three buttons:
1. Analytics
2. Reports
3. Administration
🦋 Only the selected feature should be rendered.
🦋 Implement an Error Boundary that displays: "The feature could not be loaded." when a feature fails to render.
🦋 The Header must remain visible while feature content is loading.`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `
import { lazy, Suspense, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";

// Lazy-loaded components
const Analytics = lazy(() => import("./Analytics"));
const Reports = lazy(() => import("./Reports"));
const AdminPanel = lazy(() => import("./AdminPanel"));

function App() {
  const [activeFeature, setActiveFeature] = useState("analytics");

  return (
    <main>
      <h1>Company Dashboard</h1>
      <nav>
        <button onClick={() => setActiveFeature("analytics")}>
          Analytics
        </button>
        <button onClick={() => setActiveFeature("reports")}>
          Reports
        </button>
        <button onClick={() => setActiveFeature("admin")}>
          Administration
        </button>
      </nav>

      <ErrorBoundary
        fallback={
          <div>
            <p>The feature could not be loaded.</p>
            <button onClick={() => setActiveFeature("analytics")}>
              Back to Analytics
            </button>
          </div>
        }
//💥 Suppose the 'Analytics' component fails to load because its JavaScript chunk cannot be downloaded, the user clicks 'Reports'.
// 'resetKeys' tells the library to reset the Error Boundary when the selected feature changes.
// Without it, the Error Boundary retains its error state, 
// Switching to Reports does not automatically clear the error, 
// The fallback UI can remain visible instead of rendering Reports.
        resetKeys={[activeFeature]} 
      >
        {activeFeature === "analytics" && (
          <Suspense fallback={<p>Loading analytics...</p>}>
            <Analytics />
          </Suspense>
        )}

        {activeFeature === "reports" && (
          <Suspense fallback={<p>Loading reports...</p>}>
            <Reports />
          </Suspense>
        )}

        {activeFeature === "admin" && (
          <Suspense fallback={<p>Loading administration...</p>}>
            <AdminPanel />
          </Suspense>
        )}
      </ErrorBoundary>
    </main>
  );
}
`,
		},
	],
};
