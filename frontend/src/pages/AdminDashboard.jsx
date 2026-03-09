import React, { useState, useEffect } from 'react'
import API from '../services/api'
import Toast from '../components/Toast'

const AdminDashboard = () => {
    const [quizzes, setQuizzes] = useState([])
    const [toast, setToast] = useState(null)

    // Quiz Form State
    const [showQuizModal, setShowQuizModal] = useState(false)
    const [editingQuiz, setEditingQuiz] = useState(null)
    const [quizFormData, setQuizFormData] = useState({ title: '', description: '' })

    // Question Form State
    const [questionFormData, setQuestionFormData] = useState({
        quizId: '',
        text: '',
        options: ['', '', '', ''],
        correctAnswerIndex: 0,
        keywords: ''
    })

    useEffect(() => {
        fetchQuizzes()
    }, [])

    const fetchQuizzes = async () => {
        try {
            const { data } = await API.get('/quizzes')
            setQuizzes(data)
        } catch (err) {
            setToast({ message: 'Failed to fetch quizzes', type: 'error' })
        }
    }

    const handleQuizSubmit = async (e) => {
        e.preventDefault()
        try {
            if (editingQuiz) {
                await API.put(`/quizzes/${editingQuiz._id}`, quizFormData)
                setToast({ message: 'Quiz updated successfully!', type: 'success' })
            } else {
                await API.post('/quizzes', quizFormData)
                setToast({ message: 'New quiz created!', type: 'success' })
            }
            setQuizFormData({ title: '', description: '' })
            setEditingQuiz(null)
            setShowQuizModal(false)
            fetchQuizzes()
        } catch (err) {
            setToast({ message: 'Failed to save quiz', type: 'error' })
        }
    }

    const handleQuizDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this quiz?')) {
            try {
                await API.delete(`/quizzes/${id}`)
                setToast({ message: 'Quiz deleted', type: 'success' })
                fetchQuizzes()
            } catch (err) {
                setToast({ message: 'Failed to delete quiz', type: 'error' })
            }
        }
    }

    const handleQuestionSubmit = async (e) => {
        e.preventDefault()
        if (!questionFormData.quizId) {
            setToast({ message: 'Please select a quiz first!', type: 'error' })
            return
        }

        const payload = {
            text: questionFormData.text,
            options: questionFormData.options,
            correctAnswerIndex: questionFormData.correctAnswerIndex,
            keywords: questionFormData.keywords.split(',').map(k => k.trim()).filter(k => k)
        }

        try {
            await API.post(`/quizzes/${questionFormData.quizId}/question`, payload)
            setToast({ message: 'Question added successfully!', type: 'success' })
            setQuestionFormData({
                quizId: questionFormData.quizId,
                text: '',
                options: ['', '', '', ''],
                correctAnswerIndex: 0,
                keywords: ''
            })
            fetchQuizzes()
        } catch (err) {
            setToast({ message: 'Failed to add question', type: 'error' })
        }
    }

    return (
        <div className="container-fluid mt-4 pb-5">
            <div className="d-flex justify-content-between align-items-center mb-5 px-3">
                <div>
                    <h1 className="fw-bold mb-1">Administrative Center</h1>
                    <p className="text-muted small">Manage your content and create new learning paths</p>
                </div>
            </div>

            <div className="row g-4 px-3">
                {/* Left Column: Manage Quizzes */}
                <div className="col-lg-7">
                    <div className="card shadow border-0 h-100" style={{ borderRadius: '20px' }}>
                        <div className="card-header bg-white border-bottom-0 py-4 px-4 d-flex justify-content-between align-items-center">
                            <h5 className="mb-0 fw-bold">Active Quizzes</h5>
                            <button
                                className="btn btn-primary btn-sm px-4 rounded-pill shadow-sm"
                                onClick={() => { setEditingQuiz(null); setQuizFormData({ title: '', description: '' }); setShowQuizModal(true); }}
                            >
                                + New Quiz
                            </button>
                        </div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-hover mb-0 align-middle">
                                    <thead className="table-light">
                                        <tr>
                                            <th className="ps-4 py-3 text-uppercase small fw-bold text-muted">Title</th>
                                            <th className="py-3 text-uppercase small fw-bold text-muted">Status</th>
                                            <th className="text-end pe-4 py-3 text-uppercase small fw-bold text-muted">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {quizzes.map((quiz) => (
                                            <tr key={quiz._id}>
                                                <td className="ps-4">
                                                    <div className="fw-bold text-dark">{quiz.title}</div>
                                                    <div className="small text-muted">{quiz.questions?.length || 0} Questions</div>
                                                </td>
                                                <td>
                                                    <span className="badge bg-success-subtle text-success px-3 py-2 rounded-pill small">Active</span>
                                                </td>
                                                <td className="text-end pe-4">
                                                    <button
                                                        className="btn btn-sm btn-light text-primary border-0 me-2 p-2 px-3"
                                                        onClick={() => { setEditingQuiz(quiz); setQuizFormData({ title: quiz.title, description: quiz.description }); setShowQuizModal(true); }}
                                                    >
                                                        <i className="bi bi-pencil-square"></i>
                                                    </button>
                                                    <button className="btn btn-sm btn-light text-danger border-0 p-2 px-3" onClick={() => handleQuizDelete(quiz._id)}>
                                                        <i className="bi bi-trash3"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                        {quizzes.length === 0 && (
                                            <tr>
                                                <td colSpan="3" className="text-center py-5 text-muted">
                                                    <div className="opacity-50 mb-2 mt-2"><i className="bi bi-journal-x display-4"></i></div>
                                                    No quizzes found
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Add Question to Quiz */}
                <div className="col-lg-5">
                    <div className="card shadow border-0" style={{ borderRadius: '20px' }}>
                        <div className="card-header bg-primary text-white py-4 px-4 border-bottom-0" style={{ borderTopLeftRadius: '20px', borderTopRightRadius: '20px' }}>
                            <h5 className="mb-0 fw-bold">Rapid Question Builder</h5>
                            <p className="mb-0 small opacity-75">Quickly add content to your existing quizzes</p>
                        </div>
                        <div className="card-body bg-light border-top p-4" style={{ borderBottomLeftRadius: '20px', borderBottomRightRadius: '20px' }}>
                            <form onSubmit={handleQuestionSubmit}>
                                <div className="mb-4">
                                    <label className="form-label text-secondary fw-bold small text-uppercase">Target Quiz</label>
                                    <select
                                        className="form-select border-0 shadow-sm py-3"
                                        value={questionFormData.quizId}
                                        onChange={e => setQuestionFormData({ ...questionFormData, quizId: e.target.value })}
                                        required
                                        style={{ borderRadius: '12px' }}
                                    >
                                        <option value="">Choose a quiz...</option>
                                        {quizzes.map(q => <option key={q._id} value={q._id}>{q.title}</option>)}
                                    </select>
                                </div>

                                <div className="mb-4">
                                    <label className="form-label text-secondary fw-bold small text-uppercase">Question Content</label>
                                    <textarea
                                        className="form-control border-0 shadow-sm p-3"
                                        rows="3"
                                        placeholder="Enter the question text here..."
                                        value={questionFormData.text}
                                        onChange={e => setQuestionFormData({ ...questionFormData, text: e.target.value })}
                                        required
                                        style={{ borderRadius: '12px' }}
                                    />
                                </div>

                                <div className="row g-3 mb-4">
                                    {[0, 1, 2, 3].map(idx => (
                                        <div key={idx} className="col-6">
                                            <label className="form-label text-secondary fw-bold small text-uppercase">Option {String.fromCharCode(65 + idx)}</label>
                                            <input
                                                type="text"
                                                className="form-control border-0 shadow-sm p-3"
                                                placeholder={`Choice ${idx + 1}`}
                                                value={questionFormData.options[idx]}
                                                onChange={e => {
                                                    const newOpts = [...questionFormData.options]
                                                    newOpts[idx] = e.target.value
                                                    setQuestionFormData({ ...questionFormData, options: newOpts })
                                                }}
                                                required
                                                style={{ borderRadius: '12px' }}
                                            />
                                        </div>
                                    ))}
                                </div>

                                <div className="row align-items-end g-3">
                                    <div className="col-sm-6">
                                        <label className="form-label text-secondary fw-bold small text-uppercase">Correct Option Index (0-3)</label>
                                        <input
                                            type="number"
                                            className="form-control border-0 shadow-sm p-3"
                                            min="0" max="3"
                                            value={questionFormData.correctAnswerIndex}
                                            onChange={e => setQuestionFormData({ ...questionFormData, correctAnswerIndex: parseInt(e.target.value) || 0 })}
                                            required
                                            style={{ borderRadius: '12px' }}
                                        />
                                    </div>
                                    <div className="col-sm-6">
                                        <button type="submit" className="btn btn-primary w-100 py-3 shadow border-0 fw-bold rounded-pill">
                                            Add to Quiz
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quiz Modal */}
            {showQuizModal && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content border-0 shadow-lg" style={{ borderRadius: '24px' }}>
                            <div className="modal-header border-bottom-0 pb-0 px-4 pt-4">
                                <h5 className="modal-title fw-bold fs-3">{editingQuiz ? 'Refine Quiz' : 'Initialize New Quiz'}</h5>
                                <button type="button" className="btn-close" onClick={() => setShowQuizModal(false)}></button>
                            </div>
                            <form onSubmit={handleQuizSubmit}>
                                <div className="modal-body py-4 px-4">
                                    <div className="mb-4">
                                        <label className="form-label small fw-bold text-uppercase text-muted mb-2">Quiz Title</label>
                                        <input
                                            type="text"
                                            className="form-control border-light-subtle py-3 px-3"
                                            placeholder="e.g. Molecular Biology basics"
                                            value={quizFormData.title}
                                            onChange={(e) => setQuizFormData({ ...quizFormData, title: e.target.value })}
                                            required
                                            style={{ borderRadius: '12px' }}
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label small fw-bold text-uppercase text-muted mb-2">Brief Narrative</label>
                                        <textarea
                                            className="form-control border-light-subtle py-3 px-3"
                                            rows="4"
                                            placeholder="What should participants expect from this quiz?"
                                            value={quizFormData.description}
                                            onChange={(e) => setQuizFormData({ ...quizFormData, description: e.target.value })}
                                            style={{ borderRadius: '12px' }}
                                        ></textarea>
                                    </div>
                                </div>
                                <div className="modal-footer border-top-0 pt-0 px-4 pb-4">
                                    <button type="button" className="btn btn-light px-4 py-2 rounded-pill" onClick={() => setShowQuizModal(false)}>Cancel</button>
                                    <button type="submit" className="btn btn-primary px-5 py-2 fw-bold shadow-sm rounded-pill">Deploy Changes</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        </div>
    )
}

export default AdminDashboard
