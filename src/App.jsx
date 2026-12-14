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
				<div className='header-layout'>
					<header className='picker-header'>
						<h1 className='eyebrow'>React 🌉 Daily Pages</h1>{' '}
					</header>
					<div ref={autocompleteRef} className='autocomplete'>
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
						<button onClick={() => setQuery('')}>Reset</button>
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
				</div>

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
													<div>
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
														{showCheck && (
															<p className='explanation'>
																Correct! {block.explanation}
															</p>
														)}
													</div>
												);
											})}
										</fieldset>
									);
								}
								if (block.type === 'image') {
									return (
										<figure key={index} className='content-image'>
											<img src={block.src} alt={block.alt ?? ''} />
											{block.caption && (
												<figcaption>{block.caption}</figcaption>
											)}
										</figure>
									);
								}

								if (block.type === 'rich-text') {
									return (
										<p key={index} className='text-block'>
											{block.parts.map((part, partIndex) =>
												part.bold ? (
													<strong
														key={partIndex}
														style={
															part.color ? { color: part.color } : undefined
														}
													>
														{part.text}
													</strong>
												) : (
													<span
														key={partIndex}
														style={
															part.color ? { color: part.color } : undefined
														}
													>
														{part.text}
													</span>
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
