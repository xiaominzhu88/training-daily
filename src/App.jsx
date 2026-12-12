import { useEffect, useRef, useState } from 'react';
import { pages } from './dailyPages/index.js';
import './App.css';

const getSavedPage = () => {
	const savedPageId = localStorage.getItem('selectedPageId');
	return pages.find((page) => page.id === savedPageId) ?? pages[0];
};

function App() {
	const [query, setQuery] = useState(() => getSavedPage().label);
	const [isOpen, setIsOpen] = useState(false);
	const [selectedPage, setSelectedPage] = useState(getSavedPage);
	const [quizAnswers, setQuizAnswers] = useState({});
	const autocompleteRef = useRef(null);

	useEffect(() => {
		const closeDropdown = (event) => {
			if (!autocompleteRef.current?.contains(event.target)) {
				setIsOpen(false);
			}
		};

		document.addEventListener('mousedown', closeDropdown);
		return () => document.removeEventListener('mousedown', closeDropdown);
	}, []);

	const filteredPages = pages.filter((page) =>
		page.label.toLowerCase().includes(query.toLowerCase()),
	);

	const selectPage = (page) => {
		setSelectedPage(page);
		setQuery(page.label);
		setIsOpen(false);
		setQuizAnswers({});
		localStorage.setItem('selectedPageId', page.id);
	};

	return (
		<main className='app-shell'>
			<div className='daily-layout'>
				<header className='picker-header'>
					<div>
						<p className='eyebrow'>Daily Pages</p>
						<h1>Today I Learned</h1>
					</div>

					<div ref={autocompleteRef} className='autocomplete'>
						<label htmlFor='page-search'>Search DAILY</label>
						<input
							id='page-search'
							value={query}
							onChange={(event) => {
								setQuery(event.target.value);
								setIsOpen(true);
							}}
							onFocus={() => setIsOpen(true)}
							placeholder='Type or choose an option...'
							autoComplete='off'
						/>
						{isOpen && (
							<ul className='suggestions' role='listbox'>
								{filteredPages.length ? (
									filteredPages.map((page) => (
										<li key={page.id} role='option'>
											<button
												type='button'
												onMouseDown={() => selectPage(page)}
											>
												{page.label}
											</button>
										</li>
									))
								) : (
									<li className='empty-result'>No matching options</li>
								)}
							</ul>
						)}
					</div>
				</header>

				<section className='page-card' key={selectedPage.id}>
					<div className='page-number'>{selectedPage.id}</div>
					<div className='page-content'>
						<p className='page-description'>{selectedPage.description}</p>

						<div className='content-list'>
							{selectedPage.content?.map((block, index) => {
								if (block.type === 'code') {
									return (
										<pre key={index} className='code-block'>
											<code>{block.value}</code>
										</pre>
									);
								}

								if (block.type === 'multiple-choice') {
									const quizKey = `${selectedPage.id}-${index}`;
									const selectedAnswer = quizAnswers[quizKey];
									const isCorrect = selectedAnswer === block.answer;
									const isWrong =
										selectedAnswer !== block.answer &&
										selectedAnswer !== undefined;

									return (
										<fieldset key={index} className='quiz-block'>
											<legend>{block.question}</legend>
											{block.options.map((option, optionIndex) => {
												const showCheck =
													isCorrect && selectedAnswer === option;
												const showError = isWrong && selectedAnswer === option;

												return (
													<label key={optionIndex} className='radio-option'>
														<input
															type='radio'
															name={`question-${quizKey}`}
															value={option}
															checked={selectedAnswer === option}
															onChange={() =>
																setQuizAnswers((answers) => ({
																	...answers,
																	[quizKey]: option,
																}))
															}
														/>
														<span>{option}</span>
														{showCheck && (
															<span className='correct-mark'>✅</span>
														)}
														{showError && (
															<span className='correct-mark'>❌</span>
														)}
													</label>
												);
											})}
										</fieldset>
									);
								}

								if (block.type === 'rich-text') {
									return (
										<p key={index} className='text-block'>
											{block.parts.map((part, partIndex) =>
												part.bold ? (
													<strong key={partIndex}>{part.text}</strong>
												) : (
													<span key={partIndex}>{part.text}</span>
												),
											)}
										</p>
									);
								}

								return (
									<p key={index} className='text-block'>
										{block.value}
									</p>
								);
							})}
						</div>
					</div>
				</section>
			</div>
		</main>
	);
}

export default App;
