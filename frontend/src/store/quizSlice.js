import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    quizzes: [],
    currentQuiz: null,
    loading: false,
    error: null,
}

export const quizSlice = createSlice({
    name: 'quiz',
    initialState,
    reducers: {
        setQuizzes: (state, action) => {
            state.quizzes = action.payload
        },
        setCurrentQuiz: (state, action) => {
            state.currentQuiz = action.payload
        },
        setLoading: (state, action) => {
            state.loading = action.payload
        },
        setError: (state, action) => {
            state.error = action.payload
        },
    },
})

export const { setQuizzes, setCurrentQuiz, setLoading, setError } = quizSlice.actions
export default quizSlice.reducer
