import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import API from '../services/api'
import Toast from '../components/Toast'

const TakeQuiz = () => {
    const { quizId } = useParams()
    const navigate = useNavigate()
    const [quiz, setQuiz] = useState(null)
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [answers, setAnswers] = useState([])
    const [showResult, setShowResult] = useState(false)
    const [loading, setLoading] = useState(true)
    const [toast, setToast] = useState(null)

    useEffect(() => {
        const fetchQuiz = async () => {
            try {
                const { data } = await API.get(`/quizzes/${quizId}`)
                setQuiz(data)
                setAnswers(new Array(data.questions.length).fill(null))
            } catch (err) {
                setToast({ message: 'Failed to load quiz', type: 'error' })
            } finally {
                setLoading(false)
            }
        }
        fetchQuiz()
    }, [quizId])

    const handleAnswerSelect = (optionIndex) => {
        const newAnswers = [...answers]
        newAnswers[currentQuestion] = optionIndex
        setAnswers(newAnswers)
    }

    const handleNext = () => {
        if (currentQuestion < quiz.questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1)
        }
    }

    const handlePrev = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(currentQuestion - 1)
        }
    }

    const calculateScore = () => {
        let score = 0
        quiz.questions.forEach((q, idx) => {
            if (answers[idx] === q.correctAnswerIndex) {
                score++
            }
        })
        return score
    }

    if (loading) return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    )

    if (showResult) {
        const score = calculateScore()
        const percentage = Math.round((score / quiz.questions.length) * 100)

        return (
            <div className="container py-5 d-flex justify-content-center">
                <div className="card shadow-lg border-0 p-5 text-center" style={{ maxWidth: '600px', borderRadius: '30px' }}>
                    <div className="mb-4">
                        <i className={`bi ${percentage >= 50 ? 'bi-emoji-laughing text-success' : 'bi-emoji-expressionless text-warning'} display-1`}></i>
                    </div>
                    <h2 className="fw-bold mb-3">Quiz Completed!</h2>
                    <div className="mb-4">
                        <div className="display-4 fw-bold text-primary mb-0">{score} / {quiz.questions.length}</div>
                        <p className="text-muted">Questions Correct</p>
                    </div>

                    <div className="progress mb-4" style={{ height: '12px', borderRadius: '10px' }}>
                        <div
                            className={`progress-bar progress-bar-striped progress-bar-animated ${percentage >= 50 ? 'bg-success' : 'bg-warning'}`}
                            role="progressbar"
                            style={{ width: `${percentage}%` }}
                        ></div>
                    </div>

                    <p className="lead mb-4 fw-medium">
                        {percentage >= 80 ? "Outstanding performance! You're a master." :
                            percentage >= 50 ? "Good job! You have a solid grasp of this topic." :
                                "Don't worry, keep practicing and you'll get better!"}
                    </p>

                    <div className="d-grid gap-2">
                        <button className="btn btn-primary btn-lg rounded-pill shadow-sm py-3" onClick={() => navigate('/')}>
                            Back to Dashboard
                        </button>
                        <button className="btn btn-outline-secondary btn-lg rounded-pill py-3" onClick={() => window.location.reload()}>
                            Try Again
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    const q = quiz.questions[currentQuestion]
    const progress = Math.round(((currentQuestion + 1) / quiz.questions.length) * 100)

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-lg-8">
                    <div className="mb-4 d-flex justify-content-between align-items-end">
                        <div>
                            <h5 className="text-primary fw-bold mb-1">{quiz.title}</h5>
                            <div className="small text-muted">Question {currentQuestion + 1} of {quiz.questions.length}</div>
                        </div>
                        <div className="text-end" style={{ width: '150px' }}>
                            <div className="progress mb-1" style={{ height: '6px', borderRadius: '10px' }}>
                                <div className="progress-bar bg-primary" role="progressbar" style={{ width: `${progress}%` }}></div>
                            </div>
                            <div className="small text-muted">{progress}% Complete</div>
                        </div>
                    </div>

                    <div className="card shadow-lg border-0 p-4 mb-4" style={{ borderRadius: '24px' }}>
                        <div className="card-body">
                            <h3 className="fw-bold mb-5">{q.text}</h3>

                            <div className="row g-3">
                                {q.options.map((option, idx) => (
                                    <div key={idx} className="col-12">
                                        <div
                                            className={`p-4 border d-flex align-items-center mb-0 cursor-pointer transition-all ${answers[currentQuestion] === idx ? 'border-primary bg-primary-subtle' : 'border-light-subtle hover-bg-light'}`}
                                            style={{ borderRadius: '16px', cursor: 'pointer', transition: '0.2s' }}
                                            onClick={() => handleAnswerSelect(idx)}
                                        >
                                            <div className={`me-3 d-flex justify-content-center align-items-center fw-bold ${answers[currentQuestion] === idx ? 'bg-primary text-white' : 'bg-light text-muted'}`} style={{ width: '32px', height: '32px', borderRadius: '8px' }}>
                                                {String.fromCharCode(65 + idx)}
                                            </div>
                                            <div className="flex-grow-1 lead small fw-medium">{option}</div>
                                            {answers[currentQuestion] === idx && (
                                                <i className="bi bi-check-circle-fill text-primary ms-auto h4 mb-0"></i>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="d-flex justify-content-between">
                        <button
                            className="btn btn-light px-5 py-3 rounded-pill fw-semibold shadow-sm"
                            onClick={handlePrev}
                            disabled={currentQuestion === 0}
                        >
                            <i className="bi bi-arrow-left me-2"></i> Previous
                        </button>

                        {currentQuestion === quiz.questions.length - 1 ? (
                            <button
                                className="btn btn-primary px-5 py-3 rounded-pill fw-bold shadow-sm"
                                onClick={() => setShowResult(true)}
                                disabled={answers.includes(null)}
                            >
                                Submit Final Answers <i className="bi bi-send-fill ms-2"></i>
                            </button>
                        ) : (
                            <button
                                className="btn btn-primary px-5 py-3 rounded-pill fw-bold shadow-sm"
                                onClick={handleNext}
                                disabled={answers[currentQuestion] === null}
                            >
                                Next Question <i className="bi bi-arrow-right ms-2"></i>
                            </button>
                        )}
                    </div>
                </div>
            </div>
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        </div>
    )
}

export default TakeQuiz
