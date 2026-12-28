import { useState } from 'react'

const questions = [
  {
    prompt: 'Nomor balap George Russell?',
    options: ['#63', '#33', '#22'],
    answer: 0,
    correct: 'Copy. Number 63 confirmed. Box, box.',
    wrong: 'Negative. Check the timing screen again.',
  },
  {
    prompt: 'Oscar Piastri turun dengan nomor?',
    options: ['#4', '#81', '#16'],
    answer: 1,
    correct: 'That is correct. Calm under pressure.',
    wrong: 'Not quite. Oscar says: pretty decent guess.',
  },
  {
    prompt: 'Siapa juara konstruktor paling meong?',
    options: ['Scuderia Meow', 'Team Catbull', 'McClaren'],
    answer: 0,
    correct: 'Correct. The stewards have no further questions.',
    wrong: 'Incorrect. We have reviewed the paw-data.',
  },
]

export default function PaddockQuiz() {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [feedback, setFeedback] = useState('')
  const complete = answers.length === questions.length
  const question = questions[questionIndex]

  function chooseOption(optionIndex) {
    if (feedback || complete) return
    const nextAnswers = [...answers, optionIndex === question.answer]
    setAnswers(nextAnswers)
    setFeedback(optionIndex === question.answer ? question.correct : question.wrong)
    if (nextAnswers.length < questions.length) {
      window.setTimeout(() => {
        setQuestionIndex(nextAnswers.length)
        setFeedback('')
      }, 1100)
    }
  }

  function resetQuiz() {
    setQuestionIndex(0)
    setAnswers([])
    setFeedback('')
  }

  return (
    <article className="panel quiz-panel">
      <div className="section-heading">
        <span className="section-index mono">04 / PADDOCK &amp; PURR</span>
        <span className="mono section-tag">{complete ? 'FINAL CLASSIFICATION' : `QUESTION 0${questionIndex + 1} / 03`}</span>
      </div>
      <h2>Quick quiz.<br /><span>Fast answers.</span></h2>
      {complete ? (
        <div className="quiz-complete">
          <span className="cert-stamp">P1 —<br />CERTIFIED</span>
          <p>Three questions. One very knowledgeable birthday champion.</p>
          <button className="text-button mono" onClick={resetQuiz} type="button">RUN IT BACK ↻</button>
        </div>
      ) : (
        <>
          <p className="quiz-question">{question.prompt}</p>
          <div className="quiz-options">
            {question.options.map((option, index) => (
              <button className="quiz-option" disabled={Boolean(feedback)} key={option} onClick={() => chooseOption(index)} type="button">
                <span className="mono">{String.fromCharCode(65 + index)}</span>{option}<span aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
          <div className="quiz-feedback" aria-live="polite">
            <span className="mono">RACE ENGINEER /</span>{feedback || 'Select your answer, driver.'}
          </div>
          <div className="quiz-progress" aria-label={`${answers.length} dari 3 pertanyaan selesai`}>
            {questions.map((item, index) => <i className={index < answers.length ? (answers[index] ? 'answer-correct' : 'answer-wrong') : ''} key={item.prompt} />)}
          </div>
        </>
      )}
    </article>
  )
}
