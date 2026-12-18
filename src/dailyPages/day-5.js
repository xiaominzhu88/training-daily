import day5Image from '../assets/day-5.png';

export const day5 = {
	id: '5',
	label: 'Day 5 — Events and Forms in React',
	description:
		'Master React event handling, controlled and uncontrolled components, form submission, validation, and practical form architecture.',
	content: [
		{
			type: 'rich-text',
			parts: [
				{
					text: 'React uses event handlers to respond to user interactions.',
					bold: true,
				},
				{
					text: `\n \nCommon events 👉 
- onClick	Button clicks
- onChange	Input changes
- onSubmit	Form submission
- onFocus	Input receives focus
- onBlur	Input loses focus
- onKeyDown	Keyboard input
- onMouseEnter Mouse enters an element \n \n`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// React event handlers receive an event object.

function handleChange(event) {
  console.log(event.target.value);
}
      `,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: `Two properties are particularly important: \n`,
					bold: true,
				},
				{
					text: `
- event.target: The element that originally triggered the event.
- event.currentTarget: The element whose handler is currently executing. \n\n`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `
function handleClick(event) {
  console.log(event.target);
  console.log(event.currentTarget);
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'React events generally follow normal DOM propagation 👉  \n',
					bold: true,
				},
				{
					text: ` 
  1. Capturing phase.
  2. Target phase.
  3. Bubbling phase.`,
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `event.preventDefault(); // You can prevent default browser behavior \nevent.stopPropagation(); // You can stop propagation
`,
		},

		{
			type: 'rich-text',
			parts: [
				{
					text: 'Controlled components',
					color: '#dc9016',
					bold: true,
				},
				{
					text: '\n\nA controlled input receives its value from React state. React controls the input’s displayed value.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `import { useState } from "react";

function NameInput() {
  const [name, setName] = useState("");

  return (
    <input
      value={name}
      onChange={(event) => setName(event.target.value)}
    />
  );
}`,
		},
		{
			type: 'text',
			value:
				'\n- Immediate validation.\n- Conditional rendering.\n- Predictable form state.\n- Easy integration with other components.\n- Straightforward testing.\n\n💥Important: A controlled text input should consistently receive a string value rather than switching between undefined and a string.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Uncontrolled components',
					color: '#dc9016',
					bold: true,
				},

				{
					text: '\n\nUncontrolled inputs maintain their values in the DOM. You can retrieve their values using a ',
				},
				{
					text: 'ref',
					color: '#dc9016',
				},
				{
					text: '.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `import { useRef } from "react";

function NameForm() {
  const inputRef = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();

    console.log(inputRef.current.value);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input ref={inputRef} defaultValue="Alex" />

      <button type="submit">Submit</button>
    </form>
  );
}`,
		},
		{
			type: 'text',
			value:
				'- Controlled -> Uses value \n Uncontrolled ->Uses defaultValue \n- Controlled -> React owns current value \n Uncontrolled -> DOM owns current value\n - Controlled -> Uses onChange to update state  \n Uncontrolled -> Usually reads through refs\n - Controlled -> Ideal for dynamic validation \n Uncontrolled -> Useful for simple forms and DOM integrations\n\n 📌 Neither approach is universally superior, choose according to the requirements.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Form submission and validation\n\n',
					color: '#30de2a',
					bold: true,
				},
				{
					text: 'Why preventDefault()?\n',
					bold: true,
				},
				{
					text: 'The browser normally attempts to submit the form and may navigate or reload the page. In a typical React application, you handle submission yourself.\n\n',
				},
				{
					text: 'HTML validation attributes include:\n',
					bold: true,
				},
				{
					text: `- required
- minLength
- maxLength
- min
- max
- pattern
- type="email"`,
				},
				{
					text: '\n\n Multiple fields and state updates\n',
					color: '#30de2a',
					bold: true,
				},
				{
					text: 'A common pattern is storing multiple form fields in one object.\n',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `const [form, setForm] = useState({
  email: "",
  password: "",
});

function handleChange(event) {
  const { name, value } = event.target;

  setForm((previous) => ({
    ...previous,
    [name]: value,
  }));
}`,
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: '✅ Checkboxes and selects',
					bold: true,
				},
				{
					text: '\n\nCheckboxes use checked, not value, to represent their selected state.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `<input
  type="checkbox"
  checked={accepted}
  onChange={(event) => setAccepted(event.target.checked)}
/>`,
		},
		{
			type: 'text',
			value:
				'✍️ Select elements can also be controlled. \n\nRemember: event.target.value is generally a string, including for numeric HTML inputs. Convert it explicitly when you need a number.',
		},
		{
			type: 'code',
			language: 'jsx',
			value: `<select value={country} onChange={handleChange}>
  <option value="uk">United Kingdom</option>
  <option value="us">United States</option>
</select>`,
		},
		{
			type: 'multiple-choice',
			question: 'Which is the correct React event handler?',
			options: [
				'onclick={handleClick}',
				'onClick={handleClick}',
				"onClick='handleClick'",
				'on-click={handleClick}',
			],
			answer: 'onClick={handleClick}',
			explanation: 'React event handler properties use camelCase.',
		},
		{
			type: 'multiple-choice',
			question: 'What does event.preventDefault() do?',
			options: [
				'Stops bubbling.',
				"Prevents the browser's default action.",
				'Updates React state.',
				'Removes an event listener.',
			],
			answer: "Prevents the browser's default action.",
			explanation:
				'It prevents the browser’s default behavior, such as a form’s normal navigation.',
		},
		{
			type: 'multiple-choice',
			question: 'What controls the value of a controlled input?',
			options: [
				'The DOM only.',
				'A React state value.',
				'A CSS property.',
				'A ref only.',
			],
			answer: 'A React state value.',
			explanation: 'The value prop is driven by React state.',
		},
		{
			type: 'multiple-choice',
			question: 'What is the main difference between target and currentTarget?',
			options: [
				'They are identical.',
				'target is the original event source; currentTarget owns the executing handler.',
				'currentTarget always means window.',
				'target only works with forms.',
			],
			answer:
				'target is the original event source; currentTarget owns the executing handler.',
			explanation:
				'They can refer to different DOM elements during event propagation.',
		},
		{
			type: 'multiple-choice',
			question: 'Which property should a controlled checkbox use?',
			options: ['value', 'defaultValue', 'checked', 'selected'],
			answer: 'checked',
			explanation: 'Use checked to represent the checkbox state.',
		},
		{
			type: 'multiple-choice',
			question:
				'How do you preserve other properties when updating an object state?',
			options: [
				'Use JSON.stringify.',
				'Use the spread operator on previous state.',
				'Replace the object.',
				'Use useRef.',
			],
			answer: 'Use the spread operator on previous state.',
			explanation: 'Spread the previous state and override the changed field.',
		},
		{
			type: 'multiple-choice',
			question:
				"What does a form's onSubmit handler usually need in a single-page React app?",
			options: [
				'event.stopPropagation() only.',
				'event.preventDefault()',
				'window.reload()',
				'setTimeout()',
			],
			answer: 'event.preventDefault()',
			explanation:
				'Prevent the browser’s default form navigation and handle submission in React.',
		},
		{
			type: 'rich-text',
			parts: [
				{
					text: 'Build a User Registration Form 🐶',
					color: '#dc9016',
					bold: true,
				},
				{
					text: '\n\nRequired functionality:\n- Full name\n- Email address\n- Password\n- Confirm password\n- Country selection\n- Terms and conditions checkbox\n- Submit button\n- Inline validation errors\n- Success message\n\n🦋 – Form state \nCreate a RegistrationForm component.\n- Use controlled inputs.\n- Store all form fields in one state object.\n- Implement a reusable handleChange.\n- Use the correct event properties for text inputs and checkboxes.\n\n🦋 – Validation \nImplement the following rules:\n- Full name: required, minimum 2 characters.\n- Email: required, valid email format.\n- Password: required, minimum 8 characters.\n- Confirm password: must match password.\n- Country: must be selected.\n- Terms: must be accepted.\n\nShow validation messages below the corresponding fields.\n\n🦋 – Submission \nImplement submission:\n1. Prevent the browser’s default form submission.\n2. Validate every field.\n3. Stop submission if validation fails.\n4. Display a success message if everything is valid.\n5. Clear the password fields after successful submission.\n\n🦋 – Code quality\nImprove implementation:\n- Add accessible labels.\n- Use appropriate input types.\n- Use aria-invalid where appropriate.\n- Use stable keys if rendering validation messages from an array.\n- Keep validation logic separate from rendering where practical.',
				},
			],
		},
		{
			type: 'code',
			language: 'jsx',
			value: `// RegistrationForm.jsx

function RegistrationForm() {
// 👉 separate state for form data and submission feedback(errors, successMessage)
// Form values, validation errors and submission status represent three different concerns.
  const [formValue, setFormValue] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmedPassword: "",
    country: "",
    checked: false,
  }); 
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const countries = ["Austria", "Germany", "Switzerland"];

  const shape = /^[^s@]+@[^s@]+\.[^s@]+$/;

  // Update form fields
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormValue((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear the error for the field being edited
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccessMessage("");
  };

  // Validate all fields
  const validateForm = () => {
    const errors = {};

    if (formValue.firstName.trim().length < 2) {
      errors.firstName =
        "First name must have at least 2 characters";
    }

    if (formValue.lastName.trim().length < 2) {
      errors.lastName =
        "Last name must have at least 2 characters";
    }

    if (!shape.test(formValue.email)) {
      errors.email = "Please enter a valid email address";
    }

    if (formValue.password.length < 8) {
      errors.password =
        "Password must have at least 8 characters";
    }

    if (formValue.confirmedPassword !== formValue.password) {
      errors.confirmedPassword = "Passwords do not match";
    }

    if (!formValue.country) {
      errors.country = "Please select a country";
    }

    if (!formValue.checked) {
      errors.checked = "You must accept the terms";
    }

    return errors;
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSuccessMessage("Registration successful!");
      
      // In a real application, send the data to API
      console.log("Registration data:", formValue);
    } else {
      setSuccessMessage("");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Use aria-invalid, aria-describedby and a matching input id. */}
      <div>
        <label htmlFor="firstName">First name</label>
        <input
          id="firstName"
          name="firstName"
          type="text"
          value={formValue.firstName}
          onChange={handleChange}
          aria-invalid={Boolean(errors.firstName)}
          aria-describedby={
            errors.firstName ? "firstName-error" : undefined
          }
        />
        {errors.firstName && (
          <p id="firstName-error" role="alert">
            {errors.firstName}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="lastName">Last name</label>
        <input
          id="lastName"
          name="lastName"
          type="text"
          value={formValue.lastName}
          onChange={handleChange}
          aria-invalid={Boolean(errors.lastName)}
          aria-describedby={
            errors.lastName ? "lastName-error" : undefined
          }
        />
        {errors.lastName && (
          <p id="lastName-error" role="alert">
            {errors.lastName}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formValue.email}
          onChange={handleChange}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={
            errors.email ? "email-error" : undefined
          }
        />
        {errors.email && (
          <p id="email-error" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      {/* Password */}
      <div>
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          value={formValue.password}
          onChange={handleChange}
          aria-invalid={Boolean(errors.password)}
          aria-describedby={
            errors.password ? "password-error" : undefined
          }
        />
        {errors.password && (
          <p id="password-error" role="alert">
            {errors.password}
          </p>
        )}
      </div>

      {/* Confirm password */}
      <div>
        <label htmlFor="confirmedPassword">
          Confirm password
        </label>
        <input
          id="confirmedPassword"
          name="confirmedPassword"
          type="password"
          value={formValue.confirmedPassword}
          onChange={handleChange}
          aria-invalid={Boolean(errors.confirmedPassword)}
          aria-describedby={
            errors.confirmedPassword
              ? "confirmedPassword-error"
              : undefined
          }
        />
        {errors.confirmedPassword && (
          <p id="confirmedPassword-error" role="alert">
            {errors.confirmedPassword}
          </p>
        )}
      </div>

      {/* Country */}
      <div>
        <label htmlFor="country">Country</label>
        <select
          id="country"
          name="country"
          value={formValue.country}
          onChange={handleChange}
          aria-invalid={Boolean(errors.country)}
          aria-describedby={
            errors.country ? "country-error" : undefined
          }
        >
          <option value="">Select a country</option>
          {countries.map((country) => (
            <option key={country} value={country}>
              {country}
            </option>
          ))}
        </select>
        {errors.country && (
          <p id="country-error" role="alert">
            {errors.country}
          </p>
        )}
      </div>

      {/* native checkbox input, controlled by formValue.checked, with an onChange handler */}
      <div>
        <label htmlFor="checked">
          <input
            id="checked"
            name="checked"
            type="checkbox"
            checked={formValue.checked}
            onChange={handleChange}
            aria-invalid={Boolean(errors.checked)}
            aria-describedby={
              errors.checked ? "checked-error" : undefined
            }
          />
          I accept the terms and conditions
        </label>
        {errors.checked && (
          <p id="checked-error" role="alert">
            {errors.checked}
          </p>
        )}
      </div>

      {/* Submit */}
      <button type="submit">
        Register Form
      </button>

      {/* Success Message */}
      {successMessage && (
        <p role="status">{successMessage}</p>
      )}
    </form>
  );
}
      `,
		},
		{
			type: 'image',
			src: day5Image,
			alt: 'Day 5',
			caption: 'Day 5 — Events and Forms in React',
		},
		{
			type: 'multiple-choice',
			question: 'Why do we use formValue.errors.email?',
			options: [
				'Because errors is a property inside formValue.',
				'Because React requires plural property names.',
				'Because email is a React event.',
			],
			answer: 'Because errors is a property inside formValue.',
			explanation:
				'Your state defines errors: {}, so errors.email is the correct nested property.',
		},
		{
			type: 'multiple-choice',
			question: 'What does value={formValue.email} make an input?',
			options: ['Uncontrolled', 'Controlled', 'Read-only'],
			answer: 'Controlled',
			explanation:
				'React state supplies the input value, and onChange updates that state.',
		},
		{
			type: 'multiple-choice',
			question: 'Why does validateForm return an errors object?',
			options: [
				'To render errors and determine whether submission is valid.',
				'To prevent all input events.',
				'To automatically submit the form.',
			],
			answer: 'To render errors and determine whether submission is valid.',
			explanation:
				'The returned object is stored in state and used to display messages and determine success.',
		},
		{
			type: 'multiple-choice',
			question: 'Which checkbox handler is correct?',
			options: [
				'onChange={() => checked = !checked}',
				'onChange={e => setFormValue(prev => ({...prev, checked: e.target.checked}))}',
				'onClick={handleSubmit}',
			],
			answer:
				'onChange={e => setFormValue(prev => ({...prev, checked: e.target.checked}))}',
			explanation:
				"It reads the checkbox's actual checked value and updates React state immutably.",
		},
	],
};
